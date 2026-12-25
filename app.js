// ==========================================================================
// VSTEP READING STUDIO — INTERACTIVE STUDENT APPLICATION ENGINE
// UI, Design & Reading Tools adapted from IELTS Reading (Soft Neo-Brutalist)
// Account, Login, Registration, Class & Teacher System adapted from VSTEP Writing
// ==========================================================================

(function () {
  const TESTS = window.VSTEP_READING_TESTS || [];
  const THEORY = window.VSTEP_READING_THEORY || { metrics: [], bandTargets: [], methodSteps: [], questionTypes: [], quickQuiz: [] };
  const QUESTION_TYPES = window.VSTEP_QUESTION_TYPES || [];
  const PARAPHRASE_BANK = window.VSTEP_PARAPHRASE_BANK || [];
  const LISTENING_PARTS = window.VSTEP_LISTENING_PARTS || [];
  const LISTENING_QTYPES = window.VSTEP_LISTENING_QTYPES || [];
  const QT_BY_ID = {};
  QUESTION_TYPES.forEach(qt => { QT_BY_ID[qt.id] = qt; });
  const LS_PART_BY_ID = {};
  LISTENING_PARTS.forEach(lp => { LS_PART_BY_ID[lp.id] = lp; });
  const LS_QT_BY_ID = {};
  LISTENING_QTYPES.forEach(lq => { LS_QT_BY_ID[lq.id] = lq; });
  const CLOUD = window.VstepReadingCloud || null;
  const STORAGE_KEY = "vstep_reading_studio_v1";

  // Flat list of all 32 passages for quick lookup
  const ALL_PASSAGES = [];
  const PASSAGE_BY_ID = {};
  const TEST_BY_ID = {};
  TESTS.forEach(t => {
    TEST_BY_ID[t.id] = t;
    (t.parts || []).forEach(p => {
      ALL_PASSAGES.push(p);
      PASSAGE_BY_ID[p.id] = p;
    });
  });

  const HIGHLIGHT_COLORS = [
    { key: "yellow", label: "Vàng pastel", bg: "#FEF08A", soft: "#FEF3C7" },
    { key: "green", label: "Xanh lá pastel", bg: "#BBF7D0", soft: "#DCFCE7" },
    { key: "blue", label: "Xanh dương pastel", bg: "#BAE6FD", soft: "#E0F2FE" },
    { key: "pink", label: "Hồng pastel", bg: "#FBCFE8", soft: "#FCE7F3" },
    { key: "purple", label: "Tím pastel", bg: "#DDD6FE", soft: "#EDE9FE" }
  ];

  let currentAccount = null; // { id, name, className, email }

  const cloudState = {
    isTeacher: false,
    needsProfileSetup: false,
    profileFormName: "",
    profileFormClass: CLOUD && CLOUD.CLASS_LIST ? CLOUD.CLASS_LIST[0] : "ONB204",
    profileFormError: "",
    profileSaving: false,
    regSelectedClass: CLOUD && CLOUD.CLASS_LIST ? CLOUD.CLASS_LIST[0] : "ONB204",
    submissionsByKey: {}, // `${testId}__${partId}` -> row
    syncMessage: ""
  };

  // --------------------------------------------------------------------------
  // HELPERS
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    const pad = n => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function getInitials(name) {
    if (CLOUD && typeof CLOUD.getInitials === "function") return CLOUD.getInitials(name);
    const parts = String(name || "HV").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "HV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function normalizeSearchText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function computeVstepScore10(correct, total) {
    if (CLOUD && typeof CLOUD.computeVstepScore10 === "function") {
      return CLOUD.computeVstepScore10(correct, total);
    }
    const t = Number(total) || 40;
    const c = Math.max(0, Math.min(t, Number(correct) || 0));
    return Math.round(((c / t) * 10) * 2) / 2;
  }

  function getVstepBand(score10) {
    if (CLOUD && typeof CLOUD.getVstepBandFromScore10 === "function") {
      return CLOUD.getVstepBandFromScore10(score10);
    }
    if (score10 >= 8.5) return { code: "C1", label: "Đạt C1", tone: "c1" };
    if (score10 >= 6.0) return { code: "B2", label: "Đạt B2", tone: "b2" };
    if (score10 >= 4.0) return { code: "B1", label: "Đạt B1", tone: "b1" };
    return { code: "Chưa đạt B1", label: "Dưới B1", tone: "below" };
  }

  // --------------------------------------------------------------------------
  // LOCAL STORAGE PERSONAL WORKSPACE ENGINE (SCOPED PER USER ID)
  // --------------------------------------------------------------------------
  function createDefaultProfile(overrides) {
    const base = overrides || {};
    return {
      name: String(base.name || "Học viên").trim() || "Học viên",
      createdAt: base.createdAt || new Date().toISOString(),
      lastActiveAt: base.lastActiveAt || new Date().toISOString(),
      savedVocab: Array.isArray(base.savedVocab) ? base.savedVocab : [],
      theoryQuiz: base.theoryQuiz || { answers: {}, submitted: false, score: 0 },
      questionTypePractice: base.questionTypePractice && typeof base.questionTypePractice === "object" ? base.questionTypePractice : {},
      listeningPractice: base.listeningPractice && typeof base.listeningPractice === "object" ? base.listeningPractice : {},
      completedTestIds: base.completedTestIds && typeof base.completedTestIds === "object" ? base.completedTestIds : {},
      completedListeningIds: base.completedListeningIds && typeof base.completedListeningIds === "object" ? base.completedListeningIds : {},
      passages: base.passages || {}, // partId -> { answers, submitted, score, total, submittedAt, highlightedSentences, textHighlights }
      fullTests: base.fullTests || {}, // testId -> { submitted, score, total, score10, bandCode, submittedAt, partScores }
      pageHighlights: base.pageHighlights && typeof base.pageHighlights === "object" ? base.pageHighlights : {},
      notifications: Array.isArray(base.notifications)
        ? base.notifications
        : [
            {
              id: "welcome-vstep-1",
              title: "Chào mừng tới VSTEP Reading Studio!",
              sub: "Bộ 8 đề VSTEP Reading chuẩn (32 bài đọc - 320 câu) đã sẵn sàng. Chọn một đề để bắt đầu luyện ngay!",
              time: formatDateTime(new Date().toISOString()),
              read: false,
              actionView: "home"
            }
          ]
    };
  }

  function getStorageKeyForActiveUser() {
    if (currentAccount && currentAccount.id) {
      return `${STORAGE_KEY}__${currentAccount.id}`;
    }
    return STORAGE_KEY;
  }

  function loadStore() {
    const key = getStorageKeyForActiveUser();
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.profile) {
          return { profile: createDefaultProfile(parsed.profile) };
        }
      }
    } catch (e) {}
    const fresh = { profile: createDefaultProfile({ name: (currentAccount && currentAccount.name) || "Học viên" }) };
    saveStore(fresh);
    return fresh;
  }

  function saveStore(nextStore) {
    try {
      localStorage.setItem(getStorageKeyForActiveUser(), JSON.stringify(nextStore));
    } catch (e) {}
  }

  let store = loadStore();

  function reloadStoreForAccount() {
    store = loadStore();
    if (currentAccount && currentAccount.name) {
      store.profile.name = currentAccount.name;
      saveStore(store);
    }
  }

  function getActiveStudent() {
    if (!store || !store.profile) {
      store = { profile: createDefaultProfile() };
      saveStore(store);
    }
    const stu = store.profile;
    if (!stu.passages) stu.passages = {};
    if (!stu.fullTests) stu.fullTests = {};
    if (!stu.pageHighlights || typeof stu.pageHighlights !== "object") stu.pageHighlights = {};
    if (!stu.savedVocab) stu.savedVocab = [];
    if (!stu.theoryQuiz) stu.theoryQuiz = { answers: {}, submitted: false, score: 0 };
    if (!stu.questionTypePractice || typeof stu.questionTypePractice !== "object") stu.questionTypePractice = {};
    if (!stu.listeningPractice || typeof stu.listeningPractice !== "object") stu.listeningPractice = {};
    if (!stu.completedTestIds || typeof stu.completedTestIds !== "object") stu.completedTestIds = {};
    if (!stu.completedListeningIds || typeof stu.completedListeningIds !== "object") stu.completedListeningIds = {};
    if (!stu.notifications) stu.notifications = [];
    return stu;
  }

  function ensureListeningPartState(partId) {
    const stu = getActiveStudent();
    if (!stu.listeningPractice[partId]) {
      stu.listeningPractice[partId] = { answers: {}, checkedEx: {}, submitted: false };
    }
    const rec = stu.listeningPractice[partId];
    if (!rec.answers) rec.answers = {};
    if (!rec.checkedEx) rec.checkedEx = {};
    return rec;
  }

  function getListeningPartProgress(lp) {
    const rec = ensureListeningPartState(lp.id);
    const exList = lp.exercises || [];
    let totalQ = 0, answeredQ = 0, checkedQ = 0, correctQ = 0, checkedExCount = 0;
    exList.forEach(ex => {
      const exChecked = Boolean(rec.submitted || rec.checkedEx[ex.id]);
      if (exChecked) checkedExCount++;
      (ex.questions || []).forEach(q => {
        totalQ++;
        const chosen = String(rec.answers[q.id] || "").toUpperCase();
        if (chosen) answeredQ++;
        if (exChecked) {
          checkedQ++;
          if (chosen === q.answer) correctQ++;
        }
      });
    });
    return {
      totalQ,
      answeredQ,
      checkedQ,
      correctQ,
      checkedExCount,
      totalEx: exList.length,
      isDone: exList.length > 0 && checkedExCount >= exList.length
    };
  }

  function getTotalListeningProgress() {
    let checkedEx = 0, totalEx = 0, correctQ = 0, totalQ = 0;
    [...LISTENING_QTYPES, ...LISTENING_PARTS].forEach(lp => {
      const p = getListeningPartProgress(lp);
      checkedEx += p.checkedExCount;
      totalEx += p.totalEx;
      correctQ += p.correctQ;
      totalQ += p.totalQ;
    });
    return { checkedEx, totalEx, correctQ, totalQ };
  }

  function ensureQuestionTypeState(qtId) {
    const stu = getActiveStudent();
    if (!stu.questionTypePractice[qtId]) {
      stu.questionTypePractice[qtId] = { answers: {}, checked: {} };
    }
    const rec = stu.questionTypePractice[qtId];
    if (!rec.answers) rec.answers = {};
    if (!rec.checked) rec.checked = {};
    return rec;
  }

  function getQuestionTypeProgress(qt) {
    const rec = ensureQuestionTypeState(qt.id);
    const exList = qt.exercises || [];
    const total = exList.length;
    let answered = 0;
    let checked = 0;
    let correct = 0;
    exList.forEach(ex => {
      const chosen = String(rec.answers[ex.id] || "").toUpperCase();
      if (chosen) answered++;
      if (rec.checked[ex.id]) {
        checked++;
        if (chosen === ex.answer) correct++;
      }
    });
    return { answered, checked, correct, total, isDone: total > 0 && checked >= total };
  }

  function getTotalQuestionTypeExercisesDone() {
    let checked = 0;
    let total = 0;
    let correct = 0;
    QUESTION_TYPES.forEach(qt => {
      const p = getQuestionTypeProgress(qt);
      checked += p.checked;
      correct += p.correct;
      total += p.total;
    });
    return { checked, correct, total };
  }

  function persist() {
    const stu = getActiveStudent();
    stu.lastActiveAt = new Date().toISOString();
    saveStore(store);
  }

  function ensurePassageState(partId) {
    const stu = getActiveStudent();
    if (!stu.passages[partId]) {
      stu.passages[partId] = {
        answers: {},
        submitted: false,
        score: 0,
        total: 10,
        submittedAt: "",
        highlightedSentences: {},
        textHighlights: {}
      };
    }
    return stu.passages[partId];
  }

  // --------------------------------------------------------------------------
  // UI STATE & TIMER
  // --------------------------------------------------------------------------
  let initialSidebarCollapsed = false;
  try {
    initialSidebarCollapsed = localStorage.getItem("vstep_reading_sb_collapsed") === "1";
  } catch (e) {}

  const state = {
    view: "skills-hub", // "skills-hub" | "listening-home" | "listening-qtypes" | "listening-submissions" | "home" | "question-types" | "theory" | "practice" | "keyword-hub" | "my-submissions"
    prevDashboardView: "home",
    currentTestId: TESTS[0] ? TESTS[0].id : "",
    currentPartNum: 1,
    currentQuestionTypeId: "", // "" = overview of 8 types, else qt.id
    currentListeningPartId: "", // "" = overview of 3 parts, else "part-1" | "part-2" | "part-3"
    currentListeningQtId: "",   // "" = overview of 5 listening qtypes, else ls-qt-*
    lsStudioItemByPart: {},     // partId -> active single track/set in focused Part 1/2/3 studio
    lsStudioTheoryByPart: {},   // partId -> boolean (theory subview open)
    lsPart1TrackBySet: {},      // setId -> active track index (0..7) for 8-track Part 1 sets
    sbLsSkillCollapsed: false,
    sbRdSkillCollapsed: false,
    lsTranscriptOpen: {},      // itemId -> boolean (hidden by default)
    lsTranslateMode: {},       // itemId -> boolean
    lsRevealedSents: {},       // sentId -> boolean
    lsExampleSelections: {},   // qId -> letter (neutral classroom marker)
    lsExampleAnalysisOpen: {}, // itemId -> boolean (reveal answer & analysis for Example)
    lsAudioRates: {},          // itemId -> 0.75 | 1 | 1.25
    qtTranslateMode: {}, // itemId -> boolean (click-to-translate mode per card)
    qtRevealedSents: {}, // sentId -> boolean (revealed sentence translations)
    qtExampleSelections: {}, // exId -> letter (neutral classroom marker only)
    sidebarCollapsed: initialSidebarCollapsed,
    mobileSidebarOpen: false,
    sbTestsCollapsed: false,
    sbQTypesCollapsed: false,
    notifOpen: false,
    accountMenuOpen: false,
    profileModalOpen: false,
    authMode: "login", // "login" | "register"
    authError: "",
    authInfo: "",
    authLoading: false,
    localPreviewMode: false,
    // Search
    searchQuery: "",
    searchOpen: false,
    // Practice Room helpers
    highlightColor: "yellow",
    scanHelperActive: false,
    translateModeActive: false,
    revealedTranslations: {},
    activeEvidenceSentenceId: "",
    passageFontScale: 100, // 90..125
    // Timer (60 minutes per full test)
    timerRemainingSec: 60 * 60,
    timerRunning: false,
    timerTestId: "",
    // Modals
    vocabModalOpen: false,
    vocabModalTab: "list",
    vocabSearchQuery: "",
    flashcardIndex: 0,
    flashcardFlipped: false,
    lockModal: null, // { title, message, progressText, progressPct, ctaLabel, ctaType, ctaId }
    // Keyword / Paraphrase Hub (simple & clean)
    kwHubFilter: "all",       // "all" | "synonym" | "phrase" | "inference" | "saved"
    kwHubSearch: "",
    kwHubFlashcardMode: false,
    kwHubCardIdx: 0,
    kwHubCardFlipped: false,
    kwHubCardReverse: false,
    kwHubCardOrder: null
  };

  let timerIntervalId = null;

  // Persistent Audio Pool for Listening so re-renders never cut off audio mid-playback
  const listeningAudioMap = {}; // itemId -> HTMLAudioElement
  const listeningAudioBlobPromise = {}; // itemId -> Promise<string>
  let activeListeningAudioId = "";

  function getListeningAudio(itemId, audioUrl) {
    if (!itemId || !audioUrl) return null;
    let aud = listeningAudioMap[itemId];
    if (!aud) {
      aud = new Audio(audioUrl);
      aud.preload = "metadata";
      aud._sourceUrl = audioUrl;
      listeningAudioMap[itemId] = aud;
    }
    return aud;
  }

  function isAudioSeekableTo(aud, targetSec) {
    if (!aud || !isFinite(aud.duration) || aud.duration <= 0) return false;
    if (aud._isBlobBacked) return true;
    try {
      const sr = aud.seekable;
      if (!sr || sr.length === 0) return false;
      const end = sr.end(sr.length - 1);
      // Servers without HTTP Range support often report seekable 0..0 or only buffered prefix
      return isFinite(end) && end >= Math.max(targetSec, Math.min(aud.duration - 0.5, aud.duration * 0.95));
    } catch (e) {
      return false;
    }
  }

  function ensureSeekableListeningAudio(itemId, aud, audioUrl, onReady) {
    if (!aud) return;
    if (aud._isBlobBacked) {
      if (isFinite(aud.duration) && aud.duration > 0) {
        if (onReady) onReady(aud);
      } else if (onReady) {
        aud.addEventListener("loadedmetadata", () => onReady(aud), { once: true });
      }
      return;
    }
    const srcUrl = audioUrl || aud._sourceUrl;
    if (!srcUrl) return;
    if (!listeningAudioBlobPromise[itemId]) {
      listeningAudioBlobPromise[itemId] = fetch(srcUrl)
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.arrayBuffer().then(buf => ({
            buf,
            ct: res.headers.get("content-type") || ""
          }));
        })
        .then(({ buf, ct }) => {
          const mime = srcUrl.toLowerCase().endsWith(".m4a")
            ? "audio/mp4"
            : (ct || "audio/mpeg");
          const blobUrl = URL.createObjectURL(new Blob([buf], { type: mime }));
          const wasPlaying = !aud.paused && !aud.ended;
          const prevTime = aud.currentTime || 0;
          aud._isBlobBacked = true;
          aud._blobUrl = blobUrl;
          aud.src = blobUrl;
          aud.load();
          return new Promise(resolve => {
            const finish = () => {
              const dur = isFinite(aud.duration) && aud.duration > 0 ? aud.duration : 0;
              if (typeof aud._pendingSeekRatio === "number" && dur > 0) {
                aud.currentTime = aud._pendingSeekRatio * dur;
                aud._pendingSeekRatio = null;
              } else if (prevTime > 0 && dur > 0) {
                aud.currentTime = Math.min(dur, prevTime);
              }
              if (wasPlaying) aud.play().catch(() => {});
              resolve(aud);
            };
            if (aud.readyState >= 1 && isFinite(aud.duration) && aud.duration > 0) {
              finish();
            } else {
              aud.addEventListener("loadedmetadata", finish, { once: true });
            }
          });
        })
        .catch(() => {
          delete listeningAudioBlobPromise[itemId];
          return aud;
        });
    }
    listeningAudioBlobPromise[itemId].then(() => {
      if (onReady) onReady(aud);
    });
  }

  function stopAllListeningAudio(exceptId) {
    Object.keys(listeningAudioMap).forEach(id => {
      if (id === exceptId) return;
      const a = listeningAudioMap[id];
      if (a && !a.paused) {
        try { a.pause(); } catch (e) {}
      }
    });
    if (!exceptId) activeListeningAudioId = "";
  }

  function formatAudioTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function formatTimerMMSS(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const r = (s % 60).toString().padStart(2, "0");
    return `${m}:${r}`;
  }

  function stopExamTimer() {
    if (timerIntervalId) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
    state.timerRunning = false;
  }

  function resetExamTimerForTest(testId) {
    if (state.timerTestId !== testId) {
      stopExamTimer();
      state.timerTestId = testId;
      state.timerRemainingSec = 60 * 60;
    }
  }

  function toggleExamTimer() {
    if (state.timerRunning) {
      stopExamTimer();
      renderTimerPillOnly();
      return;
    }
    if (state.timerRemainingSec <= 0) {
      state.timerRemainingSec = 60 * 60;
    }
    state.timerRunning = true;
    renderTimerPillOnly();
    timerIntervalId = setInterval(() => {
      if (state.timerRemainingSec > 0) {
        state.timerRemainingSec--;
        renderTimerPillOnly();
      } else {
        stopExamTimer();
        renderTimerPillOnly();
      }
    }, 1000);
  }

  function renderTimerPillOnly() {
    const btn = document.getElementById("btn-exam-timer");
    if (!btn) return;
    const isWarn = state.timerRemainingSec <= 300;
    btn.classList.toggle("running", state.timerRunning && !isWarn);
    btn.classList.toggle("warning", isWarn);
    const txt = btn.querySelector("[data-timer-text]");
    if (txt) {
      txt.textContent = state.timerRemainingSec <= 0 ? "Hết giờ!" : formatTimerMMSS(state.timerRemainingSec);
    }
  }

  // --------------------------------------------------------------------------
  // CATALOG & AGGREGATIONS
  // --------------------------------------------------------------------------
  function getCurrentTest() {
    return TEST_BY_ID[state.currentTestId] || TESTS[0] || null;
  }

  function getCurrentPassage() {
    const t = getCurrentTest();
    if (!t || !Array.isArray(t.parts)) return ALL_PASSAGES[0] || null;
    return t.parts.find(p => p.part === state.currentPartNum) || t.parts[0] || null;
  }

  function getCompletedPassagesCount() {
    const stu = getActiveStudent();
    return ALL_PASSAGES.filter(p => stu.passages[p.id] && stu.passages[p.id].submitted).length;
  }

  function getTestProgressSummary(test) {
    const stu = getActiveStudent();
    let answered = 0;
    let submittedParts = 0;
    let correct = 0;
    let total = 0;
    (test.parts || []).forEach(p => {
      const ps = stu.passages[p.id];
      total += (p.questions || []).length;
      if (ps) {
        answered += (p.questions || []).filter(q => Boolean(ps.answers && ps.answers[q.id])).length;
        if (ps.submitted) {
          submittedParts++;
          correct += ps.score || 0;
        }
      }
    });
    const fullRec = stu.fullTests && stu.fullTests[test.id];
    const effectiveCorrect = fullRec && fullRec.submitted ? fullRec.score : correct;
    const score10 = submittedParts > 0 || (fullRec && fullRec.submitted)
      ? computeVstepScore10(effectiveCorrect, total || 40)
      : null;
    return {
      answered,
      submittedParts,
      correct: effectiveCorrect,
      total: total || 40,
      score10,
      band: score10 !== null ? getVstepBand(score10) : null,
      isFullDone: submittedParts >= 4 || Boolean(fullRec && fullRec.submitted)
    };
  }

  // --------------------------------------------------------------------------
  // SEQUENTIAL PROGRESSION LOCK ENGINE (ALL CLASSES UNLOCKED)
  // --------------------------------------------------------------------------
  const STRICT_PROGRESS_CLASSES = [];

  function isStrictProgressionActive() {
    if (STRICT_PROGRESS_CLASSES.length === 0) return false;
    if (cloudState.isTeacher) return false;
    if (!currentAccount) return false;
    if (CLOUD && typeof CLOUD.isAdminEmail === "function" && CLOUD.isAdminEmail(currentAccount.email)) return false;
    const cls = String(currentAccount.className || "").trim().toUpperCase();
    return STRICT_PROGRESS_CLASSES.includes(cls);
  }

  function getActiveStudentClassLabel() {
    const cls = String((currentAccount && currentAccount.className) || "").trim().toUpperCase();
    return cls ? `Lớp ${cls}` : "Lớp của bạn";
  }

  function getReadingQTypesUnlockStats() {
    let doneCount = 0;
    let firstUndoneQt = null;
    QUESTION_TYPES.forEach(qt => {
      const done = getQuestionTypeProgress(qt).isDone;
      if (done) doneCount++;
      else if (!firstUndoneQt) firstUndoneQt = qt;
    });
    const totalCount = QUESTION_TYPES.length;
    return {
      doneCount,
      totalCount,
      allDone: totalCount > 0 && doneCount >= totalCount,
      firstUndoneQt
    };
  }

  function isReadingTestCompleted(test) {
    if (!test) return false;
    const stu = getActiveStudent();
    if (stu.completedTestIds && stu.completedTestIds[test.id]) return true;
    if (cloudState.submissionsByKey && cloudState.submissionsByKey[`${test.id}__full`]) return true;
    return getTestProgressSummary(test).isFullDone;
  }

  function getReadingTestsUnlockStats() {
    let doneCount = 0;
    let firstUndoneTest = null;
    TESTS.forEach(t => {
      if (isReadingTestCompleted(t)) doneCount++;
      else if (!firstUndoneTest) firstUndoneTest = t;
    });
    return { doneCount, totalCount: TESTS.length, firstUndoneTest };
  }

  function getReadingTestLockInfo(testOrId) {
    const test = typeof testOrId === "string" ? TEST_BY_ID[testOrId] : testOrId;
    if (!test || !isStrictProgressionActive()) {
      return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
    }
    const idx = TESTS.findIndex(t => t.id === test.id);
    if (idx < 0) {
      return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
    }

    const qtStats = getReadingQTypesUnlockStats();
    const clsLabel = getActiveStudentClassLabel();
    if (!qtStats.allDone) {
      const targetQt = qtStats.firstUndoneQt || QUESTION_TYPES[0];
      const cleanName = targetQt ? String(targetQt.shortName || "").replace(/\s*\([^)]*\)/g, "").trim() : "";
      return {
        locked: true,
        gate: "reading-qtypes",
        title: `Đề Reading ${test.testNumber} đang tạm khoá`,
        reason: `${clsLabel} cần hoàn thành hết bài tập của cả ${qtStats.totalCount} dạng câu hỏi Reading (${qtStats.doneCount}/${qtStats.totalCount}) trước khi mở khoá Bộ ${TESTS.length} Đề Thi.`,
        shortReason: `Hoàn thành ${qtStats.totalCount} dạng câu hỏi (${qtStats.doneCount}/${qtStats.totalCount})`,
        progressText: `Tiến độ 8 dạng câu hỏi: ${qtStats.doneCount}/${qtStats.totalCount} dạng đã hoàn thành`,
        progressPct: qtStats.totalCount ? Math.round((qtStats.doneCount / qtStats.totalCount) * 100) : 0,
        ctaLabel: targetQt ? `Làm tiếp Dạng ${targetQt.num}: ${cleanName} →` : "Vào học 8 Dạng Câu Hỏi →",
        ctaType: targetQt ? "qtype" : "nav",
        ctaId: targetQt ? targetQt.id : "question-types"
      };
    }

    for (let i = 0; i < idx; i++) {
      const prevTest = TESTS[i];
      if (!isReadingTestCompleted(prevTest)) {
        const testStats = getReadingTestsUnlockStats();
        return {
          locked: true,
          gate: "reading-prev-test",
          prevTest,
          title: `Đề Reading ${test.testNumber} đang tạm khoá`,
          reason: `${clsLabel} cần hoàn thành và nộp đủ 40/40 câu của Đề Reading ${prevTest.testNumber} trước khi mở khoá Đề Reading ${test.testNumber}.`,
          shortReason: `Cần hoàn thành Đề ${prevTest.testNumber} trước`,
          progressText: `Tiến độ luyện đề: ${testStats.doneCount}/${testStats.totalCount} đề đã hoàn thành`,
          progressPct: testStats.totalCount ? Math.round((testStats.doneCount / testStats.totalCount) * 100) : 0,
          ctaLabel: `Vào làm Đề Reading ${prevTest.testNumber} →`,
          ctaType: "test",
          ctaId: prevTest.id
        };
      }
    }

    return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
  }

  function isListeningUnitCompleted(unit) {
    if (!unit) return false;
    const stu = getActiveStudent();
    if (stu.completedListeningIds && stu.completedListeningIds[unit.id]) return true;
    return getListeningPartProgress(unit).isDone;
  }

  function getListeningQTypesUnlockStats() {
    let doneCount = 0;
    let firstUndoneLq = null;
    LISTENING_QTYPES.forEach(lq => {
      if (isListeningUnitCompleted(lq)) doneCount++;
      else if (!firstUndoneLq) firstUndoneLq = lq;
    });
    const totalCount = LISTENING_QTYPES.length;
    return {
      doneCount,
      totalCount,
      allDone: totalCount > 0 && doneCount >= totalCount,
      firstUndoneLq
    };
  }

  function getListeningPartsUnlockStats() {
    let doneCount = 0;
    let firstUndonePart = null;
    LISTENING_PARTS.forEach(lp => {
      if (isListeningUnitCompleted(lp)) doneCount++;
      else if (!firstUndonePart) firstUndonePart = lp;
    });
    return { doneCount, totalCount: LISTENING_PARTS.length, firstUndonePart };
  }

  function getListeningPartLockInfo(partOrId) {
    const lp = typeof partOrId === "string" ? LS_PART_BY_ID[partOrId] : partOrId;
    if (!lp || !isStrictProgressionActive()) {
      return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
    }
    const idx = LISTENING_PARTS.findIndex(x => x.id === lp.id);
    if (idx < 0) {
      return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
    }

    const lsQtStats = getListeningQTypesUnlockStats();
    const clsLabel = getActiveStudentClassLabel();
    if (!lsQtStats.allDone) {
      const targetLq = lsQtStats.firstUndoneLq || LISTENING_QTYPES[0];
      return {
        locked: true,
        gate: "listening-qtypes",
        title: `${lp.shortName} Listening đang tạm khoá`,
        reason: `${clsLabel} cần hoàn thành hết bài tập của cả ${lsQtStats.totalCount} dạng câu hỏi Listening (${lsQtStats.doneCount}/${lsQtStats.totalCount}) trước khi mở khoá phần 3 Bài học theo Part.`,
        shortReason: `Hoàn thành ${lsQtStats.totalCount} dạng câu hỏi (${lsQtStats.doneCount}/${lsQtStats.totalCount})`,
        progressText: `Tiến độ 5 dạng câu hỏi Listening: ${lsQtStats.doneCount}/${lsQtStats.totalCount} dạng đã hoàn thành`,
        progressPct: lsQtStats.totalCount ? Math.round((lsQtStats.doneCount / lsQtStats.totalCount) * 100) : 0,
        ctaLabel: targetLq ? `Làm tiếp Dạng ${targetLq.num}: ${targetLq.shortName} →` : "Vào học 5 Dạng Câu Hỏi →",
        ctaType: targetLq ? "ls-qtype" : "nav",
        ctaId: targetLq ? targetLq.id : "listening-qtypes"
      };
    }

    for (let i = 0; i < idx; i++) {
      const prevLp = LISTENING_PARTS[i];
      if (!isListeningUnitCompleted(prevLp)) {
        const partStats = getListeningPartsUnlockStats();
        return {
          locked: true,
          gate: "listening-prev-part",
          prevPart: prevLp,
          title: `${lp.shortName} Listening đang tạm khoá`,
          reason: `${clsLabel} cần hoàn thành hết bài tập của ${prevLp.shortName} trước khi mở khoá ${lp.shortName}.`,
          shortReason: `Cần hoàn thành ${prevLp.shortName} trước`,
          progressText: `Tiến độ 3 Part Listening: ${partStats.doneCount}/${partStats.totalCount} Part đã hoàn thành`,
          progressPct: partStats.totalCount ? Math.round((partStats.doneCount / partStats.totalCount) * 100) : 0,
          ctaLabel: `Vào học ${prevLp.shortName} →`,
          ctaType: "ls-part",
          ctaId: prevLp.id
        };
      }
    }

    return { locked: false, gate: "", reason: "", shortReason: "", ctaLabel: "", ctaType: "", ctaId: "" };
  }

  function openLockModal(lockInfo) {
    if (!lockInfo || !lockInfo.locked) return;
    state.lockModal = {
      title: lockInfo.title || "Nội dung đang tạm khoá",
      message: lockInfo.reason || "Bạn cần hoàn thành bài học trước đó để mở khoá phần này.",
      progressText: lockInfo.progressText || "",
      progressPct: typeof lockInfo.progressPct === "number" ? lockInfo.progressPct : 0,
      ctaLabel: lockInfo.ctaLabel || "",
      ctaType: lockInfo.ctaType || "",
      ctaId: lockInfo.ctaId || ""
    };
    state.mobileSidebarOpen = false;
    state.notifOpen = false;
    state.accountMenuOpen = false;
    state.searchOpen = false;
    renderApp();
  }

  function getMasterKeywordList() {
    const list = [];
    const seen = new Set();
    TESTS.forEach(t => {
      (t.parts || []).forEach(p => {
        (p.keywordTable || []).forEach(it => {
          const qStr = String(it.q || "").trim();
          const pStr = String(it.p || "").trim();
          if (!qStr || !pStr) return;
          const key = `${qStr.toLowerCase()}__${pStr.toLowerCase()}`;
          if (seen.has(key)) return;
          seen.add(key);
          list.push({
            q: qStr,
            p: pStr,
            vi: it.vi || "",
            ipa: it.ipa || "",
            testId: t.id,
            source: `Đề ${t.testNumber} - Part ${p.part}`
          });
        });
      });
    });
    return list;
  }

  const MASTER_KEYWORDS = getMasterKeywordList();

  function evaluateQuestion(q, rawUserAns) {
    const selected = String(rawUserAns || "").trim().toUpperCase();
    if (!selected) return { isCorrect: false, isEmpty: true };
    const accepted = Array.isArray(q.accepted) ? q.accepted : [q.displayAnswer];
    return { isCorrect: accepted.includes(selected), isEmpty: false };
  }

  async function syncSubmissionToCloud(payload) {
    const client = CLOUD ? CLOUD.getClient() : null;
    if (!client || !currentAccount || state.localPreviewMode) return;
    try {
      const nowIso = new Date().toISOString();
      const row = {
        id: `${currentAccount.id}__${payload.testId}__${payload.partId}`,
        user_id: currentAccount.id,
        test_id: payload.testId,
        test_title: payload.testTitle,
        part_id: payload.partId,
        part_title: payload.partTitle,
        score: payload.score,
        total: payload.total,
        score_10: payload.score10,
        vstep_band: payload.vstepBand,
        target_level: CLOUD.inferTargetLevelFromClass(currentAccount.className, "B1"),
        answers_json: payload.answers || {},
        part_scores_json: payload.partScores || {},
        submitted_at: nowIso,
        updated_at: nowIso
      };
      const { data, error } = await client
        .from("reading_submissions")
        .upsert(row, { onConflict: "id" })
        .select("*")
        .maybeSingle();
      if (!error && data) {
        cloudState.submissionsByKey[`${payload.testId}__${payload.partId}`] = data;
      }
      await client.from("profiles").update({ last_active_at: nowIso }).eq("id", currentAccount.id);
    } catch (e) {}
  }

  function gradeCurrentPart() {
    const test = getCurrentTest();
    const p = getCurrentPassage();
    if (!test || !p) return;
    const pState = ensurePassageState(p.id);
    let score = 0;
    (p.questions || []).forEach(q => {
      if (evaluateQuestion(q, pState.answers[q.id]).isCorrect) score++;
    });
    const total = (p.questions || []).length || 10;
    const score10 = computeVstepScore10(score, total);
    const band = getVstepBand(score10);
    const nowIso = new Date().toISOString();

    pState.submitted = true;
    pState.score = score;
    pState.total = total;
    pState.submittedAt = nowIso;

    const stu = getActiveStudent();
    stu.notifications.unshift({
      id: "sub_" + Date.now(),
      title: `Đã chấm ${test.title} - Part ${p.part}`,
      sub: `Đúng ${score}/${total} câu (${Math.round((score / total) * 100)}%) - Quy đổi ${score10.toFixed(1)}/10 (${band.code})`,
      time: formatDateTime(nowIso),
      read: false,
      actionTestId: test.id,
      actionPartNum: p.part
    });
    if (stu.notifications.length > 25) stu.notifications = stu.notifications.slice(0, 25);

    // Check if all 4 parts are now submitted -> also update fullTests summary
    const all4Submitted = (test.parts || []).every(part => stu.passages[part.id] && stu.passages[part.id].submitted);
    if (all4Submitted) {
      let fullScore = 0;
      let fullTotal = 0;
      const partScores = {};
      const allAns = {};
      test.parts.forEach(part => {
        const ps = stu.passages[part.id];
        fullScore += ps.score || 0;
        fullTotal += ps.total || 10;
        partScores[`p${part.part}`] = { score: ps.score || 0, total: ps.total || 10 };
        Object.assign(allAns, ps.answers || {});
      });
      const full10 = computeVstepScore10(fullScore, fullTotal || 40);
      const fullBand = getVstepBand(full10);
      stu.fullTests[test.id] = {
        submitted: true,
        score: fullScore,
        total: fullTotal || 40,
        score10: full10,
        bandCode: fullBand.code,
        submittedAt: nowIso,
        partScores
      };
      stu.completedTestIds[test.id] = true;
      syncSubmissionToCloud({
        testId: test.id,
        testTitle: test.title,
        partId: "full",
        partTitle: "Full Test (40 câu)",
        score: fullScore,
        total: fullTotal || 40,
        score10: full10,
        vstepBand: fullBand.code,
        answers: allAns,
        partScores
      });
    } else {
      syncSubmissionToCloud({
        testId: test.id,
        testTitle: test.title,
        partId: p.id,
        partTitle: `Part ${p.part}: ${p.title}`,
        score,
        total,
        score10,
        vstepBand: band.code,
        answers: pState.answers || {},
        partScores: { [`p${p.part}`]: { score, total } }
      });
    }

    persist();
    renderApp();
  }

  function getTestAnswerBreakdown(test) {
    let totalAnswered = 0;
    let totalQuestions = 0;
    const missingParts = [];
    (test && test.parts ? test.parts : []).forEach(pt => {
      const ps = ensurePassageState(pt.id);
      const qCount = (pt.questions || []).length;
      const ansCount = (pt.questions || []).filter(q => Boolean(ps.answers && ps.answers[q.id])).length;
      totalQuestions += qCount;
      totalAnswered += ansCount;
      if (ansCount < qCount) {
        missingParts.push({ part: pt.part, missing: qCount - ansCount });
      }
    });
    return {
      totalAnswered,
      totalQuestions: totalQuestions || 40,
      missingParts,
      isComplete: totalQuestions > 0 && totalAnswered >= totalQuestions
    };
  }

  function resetEntireTest() {
    const test = getCurrentTest();
    if (!test) return;
    const stu = getActiveStudent();
    (test.parts || []).forEach(p => {
      const ps = ensurePassageState(p.id);
      ps.answers = {};
      ps.submitted = false;
      ps.score = 0;
      ps.submittedAt = "";
    });
    if (stu.fullTests && stu.fullTests[test.id]) {
      delete stu.fullTests[test.id];
    }
    state.activeEvidenceSentenceId = "";
    state.timerTestId = "";
    resetExamTimerForTest(test.id);
    persist();
    renderApp(true);
  }

  function gradeEntireTest() {
    const test = getCurrentTest();
    if (!test) return;
    const breakdown = getTestAnswerBreakdown(test);
    if (!breakdown.isComplete) {
      const detail = breakdown.missingParts.map(m => `Part ${m.part} (còn ${m.missing} câu)`).join(", ");
      alert(`Vui lòng hoàn thành đủ 40/40 câu ở cả 4 Part trước khi nộp bài!\nChưa hoàn thành: ${detail}.`);
      return;
    }
    const stu = getActiveStudent();

    stopExamTimer();
    const nowIso = new Date().toISOString();
    let fullScore = 0;
    let fullTotal = 0;
    const partScores = {};
    const allAns = {};

    (test.parts || []).forEach(p => {
      const ps = ensurePassageState(p.id);
      let pScore = 0;
      const pTotal = (p.questions || []).length || 10;
      (p.questions || []).forEach(q => {
        if (evaluateQuestion(q, ps.answers[q.id]).isCorrect) pScore++;
      });
      ps.submitted = true;
      ps.score = pScore;
      ps.total = pTotal;
      ps.submittedAt = nowIso;
      fullScore += pScore;
      fullTotal += pTotal;
      partScores[`p${p.part}`] = { score: pScore, total: pTotal };
      Object.assign(allAns, ps.answers || {});
    });

    const full10 = computeVstepScore10(fullScore, fullTotal || 40);
    const fullBand = getVstepBand(full10);

    stu.fullTests[test.id] = {
      submitted: true,
      score: fullScore,
      total: fullTotal || 40,
      score10: full10,
      bandCode: fullBand.code,
      submittedAt: nowIso,
      partScores
    };
    stu.completedTestIds[test.id] = true;

    stu.notifications.unshift({
      id: "full_" + Date.now(),
      title: `Hoàn thành Full Test: ${test.title}`,
      sub: `Tổng ${fullScore}/${fullTotal} câu → ${full10.toFixed(1)}/10 điểm VSTEP (${fullBand.label})`,
      time: formatDateTime(nowIso),
      read: false,
      actionTestId: test.id,
      actionPartNum: state.currentPartNum
    });
    if (stu.notifications.length > 25) stu.notifications = stu.notifications.slice(0, 25);

    syncSubmissionToCloud({
      testId: test.id,
      testTitle: test.title,
      partId: "full",
      partTitle: "Full Test (40 câu)",
      score: fullScore,
      total: fullTotal || 40,
      score10: full10,
      vstepBand: fullBand.code,
      answers: allAns,
      partScores
    });

    persist();
    renderApp();
  }

  // --------------------------------------------------------------------------
  // HIGHLIGHTING ENGINE (EXACT 5-COLOR RIGHT-CLICK ENGINE FROM IELTS READING)
  // --------------------------------------------------------------------------
  function normalizeHighlightColor(val) {
    if (val === true) return "yellow";
    if (typeof val === "string" && HIGHLIGHT_COLORS.some(c => c.key === val)) return val;
    return "";
  }

  function applyTextHighlight(pState, sentId, start, end, color) {
    if (end <= start) return;
    if (!pState.textHighlights) pState.textHighlights = {};
    const prev = Array.isArray(pState.textHighlights[sentId]) ? pState.textHighlights[sentId] : [];
    const next = [];
    prev.forEach(r => {
      if (r.end <= start || r.start >= end) {
        next.push(r);
      } else {
        if (r.start < start) next.push({ start: r.start, end: start, color: r.color });
        if (r.end > end) next.push({ start: end, end: r.end, color: r.color });
      }
    });
    next.push({ start, end, color });
    next.sort((a, b) => a.start - b.start);
    const merged = [];
    next.forEach(r => {
      const last = merged[merged.length - 1];
      if (last && last.color === r.color && last.end >= r.start) {
        last.end = Math.max(last.end, r.end);
      } else {
        merged.push({ ...r });
      }
    });
    pState.textHighlights[sentId] = merged;
  }

  function removeTextHighlightRange(pState, sentId, start, end) {
    if (!pState.textHighlights || !Array.isArray(pState.textHighlights[sentId])) return;
    const prev = pState.textHighlights[sentId];
    const next = [];
    prev.forEach(r => {
      if (r.end <= start || r.start >= end) {
        next.push(r);
      } else {
        if (r.start < start) next.push({ start: r.start, end: start, color: r.color });
        if (r.end > end) next.push({ start: end, end: r.end, color: r.color });
      }
    });
    if (next.length === 0) delete pState.textHighlights[sentId];
    else pState.textHighlights[sentId] = next;
  }

  function hasAnyPassageHighlights(pState) {
    if (!pState) return false;
    const hasSent = Object.values(pState.highlightedSentences || {}).some(v => Boolean(v));
    const hasText = Object.values(pState.textHighlights || {}).some(arr => Array.isArray(arr) && arr.length > 0);
    return hasSent || hasText;
  }

  const HL_BLOCK_SEP = "\u0001";
  const HL_BLOCK_TAGS = new Set([
    "P", "DIV", "LI", "TD", "TH", "TR",
    "H1", "H2", "H3", "H4", "H5", "H6",
    "BLOCKQUOTE", "SECTION", "ARTICLE", "HEADER", "FOOTER", "MAIN", "ASIDE", "NAV",
    "UL", "OL", "TABLE", "THEAD", "TBODY", "BUTTON", "SUMMARY", "DETAILS"
  ]);
  const HL_SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEXTAREA", "SELECT", "OPTION"]);
  const HL_ABBREVS = new Set(["mr", "mrs", "ms", "dr", "prof", "st", "vs", "etc", "fig", "no", "vol", "eg", "ie"]);

  let hlMenuEl = null;
  let hlMenuCtx = null;

  function getCurrentHighlightScopeKey() {
    if (state.view === "practice") {
      const p = getCurrentPassage();
      return `practice::${p ? p.id : "none"}`;
    }
    if (state.view === "question-types") {
      return `question-types::${state.currentQuestionTypeId || "hub"}`;
    }
    if (state.view === "listening-qtypes") {
      return `listening-qtypes::${state.currentListeningQtId || "hub"}`;
    }
    if (state.view === "listening-home") {
      return `listening-home::${state.currentListeningPartId || "hub"}`;
    }
    return String(state.view || "home");
  }

  function hasActiveSelectionInside(el) {
    try {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return false;
      if (!sel.toString().trim()) return false;
      return sel.getRangeAt(0).intersectsNode(el);
    } catch (e) {
      return false;
    }
  }

  function getPageHighlightsForCurrentScope() {
    const stu = getActiveStudent();
    const list = stu.pageHighlights && stu.pageHighlights[getCurrentHighlightScopeKey()];
    return Array.isArray(list) ? list : [];
  }

  function setPageHighlightsForCurrentScope(list) {
    const stu = getActiveStudent();
    if (!stu.pageHighlights || typeof stu.pageHighlights !== "object") stu.pageHighlights = {};
    const key = getCurrentHighlightScopeKey();
    if (!Array.isArray(list) || list.length === 0) delete stu.pageHighlights[key];
    else stu.pageHighlights[key] = list;
  }

  function hasAnyCurrentViewHighlights() {
    if (getPageHighlightsForCurrentScope().length > 0) return true;
    if (state.view === "practice") {
      const p = getCurrentPassage();
      if (p && hasAnyPassageHighlights(ensurePassageState(p.id))) return true;
    }
    return false;
  }

  function shouldSkipHighlightElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (HL_SKIP_TAGS.has(el.tagName)) return true;
    if (el.id === "hl-context-menu") return true;
    if (el.classList && (el.classList.contains("hl-context-menu") || el.classList.contains("sent-vi-inline") || el.classList.contains("mcq-opt-letter"))) return true;
    if (el.hasAttribute && el.hasAttribute("data-sentence-id")) return true;
    return false;
  }

  function collectPageTextModel(rootEl) {
    const parts = [];
    const segments = [];
    let offset = 0;
    let lastBlock = null;
    function pushSep() {
      if (offset > 0 && parts[parts.length - 1] !== HL_BLOCK_SEP) {
        parts.push(HL_BLOCK_SEP);
        offset += 1;
      }
    }
    function walk(node, currentBlock) {
      if (!node) return;
      if (node.nodeType === 3) {
        const val = node.nodeValue || "";
        if (!val.length) return;
        if (lastBlock !== null && lastBlock !== currentBlock) pushSep();
        const start = offset;
        const end = offset + val.length;
        parts.push(val);
        offset = end;
        segments.push({ node, start, end, block: currentBlock });
        lastBlock = currentBlock;
        return;
      }
      if (node.nodeType !== 1 || shouldSkipHighlightElement(node)) return;
      if (node.tagName === "BR") { pushSep(); lastBlock = null; return; }
      const nextBlock = HL_BLOCK_TAGS.has(node.tagName) ? node : currentBlock;
      for (let i = 0; i < node.childNodes.length; i++) walk(node.childNodes[i], nextBlock);
    }
    walk(rootEl, rootEl);
    return { fullText: parts.join(""), segments };
  }

  function isSentenceEndAt(text, idx) {
    const ch = text[idx];
    if (ch !== "." && ch !== "!" && ch !== "?") return false;
    const nextRaw = text[idx + 1] || "";
    if (ch === "." && nextRaw === ".") return false;
    if (ch === "." && idx > 0 && /\d/.test(text[idx - 1]) && /\d/.test(nextRaw)) return false;
    let k = idx + 1;
    while (k < text.length && /["'”’)\]]/.test(text[k])) k++;
    if (k < text.length && text[k] !== HL_BLOCK_SEP && !/\s/.test(text[k])) return false;
    if (ch === ".") {
      let wStart = idx - 1;
      while (wStart >= 0 && /[A-Za-z]/.test(text[wStart])) wStart--;
      const word = text.slice(wStart + 1, idx).toLowerCase();
      if (word && HL_ABBREVS.has(word)) return false;
    }
    return true;
  }

  function expandOffsetsToSentence(fullText, selStart, selEnd) {
    const len = fullText.length;
    let s = Math.max(0, Math.min(len, selStart));
    let e = Math.max(s, Math.min(len, selEnd));
    while (s < e && (fullText[s] === HL_BLOCK_SEP || /\s/.test(fullText[s]))) s++;
    while (e > s && (fullText[e - 1] === HL_BLOCK_SEP || /\s/.test(fullText[e - 1]))) e--;
    if (e <= s) return { start: s, end: e };
    let sentStart = 0;
    for (let i = s - 1; i >= 0; i--) {
      if (fullText[i] === HL_BLOCK_SEP) { sentStart = i + 1; break; }
      if (isSentenceEndAt(fullText, i)) { sentStart = i + 1; break; }
    }
    let sentEnd = len;
    for (let i = e; i < len; i++) {
      if (fullText[i] === HL_BLOCK_SEP) { sentEnd = i; break; }
      if (isSentenceEndAt(fullText, i)) { sentEnd = i + 1; break; }
    }
    while (sentStart < sentEnd && /\s/.test(fullText[sentStart])) sentStart++;
    while (sentEnd > sentStart && /\s/.test(fullText[sentEnd - 1])) sentEnd--;
    return { start: sentStart, end: sentEnd };
  }

  function createPageHighlightEntry(fullText, start, end, color, isSentence) {
    const exact = fullText.slice(start, end);
    if (!exact || !exact.replace(new RegExp(HL_BLOCK_SEP, "g"), "").trim()) return null;
    return {
      id: "phl_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
      color: normalizeHighlightColor(color) || "yellow",
      exact,
      prefix: fullText.slice(Math.max(0, start - 32), start),
      suffix: fullText.slice(end, Math.min(fullText.length, end + 32)),
      isSentence: Boolean(isSentence)
    };
  }

  function resolvePageHighlightMatch(fullText, hl) {
    if (!hl || !hl.exact) return null;
    const needle = hl.exact;
    const len = needle.length;
    const candidates = [];
    let from = 0;
    while (from <= fullText.length - len) {
      const idx = fullText.indexOf(needle, from);
      if (idx === -1) break;
      candidates.push(idx);
      from = idx + 1;
    }
    if (candidates.length === 0) return null;
    if (candidates.length === 1) return { start: candidates[0], end: candidates[0] + len };

    const wantPre = String(hl.prefix || "");
    const wantSuf = String(hl.suffix || "");
    let bestIdx = candidates[0];
    let bestScore = -1;
    candidates.forEach(idx => {
      let score = 0;
      const pre = fullText.slice(Math.max(0, idx - wantPre.length), idx);
      for (let i = 1; i <= Math.min(pre.length, wantPre.length); i++) {
        if (pre[pre.length - i] === wantPre[wantPre.length - i]) score++;
        else break;
      }
      const suf = fullText.slice(idx + len, idx + len + wantSuf.length);
      for (let i = 0; i < Math.min(suf.length, wantSuf.length); i++) {
        if (suf[i] === wantSuf[i]) score++;
        else break;
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });
    return { start: bestIdx, end: bestIdx + len };
  }

  function trimOverlappingPageHighlights(list, fullText, cutStart, cutEnd) {
    if (!Array.isArray(list) || cutEnd <= cutStart) return Array.isArray(list) ? list.slice() : [];
    const next = [];
    list.forEach(hl => {
      const match = resolvePageHighlightMatch(fullText, hl);
      if (!match || match.end <= cutStart || match.start >= cutEnd) {
        next.push(hl);
        return;
      }
      // Partially covered: keep uncovered left and/or right slice
      if (match.start < cutStart) {
        const leftEntry = createPageHighlightEntry(fullText, match.start, cutStart, hl.color, false);
        if (leftEntry) next.push(leftEntry);
      }
      if (match.end > cutEnd) {
        const rightEntry = createPageHighlightEntry(fullText, cutEnd, match.end, hl.color, false);
        if (rightEntry) next.push(rightEntry);
      }
    });
    return next;
  }

  function flattenNonOverlappingSpans(rawSpans) {
    // Later spans override earlier spans on overlapping ranges -> strictly sorted, non-overlapping output
    let result = [];
    rawSpans.forEach(sp => {
      if (!sp || sp.end <= sp.start) return;
      const next = [];
      result.forEach(ex => {
        if (ex.end <= sp.start || ex.start >= sp.end) {
          next.push(ex);
        } else {
          if (ex.start < sp.start) next.push({ ...ex, end: sp.start });
          if (ex.end > sp.end) next.push({ ...ex, start: sp.end });
        }
      });
      next.push({ ...sp });
      next.sort((a, b) => a.start - b.start);
      result = next;
    });
    return result;
  }

  function unwrapAllPageHighlights(rootEl) {
    if (!rootEl) return;
    const touchedParents = new Set();
    rootEl.querySelectorAll("mark[data-page-hl-id]").forEach(mark => {
      const parent = mark.parentNode;
      if (!parent) return;
      touchedParents.add(parent);
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
    });
    touchedParents.forEach(parent => {
      try { parent.normalize(); } catch (e) {}
    });
  }

  function applyPageHighlights(rootEl) {
    if (!rootEl) return;
    const list = getPageHighlightsForCurrentScope();
    if (!list.length) return;
    const model = collectPageTextModel(rootEl);
    if (!model.fullText) return;
    const rawSpans = [];
    list.forEach(hl => {
      const color = normalizeHighlightColor(hl.color);
      const match = resolvePageHighlightMatch(model.fullText, hl);
      if (!color || !match || match.end <= match.start) return;
      rawSpans.push({ start: match.start, end: match.end, color, id: hl.id });
    });
    const spans = flattenNonOverlappingSpans(rawSpans);
    if (!spans.length) return;
    let spanCursor = 0;
    model.segments.forEach(seg => {
      while (spanCursor < spans.length && spans[spanCursor].end <= seg.start) spanCursor++;
      if (spanCursor >= spans.length || spans[spanCursor].start >= seg.end) return;
      const node = seg.node;
      const parent = node.parentNode;
      if (!parent) return;
      const text = node.nodeValue || "";
      const frag = document.createDocumentFragment();
      let localPos = 0;
      for (let k = spanCursor; k < spans.length; k++) {
        const sp = spans[k];
        if (sp.start >= seg.end) break;
        const ovStart = Math.max(localPos, Math.max(seg.start, sp.start) - seg.start);
        const ovEnd = Math.min(seg.end, sp.end) - seg.start;
        if (ovEnd <= ovStart) continue;
        if (ovStart > localPos) frag.appendChild(document.createTextNode(text.slice(localPos, ovStart)));
        const mark = document.createElement("mark");
        mark.className = `user-hl-mark hl-${sp.color}`;
        mark.setAttribute("data-page-hl-id", sp.id);
        mark.textContent = text.slice(ovStart, ovEnd);
        frag.appendChild(mark);
        localPos = ovEnd;
      }
      if (localPos < text.length) frag.appendChild(document.createTextNode(text.slice(localPos)));
      parent.replaceChild(frag, node);
    });
  }

  function refreshPageHighlightsInPlace() {
    const root = document.getElementById("app");
    if (!root) return;
    unwrapAllPageHighlights(root);
    applyPageHighlights(root);
  }

  function closeHighlightContextMenu() {
    hlMenuCtx = null;
    if (hlMenuEl && hlMenuEl.parentNode) hlMenuEl.parentNode.removeChild(hlMenuEl);
    hlMenuEl = null;
  }

  function clearBrowserSelection() {
    try {
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && sel.removeAllRanges) sel.removeAllRanges();
    } catch (e) {}
  }

  function copyTextToClipboard(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  function capturePassageTargetsFromRange(range) {
    const passageCard = document.getElementById("passage-paper-card");
    if (!passageCard || !range) return [];
    const targets = [];
    passageCard.querySelectorAll("[data-sentence-id]").forEach(sentEl => {
      if (!range.intersectsNode(sentEl)) return;
      const sId = sentEl.getAttribute("data-sentence-id");
      const walker = document.createTreeWalker(sentEl, NodeFilter.SHOW_TEXT);
      let offset = 0;
      let hlStart = null;
      let hlEnd = null;
      let node;
      while ((node = walker.nextNode())) {
        const nodeLen = node.nodeValue ? node.nodeValue.length : 0;
        if (nodeLen > 0) {
          const nodeRange = document.createRange();
          nodeRange.selectNodeContents(node);
          const endsBefore = range.compareBoundaryPoints(Range.END_TO_START, nodeRange) >= 0;
          const startsAfter = range.compareBoundaryPoints(Range.START_TO_END, nodeRange) <= 0;
          if (!endsBefore && !startsAfter) {
            const localStart = range.compareBoundaryPoints(Range.START_TO_START, nodeRange) <= 0 ? 0 : range.startOffset;
            const localEnd = range.compareBoundaryPoints(Range.END_TO_END, nodeRange) >= 0 ? nodeLen : range.endOffset;
            if (localEnd > localStart) {
              if (hlStart === null) hlStart = offset + localStart;
              hlEnd = offset + localEnd;
            }
          }
        }
        offset += nodeLen;
      }
      if (hlStart !== null && hlEnd !== null && hlEnd > hlStart) {
        targets.push({ sentId: sId, start: hlStart, end: hlEnd, sentLen: offset });
      }
    });
    return targets;
  }

  function capturePageTargetFromRange(rootEl, range) {
    const model = collectPageTextModel(rootEl);
    if (!model.segments.length) return null;
    let selStart = null;
    let selEnd = null;
    for (let i = 0; i < model.segments.length; i++) {
      const seg = model.segments[i];
      const nodeLen = seg.node.nodeValue ? seg.node.nodeValue.length : 0;
      if (!nodeLen) continue;
      const nodeRange = document.createRange();
      nodeRange.selectNodeContents(seg.node);
      const endsBefore = range.compareBoundaryPoints(Range.END_TO_START, nodeRange) >= 0;
      const startsAfter = range.compareBoundaryPoints(Range.START_TO_END, nodeRange) <= 0;
      if (!endsBefore && !startsAfter) {
        const localStart = range.compareBoundaryPoints(Range.START_TO_START, nodeRange) <= 0 ? 0 : range.startOffset;
        const localEnd = range.compareBoundaryPoints(Range.END_TO_END, nodeRange) >= 0 ? nodeLen : range.endOffset;
        if (localEnd > localStart) {
          if (selStart === null) selStart = seg.start + localStart;
          selEnd = seg.start + localEnd;
        }
      }
    }
    if (selStart === null || selEnd === null || selEnd <= selStart) return null;
    const sentBounds = expandOffsetsToSentence(model.fullText, selStart, selEnd);
    return {
      fullText: model.fullText,
      start: selStart,
      end: selEnd,
      sentStart: sentBounds.start,
      sentEnd: sentBounds.end
    };
  }

  function executeMenuHighlightSelection(color) {
    if (!hlMenuCtx) return;
    const safeColor = normalizeHighlightColor(color) || "yellow";
    state.highlightColor = safeColor;
    const ctx = hlMenuCtx;
    closeHighlightContextMenu();
    let needFullRender = false;
    let needPageRefresh = false;

    if (ctx.hasSelection) {
      if (ctx.passageTargets.length > 0 && state.view === "practice") {
        const p = getCurrentPassage();
        const pState = ensurePassageState(p.id);
        ctx.passageTargets.forEach(t => applyTextHighlight(pState, t.sentId, t.start, t.end, safeColor));
        needFullRender = true;
      } else if (ctx.pageTarget) {
        const entry = createPageHighlightEntry(ctx.pageTarget.fullText, ctx.pageTarget.start, ctx.pageTarget.end, safeColor, false);
        if (entry) {
          const list = trimOverlappingPageHighlights(
            getPageHighlightsForCurrentScope(),
            ctx.pageTarget.fullText,
            ctx.pageTarget.start,
            ctx.pageTarget.end
          );
          list.push(entry);
          setPageHighlightsForCurrentScope(list);
          needPageRefresh = true;
        }
      }
    } else if (ctx.clickedPassageMark && state.view === "practice") {
      const pState = ensurePassageState(getCurrentPassage().id);
      applyTextHighlight(pState, ctx.clickedPassageMark.sentId, ctx.clickedPassageMark.start, ctx.clickedPassageMark.end, safeColor);
      needFullRender = true;
    } else if (ctx.clickedPassageSentId && state.view === "practice") {
      const pState = ensurePassageState(getCurrentPassage().id);
      if (!pState.highlightedSentences) pState.highlightedSentences = {};
      pState.highlightedSentences[ctx.clickedPassageSentId] = safeColor;
      needFullRender = true;
    } else if (ctx.clickedPageHlId) {
      const list = getPageHighlightsForCurrentScope().slice();
      const target = list.find(h => h.id === ctx.clickedPageHlId);
      if (target) {
        target.color = safeColor;
        setPageHighlightsForCurrentScope(list);
        needPageRefresh = true;
      }
    }

    clearBrowserSelection();
    if (needFullRender || needPageRefresh) persist();
    if (needFullRender) renderApp();
    else if (needPageRefresh) refreshPageHighlightsInPlace();
  }

  function executeMenuHighlightSentence(color) {
    if (!hlMenuCtx) return;
    const safeColor = normalizeHighlightColor(color) || state.highlightColor || "yellow";
    state.highlightColor = safeColor;
    const ctx = hlMenuCtx;
    closeHighlightContextMenu();
    let needFullRender = false;
    let needPageRefresh = false;

    if (state.view === "practice" && (ctx.passageTargets.length > 0 || ctx.clickedPassageMark || ctx.clickedPassageSentId)) {
      const pState = ensurePassageState(getCurrentPassage().id);
      if (!pState.highlightedSentences) pState.highlightedSentences = {};
      const sentIds = ctx.passageTargets.length > 0
        ? ctx.passageTargets.map(t => t.sentId)
        : [ctx.clickedPassageMark ? ctx.clickedPassageMark.sentId : ctx.clickedPassageSentId];
      sentIds.forEach(sid => {
        pState.highlightedSentences[sid] = safeColor;
        if (pState.textHighlights && pState.textHighlights[sid]) delete pState.textHighlights[sid];
      });
      needFullRender = true;
    } else if (ctx.pageTarget && ctx.pageTarget.sentEnd > ctx.pageTarget.sentStart) {
      const entry = createPageHighlightEntry(ctx.pageTarget.fullText, ctx.pageTarget.sentStart, ctx.pageTarget.sentEnd, safeColor, true);
      if (entry) {
        const list = trimOverlappingPageHighlights(
          getPageHighlightsForCurrentScope(),
          ctx.pageTarget.fullText,
          ctx.pageTarget.sentStart,
          ctx.pageTarget.sentEnd
        );
        list.push(entry);
        setPageHighlightsForCurrentScope(list);
        needPageRefresh = true;
      }
    }

    clearBrowserSelection();
    if (needFullRender || needPageRefresh) persist();
    if (needFullRender) renderApp();
    else if (needPageRefresh) refreshPageHighlightsInPlace();
  }

  function executeMenuRemoveHighlight() {
    if (!hlMenuCtx) return;
    const ctx = hlMenuCtx;
    closeHighlightContextMenu();
    let needFullRender = false;
    let needPageRefresh = false;

    if (ctx.hasSelection && ctx.passageTargets.length > 0 && state.view === "practice") {
      const pState = ensurePassageState(getCurrentPassage().id);
      ctx.passageTargets.forEach(t => {
        removeTextHighlightRange(pState, t.sentId, t.start, t.end);
        if (pState.highlightedSentences && pState.highlightedSentences[t.sentId]) {
          delete pState.highlightedSentences[t.sentId];
        }
      });
      needFullRender = true;
    } else if (ctx.clickedPassageMark && state.view === "practice") {
      const pState = ensurePassageState(getCurrentPassage().id);
      removeTextHighlightRange(pState, ctx.clickedPassageMark.sentId, ctx.clickedPassageMark.start, ctx.clickedPassageMark.end);
      needFullRender = true;
    } else if (ctx.clickedPassageSentId && state.view === "practice") {
      const pState = ensurePassageState(getCurrentPassage().id);
      if (pState.highlightedSentences) delete pState.highlightedSentences[ctx.clickedPassageSentId];
      if (pState.textHighlights) delete pState.textHighlights[ctx.clickedPassageSentId];
      needFullRender = true;
    } else if (ctx.hasSelection && ctx.pageTarget) {
      const curList = getPageHighlightsForCurrentScope();
      let nextList = trimOverlappingPageHighlights(curList, ctx.pageTarget.fullText, ctx.pageTarget.start, ctx.pageTarget.end);
      if (nextList.length === curList.length && ctx.clickedPageHlId) {
        nextList = curList.filter(h => h.id !== ctx.clickedPageHlId);
      }
      setPageHighlightsForCurrentScope(nextList);
      needPageRefresh = true;
    } else if (ctx.clickedPageHlId) {
      setPageHighlightsForCurrentScope(getPageHighlightsForCurrentScope().filter(h => h.id !== ctx.clickedPageHlId));
      needPageRefresh = true;
    }

    clearBrowserSelection();
    if (needFullRender || needPageRefresh) persist();
    if (needFullRender) renderApp();
    else if (needPageRefresh) refreshPageHighlightsInPlace();
  }

  function executeMenuClearAllHighlights() {
    closeHighlightContextMenu();
    let needFullRender = false;
    const hadPage = getPageHighlightsForCurrentScope().length > 0;
    setPageHighlightsForCurrentScope([]);
    if (state.view === "practice") {
      const p = getCurrentPassage();
      const pState = p ? ensurePassageState(p.id) : null;
      if (pState && hasAnyPassageHighlights(pState)) {
        pState.highlightedSentences = {};
        pState.textHighlights = {};
        needFullRender = true;
      }
    }
    clearBrowserSelection();
    persist();
    if (needFullRender) renderApp();
    else if (hadPage) refreshPageHighlightsInPlace();
  }

  function openHighlightContextMenu(clientX, clientY, ctx) {
    closeHighlightContextMenu();
    hlMenuCtx = ctx;
    const activeSwatch = HIGHLIGHT_COLORS.find(c => c.key === state.highlightColor) || HIGHLIGHT_COLORS[0];
    const menu = document.createElement("div");
    menu.id = "hl-context-menu";
    menu.className = "hl-context-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML = `
      <div class="hl-cm-section">
        <div class="hl-cm-label">
          <span>🖍️ ${ctx.hasSelection ? "Highlight vùng chọn" : "Đổi màu highlight"}</span>
        </div>
        <div class="hl-cm-swatches">
          ${HIGHLIGHT_COLORS.map(c => `
            <button type="button" class="hl-cm-swatch ${state.highlightColor === c.key ? "is-active" : ""}" data-cm-hl-color="${c.key}" title="${escapeHtml(c.label)}" style="background:${c.bg};"></button>
          `).join("")}
        </div>
      </div>
      ${ctx.canHighlightSentence ? `
        <div class="hl-cm-divider"></div>
        <div class="hl-cm-section hl-cm-sentence-section">
          <button type="button" class="hl-cm-item hl-cm-sentence-btn" data-cm-hl-sentence="${activeSwatch.key}">
            <span class="hl-cm-item-left"><span>Highlight cả câu</span></span>
            <span class="hl-cm-active-pill" style="background:${activeSwatch.bg};"></span>
          </button>
          <div class="hl-cm-sentence-swatches">
            ${HIGHLIGHT_COLORS.map(c => `
              <button type="button" class="hl-cm-mini-swatch ${state.highlightColor === c.key ? "is-active" : ""}" data-cm-hl-sentence="${c.key}" style="background:${c.bg};"></button>
            `).join("")}
          </div>
        </div>
      ` : ""}
      <div class="hl-cm-divider"></div>
      <div class="hl-cm-actions">
        ${ctx.hasSelection ? `<button type="button" class="hl-cm-item" data-cm-action="copy"><span class="hl-cm-item-left"><span>📋 Sao chép</span></span></button>` : ""}
        ${ctx.canRemove ? `<button type="button" class="hl-cm-item hl-cm-danger" data-cm-action="remove"><span class="hl-cm-item-left"><span>✕ Bỏ highlight</span></span></button>` : ""}
        ${ctx.canClearAll ? `<button type="button" class="hl-cm-item hl-cm-danger" data-cm-action="clear-all"><span class="hl-cm-item-left"><span>🗑️ Xoá tất cả highlight</span></span></button>` : ""}
      </div>
    `;
    menu.addEventListener("mousedown", ev => { ev.preventDefault(); ev.stopPropagation(); });
    menu.addEventListener("contextmenu", ev => ev.preventDefault());
    menu.addEventListener("click", ev => {
      const swatchBtn = ev.target.closest ? ev.target.closest("[data-cm-hl-color]") : null;
      if (swatchBtn) { executeMenuHighlightSelection(swatchBtn.getAttribute("data-cm-hl-color")); return; }
      const sentBtn = ev.target.closest ? ev.target.closest("[data-cm-hl-sentence]") : null;
      if (sentBtn) { executeMenuHighlightSentence(sentBtn.getAttribute("data-cm-hl-sentence")); return; }
      const actBtn = ev.target.closest ? ev.target.closest("[data-cm-action]") : null;
      if (actBtn) {
        const action = actBtn.getAttribute("data-cm-action");
        if (action === "copy") { copyTextToClipboard(hlMenuCtx ? hlMenuCtx.selectedText : ""); closeHighlightContextMenu(); }
        else if (action === "remove") executeMenuRemoveHighlight();
        else if (action === "clear-all") executeMenuClearAllHighlights();
      }
    });
    menu.style.left = "-9999px";
    menu.style.top = "-9999px";
    document.body.appendChild(menu);
    hlMenuEl = menu;
    const rect = menu.getBoundingClientRect();
    const left = Math.max(10, Math.min(clientX + 4, window.innerWidth - rect.width - 10));
    const top = Math.max(10, Math.min(clientY + 6, window.innerHeight - rect.height - 10));
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
  }

  function handleGlobalHighlightContextMenu(e) {
    const root = document.getElementById("app");
    if (!root || !currentAccount || cloudState.needsProfileSetup) return;
    const target = e.target;
    if (!target || !root.contains(target)) return;
    if (target.closest && target.closest("input, textarea, select, [contenteditable='true']")) return;

    const sel = window.getSelection ? window.getSelection() : null;
    const rawSelected = sel && !sel.isCollapsed && sel.rangeCount > 0 ? sel.toString() : "";
    const hasSelection = Boolean(rawSelected && rawSelected.trim().length > 0);
    const clickedPageMark = target.closest ? target.closest("mark[data-page-hl-id]") : null;
    const clickedPassageMark = target.closest ? target.closest("mark[data-hl-sent]") : null;
    const clickedPassageSent = target.closest ? target.closest("[data-sentence-id]") : null;
    const clickedPassageSentHl = clickedPassageSent && clickedPassageSent.classList.contains("user-hl") ? clickedPassageSent : null;
    const hasClickedHighlight = Boolean(clickedPageMark || clickedPassageMark || clickedPassageSentHl);

    if (!hasSelection && !hasClickedHighlight) return;

    let passageTargets = [];
    let pageTarget = null;
    let clickedPassageMarkObj = null;
    let clickedPassageSentId = "";
    let clickedPageHlId = clickedPageMark ? (clickedPageMark.getAttribute("data-page-hl-id") || "") : "";
    let canRemove = hasClickedHighlight;

    if (hasSelection) {
      const range = sel.getRangeAt(0).cloneRange();
      if (state.view === "practice") {
        passageTargets = capturePassageTargetsFromRange(range);
        if (passageTargets.length > 0) {
          const pState = ensurePassageState(getCurrentPassage().id);
          passageTargets.forEach(t => {
            if (pState.highlightedSentences && pState.highlightedSentences[t.sentId]) canRemove = true;
            const r = pState.textHighlights && pState.textHighlights[t.sentId];
            if (Array.isArray(r) && r.some(x => x.end > t.start && x.start < t.end)) canRemove = true;
          });
        }
      }
      if (passageTargets.length === 0) {
        pageTarget = capturePageTargetFromRange(root, range);
        if (pageTarget) {
          const curPageHls = getPageHighlightsForCurrentScope();
          if (curPageHls.some(hl => {
            const m = resolvePageHighlightMatch(pageTarget.fullText, hl);
            return m && m.end > pageTarget.start && m.start < pageTarget.end;
          })) {
            canRemove = true;
          }
        }
      }
      if (passageTargets.length === 0 && !pageTarget) return;
    } else if (clickedPassageMark) {
      clickedPassageMarkObj = {
        sentId: clickedPassageMark.getAttribute("data-hl-sent"),
        start: parseInt(clickedPassageMark.getAttribute("data-hl-start"), 10),
        end: parseInt(clickedPassageMark.getAttribute("data-hl-end"), 10)
      };
    } else if (clickedPassageSentHl) {
      clickedPassageSentId = clickedPassageSentHl.getAttribute("data-sentence-id") || "";
    }

    e.preventDefault();
    openHighlightContextMenu(e.clientX, e.clientY, {
      hasSelection,
      selectedText: rawSelected,
      passageTargets,
      pageTarget,
      clickedPassageMark: clickedPassageMarkObj,
      clickedPassageSentId,
      clickedPageHlId,
      canRemove,
      canClearAll: hasAnyCurrentViewHighlights(),
      canHighlightSentence: Boolean(passageTargets.length > 0 || clickedPassageMarkObj || clickedPassageSentId || pageTarget)
    });
  }

  function decorateSentenceText(rawText, passage, sentId, pState) {
    const text = String(rawText || "");
    const len = text.length;
    if (len === 0) return "";

    const hlArr = new Array(len).fill("");
    const scanArr = new Array(len).fill("");

    const ranges = pState && pState.textHighlights && Array.isArray(pState.textHighlights[sentId])
      ? pState.textHighlights[sentId]
      : [];
    ranges.forEach(r => {
      const c = normalizeHighlightColor(r.color);
      if (!c) return;
      const s = Math.max(0, Math.min(len, r.start));
      const e = Math.max(0, Math.min(len, r.end));
      for (let i = s; i < e; i++) hlArr[i] = c;
    });

    if (state.scanHelperActive && passage && Array.isArray(passage.scanTerms)) {
      const sorted = [...passage.scanTerms].sort((a, b) => b.length - a.length);
      sorted.forEach(term => {
        const safeTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const isNum = /^\d/.test(term);
        const cls = isNum ? "scan-mark-num" : "scan-mark-name";
        try {
          const re = new RegExp(`\\b(${safeTerm})\\b`, "g");
          let m;
          while ((m = re.exec(text)) !== null) {
            const s = m.index;
            const e = s + m[0].length;
            let occ = false;
            for (let i = s; i < e; i++) { if (scanArr[i]) { occ = true; break; } }
            if (!occ) { for (let i = s; i < e; i++) scanArr[i] = cls; }
          }
        } catch (err) {}
      });
    }

    let html = "";
    let i = 0;
    while (i < len) {
      const hl = hlArr[i];
      const sc = scanArr[i];
      let j = i + 1;
      while (j < len && hlArr[j] === hl && scanArr[j] === sc) j++;
      let chunk = escapeHtml(text.slice(i, j));
      // Style [1] [2] [3] [4] insertion slots distinctly
      chunk = chunk.replace(/\[([1-4])\]/g, '<span class="insertion-slot-badge">[$1]</span>');
      if (sc) chunk = `<span class="${sc}">${chunk}</span>`;
      if (hl) {
        chunk = `<mark class="user-hl-mark hl-${hl}" data-hl-sent="${escapeHtml(sentId)}" data-hl-start="${i}" data-hl-end="${j}" data-hl-color="${hl}">${chunk}</mark>`;
      }
      html += chunk;
      i = j;
    }
    return html;
  }

  // --------------------------------------------------------------------------
  // RENDER: AUTH GATE & MANDATORY PROFILE SETUP (FROM VSTEP WRITING)
  // --------------------------------------------------------------------------
  function renderAuthScreen() {
    const isReg = state.authMode === "register";
    const classList = (CLOUD && CLOUD.CLASS_LIST) || ["ONB204", "CB221", "CB212", "ONB102", "ONB104", "B210", "C1"];
    return `
      <div class="auth-wrapper">
        <div class="auth-card-box">
          <div style="margin-bottom:10px;">
            <span class="auth-badge-tag">VSTEP READING &amp; LISTENING - TÀI KHOẢN HỌC VIÊN</span>
          </div>

          <h1 style="font-size:22px;font-weight:900;color:#18181B;margin-bottom:6px;">
            ${isReg ? "Tạo tài khoản học viên" : "Đăng nhập VSTEP Reading &amp; Listening"}
          </h1>
          <p style="font-size:13.3px;color:#52525B;line-height:1.5;margin-bottom:16px;">
            ${isReg
              ? "Tài khoản này dùng chung với hệ thống <strong>VSTEP Writing &amp; Speaking</strong> để đồng bộ lớp học và lịch sử luyện tập."
              : "Đăng nhập bằng tài khoản Google hoặc Email đã đăng ký ở <strong>VSTEP Writing</strong> để luyện kỹ năng Reading &amp; Listening và lưu điểm trực tiếp."}
          </p>

          <button type="button" class="google-auth-btn" id="btn-google-login" ${state.authLoading ? "disabled" : ""}>
            ${CLOUD ? CLOUD.renderGoogleIconSvg(19) : ""}
            <span>${state.authLoading ? "Đang kết nối tới Google..." : "Tiếp tục với Google"}</span>
          </button>

          <div class="auth-or-divider"><span>Hoặc dùng tài khoản Email</span></div>

          <div class="auth-tabs-row">
            <button type="button" class="auth-tab ${!isReg ? "active" : ""}" id="btn-tab-login">Đăng nhập</button>
            <button type="button" class="auth-tab ${isReg ? "active" : ""}" id="btn-tab-register">Tạo tài khoản mới</button>
          </div>

          ${state.authError ? `<div class="auth-msg-err">⚠️ ${escapeHtml(state.authError)}</div>` : ""}
          ${state.authInfo ? `<div class="auth-msg-ok">✓ ${escapeHtml(state.authInfo)}</div>` : ""}

          <form id="auth-form" onsubmit="return false;">
            ${isReg ? `
              <div class="form-field">
                <label class="form-label" for="inp-auth-name">Họ và tên đầy đủ *</label>
                <input type="text" id="inp-auth-name" class="form-input" placeholder="Ví dụ: Nguyễn Văn An" required />
              </div>

              <div class="form-field">
                <label class="form-label">Chọn lớp học của bạn *</label>
                <div class="class-select-grid">
                  ${classList.map(cls => `
                    <button
                      type="button"
                      class="class-option-btn ${cloudState.regSelectedClass === cls ? "active" : ""}"
                      data-reg-class="${cls}"
                    >Lớp ${cls}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <div class="form-field">
              <label class="form-label" for="inp-auth-email">Email</label>
              <input type="email" id="inp-auth-email" class="form-input" placeholder="Nhập email của bạn..." required />
            </div>

            <div class="form-field">
              <label class="form-label" for="inp-auth-pass">Mật khẩu</label>
              <input type="password" id="inp-auth-pass" class="form-input" placeholder="Nhập mật khẩu..." required />
            </div>

            <button type="submit" class="form-submit-btn" ${state.authLoading ? "disabled" : ""}>
              ${isReg ? "Tạo tài khoản &amp; Vào học →" : "Đăng nhập →"}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  function renderProfileSetupScreen() {
    const classList = (CLOUD && CLOUD.CLASS_LIST) || ["ONB204", "CB221", "CB212", "ONB102", "ONB104", "B210", "C1"];
    return `
      <div class="auth-wrapper">
        <div class="auth-card-box">
          <div style="margin-bottom:10px;">
            <span class="auth-badge-tag">THÔNG TIN HỌC VIÊN - BẮT BUỘC</span>
          </div>
          <h1 style="font-size:21px;font-weight:900;color:#18181B;margin-bottom:6px;">
            Hoàn tất thông tin học viên
          </h1>
          <p style="font-size:13.4px;color:#52525B;line-height:1.5;margin-bottom:16px;">
            Vui lòng nhập đầy đủ <strong>Họ và tên</strong> và chọn đúng <strong>Lớp</strong> của bạn để Giáo viên theo dõi tiến độ luyện đề VSTEP Reading chính xác.
          </p>

          ${cloudState.isTeacher ? `
            <div style="margin-bottom:14px;">
              <a href="./teacher.html" class="top-pill-btn teacher-nav-pill" style="width:100%;justify-content:center;height:38px;">
                👨‍🏫 Vào thẳng Trang Giáo viên →
              </a>
            </div>
          ` : ""}

          ${cloudState.profileFormError ? `<div class="auth-msg-err">⚠️ ${escapeHtml(cloudState.profileFormError)}</div>` : ""}

          <form id="profile-setup-form" onsubmit="return false;">
            <div class="form-field">
              <label class="form-label" for="inp-setup-fullname">Họ và tên đầy đủ *</label>
              <input
                type="text"
                id="inp-setup-fullname"
                class="form-input"
                placeholder="Ví dụ: Nguyễn Văn An"
                value="${escapeHtml(cloudState.profileFormName)}"
                required
              />
            </div>

            <div class="form-field" style="margin-bottom:16px;">
              <label class="form-label">Chọn lớp của bạn *</label>
              <div class="class-select-grid">
                ${classList.map(cls => `
                  <button
                    type="button"
                    class="class-option-btn ${cloudState.profileFormClass === cls ? "active" : ""}"
                    data-setup-class="${cls}"
                  >Lớp ${cls}</button>
                `).join("")}
              </div>
            </div>

            <button type="submit" class="form-submit-btn" ${cloudState.profileSaving ? "disabled" : ""}>
              ${cloudState.profileSaving ? "Đang lưu thông tin..." : "Lưu thông tin &amp; Vào luyện đề →"}
            </button>

            <button
              type="button"
              id="btn-logout-account"
              style="width:100%;height:36px;margin-top:8px;border:none;background:transparent;color:#71717A;font-weight:600;font-size:12.5px;cursor:pointer;"
            >
              Đăng xuất tài khoản khác
            </button>
          </form>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // RENDER: SIDEBAR & TOPBAR (FOCUSED SKILL NEO-BRUTALIST STUDIO)
  // --------------------------------------------------------------------------
  function renderSidebarHtml() {
    const isSkillsHub = state.view === "skills-hub";
    const isListening =
      state.view === "listening-home" ||
      state.view === "listening-qtypes" ||
      state.view === "listening-submissions";

    const capIconSvg = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    `;

    const compassIconSvg = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
      </svg>
    `;

    const historyIconSvg = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
        <path d="M3 3v5h5"/>
        <path d="M12 7v5l4 2"/>
      </svg>
    `;

    const bookIconSvg = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    `;

    const doneCheckSvg = `
      <span class="vs-sb-done-check" title="Đã hoàn thành">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </span>
    `;

    if (isSkillsHub) {
      const lsQtStats = getListeningQTypesUnlockStats();
      const lsPartStats = getListeningPartsUnlockStats();
      const lsDoneUnits = lsQtStats.doneCount + lsPartStats.doneCount;
      const lsTotalUnits = LISTENING_QTYPES.length + LISTENING_PARTS.length;

      const donePassages = getCompletedPassagesCount();
      const rdQtStats = getReadingQTypesUnlockStats();
      const rdTestStats = getReadingTestsUnlockStats();
      const rdDoneUnits = rdQtStats.doneCount + rdTestStats.doneCount;
      const rdTotalUnits = QUESTION_TYPES.length + TESTS.length;

      const totalDone = lsDoneUnits + rdDoneUnits;
      const totalAll = lsTotalUnits + rdTotalUnits;
      const totalPct = totalAll ? Math.min(100, Math.round((totalDone / totalAll) * 100)) : 0;

      const lsSubmittedCount = [...LISTENING_QTYPES, ...LISTENING_PARTS].filter(u => {
        const p = getListeningPartProgress(u);
        return isListeningUnitCompleted(u) || p.checkedExCount > 0;
      }).length;
      const totalSubmitted = rdQtStats.doneCount + donePassages + lsSubmittedCount;

      return `
        <div class="ej-sidebar-backdrop" id="ej-sidebar-backdrop"></div>

        <aside class="ej-sidebar" id="ej-sidebar" aria-label="Điều hướng VSTEP Studio">
          <div class="ej-sidebar-header">
            <button type="button" class="ej-sb-logo-btn" data-sb-nav="skills-hub" title="Tổng quan VSTEP">
              <span class="ej-sb-logo-badge">${capIconSvg}</span>
              <div class="ej-sb-logo-text">
                <span class="ej-sb-logo-main">VSTEP Studio</span>
                <span class="ej-sb-logo-sub">VSTEP with Mr. Tung</span>
              </div>
            </button>
          </div>

          <nav class="ej-sidebar-nav">
            <div class="ej-sb-group">
              <button type="button" class="ej-sb-item active" data-sb-nav="skills-hub" title="Tổng quan &amp; Chọn kỹ năng">
                <span class="ej-sb-ico">${compassIconSvg}</span>
                <span class="ej-sb-label">Tổng quan</span>
              </button>

              <button type="button" class="ej-sb-item" data-sb-nav="my-submissions" title="Lịch sử bài đã nộp">
                <span class="ej-sb-ico">${historyIconSvg}</span>
                <span class="ej-sb-label">Lịch sử bài đã nộp</span>
                <span class="ej-sb-count">${totalSubmitted}</span>
              </button>

              <button type="button" class="ej-sb-item" data-sb-nav="keyword-hub" title="Bảng Từ đồng nghĩa &amp; Paraphrase Reading">
                <span class="ej-sb-ico">${bookIconSvg}</span>
                <span class="ej-sb-label">Từ vựng Reading</span>
                <span class="ej-sb-count">${PARAPHRASE_BANK.length || MASTER_KEYWORDS.length}</span>
              </button>
            </div>

            <div class="vs-sb-divider"></div>

            <div class="vs-sb-section">
              <div class="vs-sb-section-header is-static">
                <span>KỸ NĂNG LUYỆN THI</span>
              </div>

              <div class="vs-sb-hub-skills">
                <button type="button" class="vs-sb-hub-skill-btn" data-sb-nav="listening-home" title="Vào luyện kỹ năng Listening">
                  <span class="vs-sb-hub-skill-badge">L</span>
                  <span class="vs-sb-hub-skill-meta">
                    <span class="vs-sb-hub-skill-name">Listening (${lsDoneUnits}/${lsTotalUnits})</span>
                    <span class="vs-sb-hub-skill-sub">${LISTENING_QTYPES.length} Dạng · ${LISTENING_PARTS.length} Part</span>
                  </span>
                  <svg class="vs-sb-hub-skill-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>

                <button type="button" class="vs-sb-hub-skill-btn" data-sb-nav="home" title="Vào luyện kỹ năng Reading">
                  <span class="vs-sb-hub-skill-badge">R</span>
                  <span class="vs-sb-hub-skill-meta">
                    <span class="vs-sb-hub-skill-name">Reading (${rdDoneUnits}/${rdTotalUnits})</span>
                    <span class="vs-sb-hub-skill-sub">${QUESTION_TYPES.length} Dạng · ${TESTS.length} Đề thi</span>
                  </span>
                  <svg class="vs-sb-hub-skill-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>
          </nav>

          <div class="vs-sb-footer">
            <div class="vs-sb-progress-card">
              <div class="vs-sb-progress-top">
                <span>Tiến độ tổng</span>
                <strong>${totalDone}/${totalAll} bài</strong>
              </div>
              <div class="vs-sb-progress-track">
                <div class="vs-sb-progress-fill" style="width:${totalPct}%;"></div>
              </div>
            </div>
            <button type="button" class="vs-sb-collapse-footer-btn" id="ej-sidebar-collapse-btn" title="Thu gọn / mở rộng menu">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>
              <span class="ej-sb-label">Thu gọn menu</span>
            </button>
          </div>
        </aside>
      `;
    }

    if (isListening) {
      const strictOn = isStrictProgressionActive();
      const lsQtStats = getListeningQTypesUnlockStats();
      const lsPartStats = getListeningPartsUnlockStats();
      const lsPartsGroupLocked = strictOn && !lsQtStats.allDone;
      const lsDoneUnits = lsQtStats.doneCount + lsPartStats.doneCount;
      const lsTotalUnits = LISTENING_QTYPES.length + LISTENING_PARTS.length;
      const lsSubmittedCount = [...LISTENING_QTYPES, ...LISTENING_PARTS].filter(u => {
        const p = getListeningPartProgress(u);
        return isListeningUnitCompleted(u) || p.checkedExCount > 0;
      }).length;
      const lsPrimaryNav = lsPartsGroupLocked ? "listening-qtypes" : "listening-home";

      return `
        <div class="ej-sidebar-backdrop" id="ej-sidebar-backdrop"></div>

        <aside class="ej-sidebar" id="ej-sidebar" aria-label="Điều hướng VSTEP Listening">
          <div class="ej-sidebar-header">
            <button type="button" class="ej-sb-logo-btn" data-sb-nav="skills-hub" title="Về trang chọn kỹ năng">
              <span class="ej-sb-logo-badge">${capIconSvg}</span>
              <div class="ej-sb-logo-text">
                <span class="ej-sb-logo-main">VSTEP Listening</span>
                <span class="ej-sb-logo-sub">VSTEP with Mr. Tung</span>
              </div>
            </button>
          </div>

          <nav class="ej-sidebar-nav">
            <div class="ej-sb-group">
              <button type="button" class="ej-sb-item" data-sb-nav="skills-hub" title="Tổng quan &amp; Chọn kỹ năng">
                <span class="ej-sb-ico">${compassIconSvg}</span>
                <span class="ej-sb-label">Tổng quan</span>
              </button>

              <button type="button" class="ej-sb-item ${state.view === "listening-submissions" ? "active" : ""}" data-sb-nav="listening-submissions" title="Lịch sử bài Listening đã nộp">
                <span class="ej-sb-ico">${historyIconSvg}</span>
                <span class="ej-sb-label">Lịch sử bài đã nộp</span>
                <span class="ej-sb-count">${lsSubmittedCount}</span>
              </button>
            </div>

            <div class="vs-sb-divider"></div>

            <div class="vs-sb-skill-block ${state.sbLsSkillCollapsed ? "collapsed" : ""}">
              <div class="vs-sb-skill-head">
                <button type="button" class="vs-sb-skill-bar" data-sb-nav="${lsPrimaryNav}" title="Kỹ năng Listening (${lsDoneUnits}/${lsTotalUnits} bài)">
                  <span class="vs-sb-skill-badge">L</span>
                  <span class="vs-sb-skill-title">Listening (${lsDoneUnits}/${lsTotalUnits})</span>
                </button>
                <button type="button" class="vs-sb-skill-toggle" id="btn-sb-ls-skill-acc" aria-expanded="${state.sbLsSkillCollapsed ? "false" : "true"}" title="Thu gọn / mở rộng danh sách">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </div>

              <div class="vs-sb-skill-body">
                <div class="vs-sb-section">
                  <button type="button" class="vs-sb-section-header ${state.view === "listening-qtypes" && !state.currentListeningQtId ? "active" : ""}" data-sb-nav="listening-qtypes">
                    <span>PHẦN 1 · ${LISTENING_QTYPES.length} DẠNG CÂU HỎI</span>
                  </button>
                  <div class="vs-sb-lesson-list">
                    ${LISTENING_QTYPES.map(lq => {
                      const p = getListeningPartProgress(lq);
                      const isDone = isListeningUnitCompleted(lq);
                      const isAct = state.view === "listening-qtypes" && state.currentListeningQtId === lq.id;
                      const rightMeta = isDone
                        ? doneCheckSvg
                        : (p.checkedExCount > 0 ? `<span class="vs-sb-mini-prog">${p.checkedExCount}/${p.totalEx}</span>` : "");
                      return `
                        <button
                          type="button"
                          class="vs-sb-lesson-btn ${isDone ? "submitted" : ""} ${isAct ? "active" : ""}"
                          data-open-ls-qtype="${escapeHtml(lq.id)}"
                          title="${escapeHtml(lq.name)}"
                        >
                          <span class="vs-sb-num">${escapeHtml(lq.num)}</span>
                          <span class="vs-sb-topic-text">${escapeHtml(lq.shortName)}</span>
                          ${rightMeta}
                        </button>
                      `;
                    }).join("")}
                  </div>
                </div>

                <div class="vs-sb-section ${lsPartsGroupLocked ? "is-locked-group" : ""}">
                  <button type="button" class="vs-sb-section-header ${state.view === "listening-home" && !state.currentListeningPartId ? "active" : ""}" data-sb-nav="listening-home">
                    <span>PHẦN 2 · 3 PART LUYỆN NGHE${lsPartsGroupLocked ? " 🔒" : ""}</span>
                  </button>
                  <div class="vs-sb-lesson-list">
                    ${LISTENING_PARTS.map(lp => {
                      const p = getListeningPartProgress(lp);
                      const lockInfo = getListeningPartLockInfo(lp);
                      const isDone = isListeningUnitCompleted(lp);
                      const isAct = !lockInfo.locked && state.view === "listening-home" && state.currentListeningPartId === lp.id;
                      const rightMeta = lockInfo.locked
                        ? `<span class="vs-sb-mini-prog is-lock">🔒</span>`
                        : isDone
                          ? doneCheckSvg
                          : (p.checkedExCount > 0 ? `<span class="vs-sb-mini-prog">${p.checkedExCount}/${p.totalEx}</span>` : "");
                      return `
                        <button
                          type="button"
                          class="vs-sb-lesson-btn ${lockInfo.locked ? "is-locked" : ""} ${isDone ? "submitted" : ""} ${isAct ? "active" : ""}"
                          data-open-ls-part="${escapeHtml(lp.id)}"
                          title="${escapeHtml(lockInfo.locked ? lockInfo.reason : lp.name)}"
                        >
                          <span class="vs-sb-num">${escapeHtml(lp.num)}</span>
                          <span class="vs-sb-topic-text">${escapeHtml(lp.shortName)}</span>
                          ${rightMeta}
                        </button>
                      `;
                    }).join("")}
                  </div>
                </div>
              </div>
            </div>
          </nav>

          <div class="vs-sb-footer">
            <button type="button" class="vs-sb-collapse-footer-btn" id="ej-sidebar-collapse-btn" title="Thu gọn / mở rộng menu">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>
              <span class="ej-sb-label">Thu gọn menu</span>
            </button>
          </div>
        </aside>
      `;
    }

    const donePassages = getCompletedPassagesCount();
    const strictOn = isStrictProgressionActive();
    const qtStats = getReadingQTypesUnlockStats();
    const testStats = getReadingTestsUnlockStats();
    const testsGroupLocked = strictOn && !qtStats.allDone;
    const rdDoneUnits = qtStats.doneCount + testStats.doneCount;
    const rdTotalUnits = QUESTION_TYPES.length + TESTS.length;
    const rdSubmittedCount = qtStats.doneCount + donePassages;
    const rdPrimaryNav = testsGroupLocked ? "question-types" : "home";

    return `
      <div class="ej-sidebar-backdrop" id="ej-sidebar-backdrop"></div>

      <aside class="ej-sidebar" id="ej-sidebar" aria-label="Điều hướng VSTEP Reading">
        <div class="ej-sidebar-header">
          <button type="button" class="ej-sb-logo-btn" data-sb-nav="skills-hub" title="Về trang chọn kỹ năng">
            <span class="ej-sb-logo-badge">${capIconSvg}</span>
            <div class="ej-sb-logo-text">
              <span class="ej-sb-logo-main">VSTEP Reading</span>
              <span class="ej-sb-logo-sub">VSTEP with Mr. Tung</span>
            </div>
          </button>
        </div>

        <nav class="ej-sidebar-nav">
          <div class="ej-sb-group">
            <button type="button" class="ej-sb-item" data-sb-nav="skills-hub" title="Tổng quan &amp; Chọn kỹ năng">
              <span class="ej-sb-ico">${compassIconSvg}</span>
              <span class="ej-sb-label">Tổng quan</span>
            </button>

            <button type="button" class="ej-sb-item ${state.view === "my-submissions" ? "active" : ""}" data-sb-nav="my-submissions" title="Lịch sử bài Reading đã nộp">
              <span class="ej-sb-ico">${historyIconSvg}</span>
              <span class="ej-sb-label">Lịch sử bài đã nộp</span>
              <span class="ej-sb-count">${rdSubmittedCount}</span>
            </button>

            <button type="button" class="ej-sb-item ${state.view === "keyword-hub" ? "active" : ""}" data-sb-nav="keyword-hub" title="Bảng Từ đồng nghĩa &amp; Paraphrase Reading">
              <span class="ej-sb-ico">${bookIconSvg}</span>
              <span class="ej-sb-label">Từ vựng Reading</span>
              <span class="ej-sb-count">${PARAPHRASE_BANK.length || MASTER_KEYWORDS.length}</span>
            </button>
          </div>

          <div class="vs-sb-divider"></div>

          <div class="vs-sb-skill-block ${state.sbRdSkillCollapsed ? "collapsed" : ""}">
            <div class="vs-sb-skill-head">
              <button type="button" class="vs-sb-skill-bar" data-sb-nav="${rdPrimaryNav}" title="Kỹ năng Reading (${rdDoneUnits}/${rdTotalUnits} bài)">
                <span class="vs-sb-skill-badge">R</span>
                <span class="vs-sb-skill-title">Reading (${rdDoneUnits}/${rdTotalUnits})</span>
              </button>
              <button type="button" class="vs-sb-skill-toggle" id="btn-sb-rd-skill-acc" aria-expanded="${state.sbRdSkillCollapsed ? "false" : "true"}" title="Thu gọn / mở rộng danh sách">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>

            <div class="vs-sb-skill-body">
              <div class="vs-sb-section">
                <button type="button" class="vs-sb-section-header ${state.view === "question-types" && !state.currentQuestionTypeId ? "active" : ""}" data-sb-nav="question-types">
                  <span>PHẦN 1 · ${QUESTION_TYPES.length} DẠNG CÂU HỎI</span>
                </button>
                <div class="vs-sb-lesson-list">
                  ${QUESTION_TYPES.map(qt => {
                    const prog = getQuestionTypeProgress(qt);
                    const isAct = state.view === "question-types" && state.currentQuestionTypeId === qt.id;
                    const cleanLabel = String(qt.shortName || "").replace(/\s*\([^)]*\)/g, "").trim();
                    const rightMeta = prog.isDone
                      ? doneCheckSvg
                      : (prog.checked > 0 ? `<span class="vs-sb-mini-prog">${prog.checked}/${prog.total}</span>` : "");
                    return `
                      <button
                        type="button"
                        class="vs-sb-lesson-btn ${prog.isDone ? "submitted" : ""} ${isAct ? "active" : ""}"
                        data-open-qtype="${escapeHtml(qt.id)}"
                        title="${escapeHtml(cleanLabel)}"
                      >
                        <span class="vs-sb-num">${escapeHtml(qt.num)}</span>
                        <span class="vs-sb-topic-text">${escapeHtml(cleanLabel)}</span>
                        ${rightMeta}
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>

              <div class="vs-sb-section ${testsGroupLocked ? "is-locked-group" : ""}">
                <button type="button" class="vs-sb-section-header ${state.view === "home" ? "active" : ""}" data-sb-nav="home">
                  <span>PHẦN 2 · ${TESTS.length} ĐỀ THI CHUẨN${testsGroupLocked ? " 🔒" : ""}</span>
                </button>
                <div class="vs-sb-lesson-list">
                  ${TESTS.map(t => {
                    const prog = getTestProgressSummary(t);
                    const lockInfo = getReadingTestLockInfo(t);
                    const isDone = isReadingTestCompleted(t);
                    const isAct = !lockInfo.locked && state.view === "practice" && state.currentTestId === t.id;
                    const rightMeta = lockInfo.locked
                      ? `<span class="vs-sb-mini-prog is-lock">🔒</span>`
                      : isDone
                        ? doneCheckSvg
                        : (prog.submittedParts > 0 ? `<span class="vs-sb-mini-prog">${prog.submittedParts}/4</span>` : "");
                    return `
                      <button
                        type="button"
                        class="vs-sb-lesson-btn ${lockInfo.locked ? "is-locked" : ""} ${isDone ? "submitted" : ""} ${isAct ? "active" : ""}"
                        data-open-test="${escapeHtml(t.id)}"
                        data-open-part-num="1"
                        title="${escapeHtml(lockInfo.locked ? lockInfo.reason : t.title)}"
                      >
                        <span class="vs-sb-num">${escapeHtml(t.testNumber)}</span>
                        <span class="vs-sb-topic-text">Đề Reading ${escapeHtml(t.testNumber)}</span>
                        ${rightMeta}
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div class="vs-sb-footer">
          <button type="button" class="vs-sb-collapse-footer-btn" id="ej-sidebar-collapse-btn" title="Thu gọn / mở rộng menu">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>
            <span class="ej-sb-label">Thu gọn menu</span>
          </button>
        </div>
      </aside>
    `;
  }

  function renderQuickSearchDropdownHtml() {
    if (!state.searchOpen) return "";
    const normQ = normalizeSearchText(state.searchQuery).trim();
    const matches = ALL_PASSAGES.filter(p => {
      if (!normQ) return true;
      return normalizeSearchText(`De ${p.testNumber} Part ${p.part} ${p.title} ${p.titleVi} ${p.level}`).includes(normQ);
    }).slice(0, 10);

    return `
      <div class="ej-search-dropdown" id="ej-search-dropdown">
        ${matches.length === 0
          ? `<div class="ej-search-empty">Không tìm thấy bài đọc khớp với “${escapeHtml(state.searchQuery)}”.</div>`
          : matches.map(p => {
              const lockInfo = getReadingTestLockInfo(p.testId);
              return `
              <button type="button" class="ej-search-result-btn ${lockInfo.locked ? "is-locked" : ""}" data-open-test="${escapeHtml(p.testId)}" data-open-part-num="${p.part}" title="${escapeHtml(lockInfo.locked ? lockInfo.reason : p.title)}">
                <div>
                  <div class="ej-search-res-title">${lockInfo.locked ? "🔒 " : ""}${escapeHtml(p.title)}</div>
                  <div class="ej-search-res-sub">${escapeHtml(lockInfo.locked ? lockInfo.shortReason : (p.titleVi || p.badge))}</div>
                </div>
                <span class="ej-search-res-tag">${lockInfo.locked ? "🔒 " : ""}Đề ${escapeHtml(p.testNumber)} - P${p.part}</span>
              </button>
            `;
            }).join("")}
      </div>
    `;
  }

  function renderTopbarHtml() {
    const stu = getActiveStudent();
    const isPractice = state.view === "practice";
    const test = getCurrentTest();
    const unreadLocalNotifs = (stu.notifications || []).filter(n => !n.read).length;

    const displayName = currentAccount
      ? (CLOUD && CLOUD.isAdminEmail(currentAccount.email) ? "admin" : currentAccount.name)
      : stu.name;
    const displayInitials =
      currentAccount && CLOUD && CLOUD.isAdminEmail(currentAccount.email) ? "AD" : getInitials(displayName);

    let leftGroupHtml = "";
    if (isPractice && test) {
      leftGroupHtml = `
        <div class="ej-focus-nav-group">
          <button type="button" class="nb-back-btn" id="btn-back-dashboard">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Danh sách đề</span>
          </button>
          <h1 class="header-topic-name">${escapeHtml(test.title)}</h1>
        </div>
      `;
    } else {
      leftGroupHtml = `
        <button type="button" class="ej-mobile-menu-btn" id="ej-mobile-menu-btn" aria-label="Mở menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      `;
    }

    return `
      <header class="dt-topbar">
        <div class="dt-topbar-inner">
          <div class="dt-topbar-left-group">${leftGroupHtml}</div>

          <div class="dt-topbar-right-group">
            ${cloudState.isTeacher ? `
              <a href="./teacher.html" class="top-pill-btn teacher-nav-pill" title="Mở Trang Quản lý Giáo viên">
                <span>👨‍🏫</span><span class="teacher-pill-full">Trang Giáo viên</span><span class="teacher-pill-short">GV</span>
              </a>
            ` : ""}

            <div class="notif-menu-wrap" id="topbar-notif-wrap">
              <button type="button" class="notif-bell-btn ${unreadLocalNotifs > 0 ? "has-unread" : ""}" id="topbar-notif-btn" title="Thông báo kết quả học tập">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                ${unreadLocalNotifs > 0 ? `<span class="notif-unread-badge">${unreadLocalNotifs > 99 ? "99+" : unreadLocalNotifs}</span>` : ""}
              </button>

              ${state.notifOpen ? `
                <div class="notif-dropdown">
                  <div class="notif-dropdown-header">
                    <span>Thông báo luyện đề${unreadLocalNotifs > 0 ? ` (${unreadLocalNotifs} mới)` : ""}</span>
                    ${unreadLocalNotifs > 0 ? `<button type="button" class="notif-mark-all-btn" id="btn-mark-all-notifs-read">Đánh dấu đã đọc</button>` : ""}
                  </div>
                  <div class="notif-dropdown-list">
                    ${stu.notifications.length === 0
                      ? `<div class="notif-empty-state">Chưa có thông báo nào. Khi bạn nộp bài đọc, kết quả chấm điểm sẽ hiển thị tại đây.</div>`
                      : stu.notifications.map(n => `
                          <button
                            type="button"
                            class="notif-item-btn ${!n.read ? "unread" : ""}"
                            data-notif-id="${escapeHtml(n.id)}"
                            ${n.actionTestId ? `data-open-test="${escapeHtml(n.actionTestId)}" data-open-part-num="${n.actionPartNum || 1}"` : ""}
                            ${n.actionView ? `data-sb-nav="${escapeHtml(n.actionView)}"` : ""}
                          >
                            <div class="notif-item-top">
                              <span class="notif-item-tag ${!n.read ? "new-dot" : ""}">${!n.read ? "Mới" : "✓ Đã xem"}</span>
                              <span class="notif-item-time">${escapeHtml(n.time || "")}</span>
                            </div>
                            <div class="notif-item-title">${escapeHtml(n.title)}</div>
                            <div class="notif-item-sub">${escapeHtml(n.sub)}</div>
                          </button>
                        `).join("")}
                  </div>
                </div>
              ` : ""}
            </div>

            <div class="account-menu-wrap" id="topbar-account-menu-wrap">
              <button type="button" class="user-account-pill" id="btn-toggle-account-menu">
                <span class="user-initials">${escapeHtml(displayInitials)}</span>
                <span class="user-pill-label">${currentAccount && currentAccount.className ? `[${escapeHtml(currentAccount.className)}] ` : ""}${escapeHtml(displayName)}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
              </button>

              ${state.accountMenuOpen ? `
                <div class="account-dropdown">
                  <div class="account-dropdown-meta">
                    <div class="account-dropdown-role">${escapeHtml(displayName)}${currentAccount && currentAccount.className ? ` - Lớp ${escapeHtml(currentAccount.className)}` : ""}</div>
                    ${currentAccount && currentAccount.email ? `<div class="account-dropdown-email">${escapeHtml(currentAccount.email)}</div>` : ""}
                  </div>
                  <button type="button" class="account-menu-item" id="btn-open-vocab-bank">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                    <span>Kho từ vựng của tôi</span>
                    <span class="account-menu-count">${stu.savedVocab.length}</span>
                  </button>
                  ${!cloudState.isTeacher ? `
                    <button type="button" class="account-menu-item" id="btn-open-edit-profile">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <span>Đổi họ tên &amp; Lớp học</span>
                    </button>
                  ` : ""}
                  <button type="button" class="account-logout-item" id="btn-logout-account">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                    <span>Đăng xuất</span>
                  </button>
                </div>
              ` : ""}
            </div>
          </div>
        </div>
      </header>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 0: SKILLS HUB (2 MAIN SKILLS: LISTENING & READING)
  // --------------------------------------------------------------------------
  function renderSkillsHubView() {
    const donePassages = getCompletedPassagesCount();
    const totalPassages = ALL_PASSAGES.length || 32;
    const rdQtStats = getReadingQTypesUnlockStats();
    const lsQtStats = getListeningQTypesUnlockStats();
    const doneQtCount = rdQtStats.doneCount;
    const lsProg = getTotalListeningProgress();
    const strictOn = isStrictProgressionActive();
    const clsLabel = getActiveStudentClassLabel();
    const listeningTargetNav = strictOn && !lsQtStats.allDone ? "listening-qtypes" : "listening-home";
    const readingTargetNav = strictOn && !rdQtStats.allDone ? "question-types" : "home";

    return `
      <main class="home-container skills-hub-container">
        <div class="skills-hub-hero">
          <div class="home-eyebrow">VSTEP STUDIO · LUYỆN THI TƯƠNG TÁC (B1 – B2 – C1)</div>
          <h1 class="home-h1">CHỌN KỸ NĂNG LUYỆN TẬP</h1>
          <p class="home-desc">
            Chọn kỹ năng bên dưới để mở danh sách bài học, dạng câu hỏi, ví dụ mẫu và bài tập thực hành chuẩn VSTEP.
          </p>
          ${strictOn ? `
            <div class="lock-roadmap-pill">
              🔒 <strong>Lộ trình mở khoá ${escapeHtml(clsLabel)}:</strong> Hoàn thành hết bài tập các dạng câu hỏi trước để mở khoá phần luyện đề / luyện theo Part lần lượt theo thứ tự.
            </div>
          ` : ""}
        </div>

        <div class="skills-hub-grid">
          <!-- SKILL 1: LISTENING -->
          <article class="skill-entry-card is-listening" data-sb-nav="${listeningTargetNav}" role="button" tabindex="0">
            <div class="skill-card-top">
              <div class="skill-icon-box listening">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
                </svg>
              </div>
              <span class="skill-status-pill ready">
                ${lsProg.checkedEx > 0 ? `Đã làm ${lsProg.checkedEx}/${lsProg.totalEx} bài tập` : `Sẵn sàng · 3 Part`}
              </span>
            </div>

            <h2 class="skill-card-title">Kỹ năng Listening</h2>
            <p class="skill-card-sub">
              Luyện Nghe hiểu VSTEP trọn bộ 3 phần (Part 1 – Part 3 · 35 câu · 40 phút) với audio chuẩn và transcript dịch từng câu.
            </p>

            <ul class="skill-feature-list">
              <li><span class="skill-bullet">01</span><span><strong>${LISTENING_QTYPES.length} Dạng Câu Hỏi Listening</strong> — 15 Ví dụ + 15 Bài tập luyện phản xạ từng dạng</span></li>
              <li><span class="skill-bullet">02</span><span><strong>Part 1, Part 2, Part 3</strong> — 9 Ví dụ + 12 Bài tập chuẩn format đề thi VSTEP</span></li>
              <li><span class="skill-bullet">03</span><span><strong>46 tệp Audio thực tế</strong> kèm Transcript ẩn/hiện &amp; Dịch từng câu</span></li>
            </ul>

            <div class="skill-card-footer">
              <span class="skill-meta-note">5 Dạng · 3 Part · 46 audio thực tế</span>
              <span class="skill-cta-text">Vào học Listening →</span>
            </div>
          </article>

          <!-- SKILL 2: READING -->
          <article class="skill-entry-card is-reading" data-sb-nav="${readingTargetNav}" role="button" tabindex="0">
            <div class="skill-card-top">
              <div class="skill-icon-box reading">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
              </div>
              <span class="skill-status-pill ready">
                ${donePassages > 0 ? `Đã làm ${donePassages}/${totalPassages} bài đọc` : `Sẵn sàng · ${TESTS.length} Đề`}
              </span>
            </div>

            <h2 class="skill-card-title">Kỹ năng Reading</h2>
            <p class="skill-card-sub">
              Luyện Đọc hiểu VSTEP trọn bộ 4 phần (Part 1 – Part 4 · 40 câu · 60 phút · thang 0–10).
            </p>

            <ul class="skill-feature-list">
              <li><span class="skill-bullet">01</span><span><strong>${QUESTION_TYPES.length} Dạng Câu Hỏi</strong> — lý thuyết, 24 ví dụ và 32 bài tập${doneQtCount > 0 ? ` (xong ${doneQtCount}/${QUESTION_TYPES.length})` : ""}</span></li>
              <li><span class="skill-bullet">02</span><span><strong>${TESTS.length} Đề Thi Chuẩn</strong> — ${totalPassages} bài đọc tương tác chia đôi 50/50 &amp; bằng chứng</span></li>
              <li><span class="skill-bullet">03</span><span><strong>Bảng Từ đồng nghĩa &amp; Paraphrase</strong> — ${PARAPHRASE_BANK.length} cặp kèm Flashcard</span></li>
            </ul>

            <div class="skill-card-footer">
              <span class="skill-meta-note">${TESTS.length} Đề · ${QUESTION_TYPES.length} Dạng · ${PARAPHRASE_BANK.length} cặp từ</span>
              <span class="skill-cta-text">Vào học Reading →</span>
            </div>
          </article>
        </div>
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 0B: LISTENING LESSONS HUB & PART 1–3 DETAIL (WITH LOCAL AUDIO PLAYER)
  // --------------------------------------------------------------------------
  function renderListeningAudioPlayerHtml(item) {
    const aud = listeningAudioMap[item.id];
    const isPlaying = Boolean(aud && !aud.paused && !aud.ended);
    const curSec = aud ? (aud.currentTime || 0) : 0;
    const durSec = aud && isFinite(aud.duration) && aud.duration > 0 ? aud.duration : 0;
    const pct = durSec > 0 ? Math.min(100, Math.round((curSec / durSec) * 1000) / 10) : 0;
    const durText = durSec > 0 ? formatAudioTime(durSec) : (item.durationLabel || "0:00");

    return `
      <div class="ls-audio-bar" data-ls-player="${escapeHtml(item.id)}" data-ls-audio-url="${escapeHtml(item.audioUrl)}">
        <button
          type="button"
          class="ls-play-btn ${isPlaying ? "playing" : ""}"
          data-ls-play="${escapeHtml(item.id)}"
          data-ls-url="${escapeHtml(item.audioUrl)}"
          aria-label="${isPlaying ? "Tạm dừng" : "Phát audio"}"
        >
          ${isPlaying ? "⏸ Tạm dừng" : "▶ Nghe audio"}
        </button>

        <div class="ls-seek-wrap">
          <div
            class="ls-seek-track"
            data-ls-seek-track="${escapeHtml(item.id)}"
            role="slider"
            tabindex="0"
            aria-label="Thanh tua audio — bấm hoặc kéo để tua"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="${pct}"
            title="Bấm hoặc kéo trực tiếp trên thanh để tua audio"
          >
            <div class="ls-seek-rail">
              <div class="ls-seek-fill" data-ls-seek-fill="${escapeHtml(item.id)}" style="width:${pct}%"></div>
              <div class="ls-seek-thumb" data-ls-seek-thumb="${escapeHtml(item.id)}" style="left:${pct}%"></div>
            </div>
          </div>
          <span class="ls-time-label" data-ls-time="${escapeHtml(item.id)}">${formatAudioTime(curSec)} / ${escapeHtml(durText)}</span>
        </div>
      </div>
    `;
  }

  function splitTranscriptIntoBalancedParagraphs(lines) {
    if (!lines || lines.length <= 1) return lines && lines.length ? [lines] : [];
    const wordCounts = lines.map(l => String(l.en || "").trim().split(/\s+/).filter(Boolean).length);
    const totalWords = wordCounts.reduce((a, b) => a + b, 0);
    if (totalWords <= 130) return [lines];

    const numParas = totalWords >= 240 ? Math.min(3, lines.length) : Math.min(2, lines.length);
    if (numParas === 2) {
      let bestCut = 1;
      let bestDiff = Infinity;
      let leftSum = 0;
      for (let i = 1; i < lines.length; i++) {
        leftSum += wordCounts[i - 1];
        const rightSum = totalWords - leftSum;
        const diff = Math.abs(leftSum - rightSum);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestCut = i;
        }
      }
      return [lines.slice(0, bestCut), lines.slice(bestCut)];
    }

    // 3 balanced paragraphs
    let bestCuts = [1, 2];
    let bestSpread = Infinity;
    for (let i = 1; i < lines.length - 1; i++) {
      for (let j = i + 1; j < lines.length; j++) {
        const w1 = wordCounts.slice(0, i).reduce((a, b) => a + b, 0);
        const w2 = wordCounts.slice(i, j).reduce((a, b) => a + b, 0);
        const w3 = totalWords - w1 - w2;
        const spread = Math.max(w1, w2, w3) - Math.min(w1, w2, w3);
        if (spread < bestSpread) {
          bestSpread = spread;
          bestCuts = [i, j];
        }
      }
    }
    return [
      lines.slice(0, bestCuts[0]),
      lines.slice(bestCuts[0], bestCuts[1]),
      lines.slice(bestCuts[1])
    ];
  }

  function renderListeningTranscriptSentenceHtml(line, evMap, transMode) {
    const evQNums = evMap[line.id] || [];
    const isEv = evQNums.length > 0;
    const isViOpen = Boolean(state.lsRevealedSents[line.id]);
    return `${isEv ? `<span class="ls-ev-q-badge">${evQNums.map(n => `Câu ${n}`).join(", ")}</span>` : ""}<span class="passage-sentence qt-sentence ls-tr-sent ${isEv ? "is-evidence" : ""} ${transMode ? "translate-ready" : ""}" data-ls-sent-id="${escapeHtml(line.id)}">${escapeHtml(line.en)}</span>${isViOpen && line.vi ? ` <span class="ls-sent-vi-inline">${escapeHtml(line.vi)}</span>` : ""}`;
  }

  function renderListeningTranscriptHtml(item, isRevealed) {
    // Only reveal transcript after the student has selected answers and clicked Kiểm tra
    if (!isRevealed) return "";

    const isOpen = state.lsTranscriptOpen[item.id] !== false;
    const transMode = Boolean(state.lsTranslateMode[item.id]);
    const lines = item.transcript || [];
    const sIds = lines.map(s => s.id);
    const allViOpen = sIds.length > 0 && sIds.every(id => Boolean(state.lsRevealedSents[id]));

    // Map sentenceId -> question numbers where it serves as evidence
    const evMap = {};
    (item.questions || []).forEach(q => {
      (q.evidenceSentenceIds || []).forEach(sid => {
        if (!evMap[sid]) evMap[sid] = [];
        evMap[sid].push(q.num);
      });
    });

    const uniqueSpeakers = [...new Set(lines.map(l => String(l.speaker || "").trim()).filter(Boolean))];
    const isDialogue = uniqueSpeakers.length > 1;

    let bodyContentHtml = "";
    if (isOpen) {
      if (!isDialogue) {
        const paragraphs = splitTranscriptIntoBalancedParagraphs(lines);
        bodyContentHtml = `
          <div class="ls-transcript-box ls-transcript-mono" data-ls-transcript-item="${escapeHtml(item.id)}">
            ${paragraphs.map(paraLines => `
              <p class="ls-tr-mono-para">${paraLines.map(line => renderListeningTranscriptSentenceHtml(line, evMap, transMode)).join(" ")}</p>
            `).join("")}
          </div>
        `;
      } else {
        // Group consecutive lines from the same speaker and align every turn along a fixed speaker column
        const turns = [];
        lines.forEach(line => {
          const spk = String(line.speaker || "").trim();
          const last = turns[turns.length - 1];
          if (last && last.speaker === spk) {
            last.lines.push(line);
          } else {
            turns.push({ speaker: spk, lines: [line] });
          }
        });
        const maxSpkLen = Math.max(...uniqueSpeakers.map(s => s.length), 5);
        const spkColPx = Math.min(132, Math.max(76, maxSpkLen * 8 + 26));

        bodyContentHtml = `
          <div class="ls-transcript-box ls-transcript-dialogue" style="--ls-spk-col:${spkColPx}px" data-ls-transcript-item="${escapeHtml(item.id)}">
            ${turns.map(turn => {
              const paras = splitTranscriptIntoBalancedParagraphs(turn.lines);
              return `
                <div class="ls-tr-turn">
                  <div class="ls-speaker-col">
                    ${turn.speaker ? `<span class="ls-speaker-tag">${escapeHtml(turn.speaker)}</span>` : ""}
                  </div>
                  <div class="ls-tr-turn-body">
                    ${paras.map(paraLines => `
                      <p class="ls-tr-turn-para">${paraLines.map(line => renderListeningTranscriptSentenceHtml(line, evMap, transMode)).join(" ")}</p>
                    `).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }
    }

    return `
      <div class="ls-transcript-section">
        <div class="ls-transcript-bar">
          <button type="button" class="tool-toggle-btn ${isOpen ? "active" : ""}" data-ls-toggle-transcript="${escapeHtml(item.id)}">
            <span>📄</span><span>${isOpen ? "Ẩn Transcript" : "Hiện Transcript"}</span>
          </button>
          ${isOpen ? `
            <button type="button" class="tool-toggle-btn ${transMode ? "active" : ""}" data-ls-toggle-transmode="${escapeHtml(item.id)}">
              <span>🌐</span><span>${transMode ? "Đang bật Dịch câu" : "Dịch từng câu"}</span>
            </button>
            ${transMode ? `
              <button type="button" class="tool-toggle-btn ${allViOpen ? "active" : ""}" data-ls-toggle-transall="${escapeHtml(item.id)}">
                <span>${allViOpen ? "Ẩn dịch cả đoạn" : "Hiện dịch cả đoạn"}</span>
              </button>
            ` : ""}
          ` : ""}
        </div>
        ${bodyContentHtml}
      </div>
    `;
  }

  function splitPart3ScriptSentences(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const protectedText = raw.replace(/\b(Mr|Mrs|Ms|Dr|Prof|St|vs|etc|e\.g|i\.e|a\.m|p\.m|U\.K|U\.S)\./gi, m => m.replace(/\./g, "__DOT__"));
    const parts = protectedText
      .split(/(?<=[.!?…]['"”’]?)\s+(?=[A-ZÀ-Ỹ0-9"'“‘(\[])/)
      .map(s => s.replace(/__DOT__/g, ".").trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : [raw];
  }

  function getPart3TranscriptPairs(line) {
    const enSents = splitPart3ScriptSentences(line.en);
    const viSents = splitPart3ScriptSentences(line.vi);
    if (enSents.length > 1 && enSents.length === viSents.length) {
      return enSents.map((en, i) => ({ key: `${line.id}__${i}`, en, vi: viSents[i] }));
    }
    return [{ key: line.id, en: line.en, vi: line.vi }];
  }

  function highlightPart3Evidence(enText, evItems) {
    let out = escapeHtml(enText);
    if (!evItems || !evItems.length) return out;
    const sorted = [...evItems].sort((a, b) => b.quote.length - a.quote.length);
    for (const item of sorted) {
      const escapedQuote = escapeHtml(item.quote);
      const idx = out.indexOf(escapedQuote);
      if (idx < 0) continue;
      const before = out.slice(0, idx);
      if ((before.match(/<mark\b/g) || []).length > (before.match(/<\/mark>/g) || []).length) continue;
      const badge = `<span class="ls-ev-q-badge">Câu ${item.qNums.join(", ")}</span>`;
      out = before + `<mark class="ls-p3-ev">${badge}${escapedQuote}</mark>` + out.slice(idx + escapedQuote.length);
    }
    return out;
  }

  function renderPart3TranscriptPaneHtml(item, isRevealed) {
    const teacherUnlocked = cloudState.isTeacher && state.lsTranscriptOpen[item.id] === true;
    const canShow = isRevealed || teacherUnlocked;
    const lines = item.transcript || [];

    const evBySentId = {};
    (item.questions || []).forEach(q => {
      const quotes = q.evidenceQuotes || [];
      if (!quotes.length) return;
      (q.evidenceSentenceIds || []).forEach(sid => {
        if (!evBySentId[sid]) evBySentId[sid] = [];
        quotes.forEach(quote => {
          const existing = evBySentId[sid].find(x => x.quote === quote);
          if (existing) {
            if (!existing.qNums.includes(q.num)) existing.qNums.push(q.num);
          } else {
            evBySentId[sid].push({ quote, qNums: [q.num] });
          }
        });
      });
    });

    if (!canShow) {
      return `
        <div class="ls-p3-tr-panel is-locked">
          <div class="ls-p3-tr-head">
            <span class="ls-p3-tr-title">🔒 Transcript</span>
            <span class="ls-p3-tr-hint-pill">Mở sau khi bấm Kiểm tra</span>
          </div>
          <div class="ls-p3-tr-guard">
            <div class="ls-p3-guard-ico" aria-hidden="true">${cloudState.isTeacher ? "👨‍🏫" : "🔒"}</div>
            <h4>${cloudState.isTeacher ? "Transcript đang ẩn (Chế độ Giáo viên)" : "Transcript đang bị khóa"}</h4>
            <p>${cloudState.isTeacher
              ? "Học viên chỉ xem được transcript sau khi bấm <strong>Kiểm tra</strong>. Giáo viên có thể mở xem trước bất cứ lúc nào."
              : "Chọn đủ đáp án ở khung bên trái và bấm <strong>Kiểm tra</strong> để xem transcript kèm mốc thời gian, dẫn chứng đáp án và dịch từng câu."}</p>
            ${cloudState.isTeacher ? `
              <button type="button" class="ls-p3-flat-btn" style="height:34px;font-size:13px;" data-ls-p3-teacher-unlock="${escapeHtml(item.id)}">
                👁 Mở xem Transcript
              </button>
            ` : ""}
          </div>
        </div>
      `;
    }

    const uniqueSpeakers = new Set(lines.map(l => String(l.speaker || "").trim()).filter(Boolean));
    const showSpeaker = uniqueSpeakers.size > 1;

    const rowsHtml = lines.map((line, idx) => {
      const hasTime = typeof line.time === "number" && isFinite(line.time);
      const timeLabel = hasTime ? formatAudioTime(line.time) : `#${idx + 1}`;
      const evItems = evBySentId[line.id] || [];
      const pairs = getPart3TranscriptPairs(line);
      const spk = String(line.speaker || "").trim();
      const spkHtml = showSpeaker && spk ? `<strong class="ls-p3-speaker">${escapeHtml(spk)}:</strong> ` : "";
      const sentencesHtml = pairs.map(p => {
        const isTranslated = Boolean(state.lsRevealedSents[p.key]);
        return `<span class="ls-p3-sent ${isTranslated ? "is-translated" : ""}" data-ls-p3-sent-key="${escapeHtml(p.key)}" title="Bấm để hiện/ẩn nghĩa tiếng Việt"><span class="ls-p3-en">${highlightPart3Evidence(p.en, evItems)}</span>${p.vi ? `<span class="ls-p3-vi"> ${escapeHtml(p.vi)}</span>` : ""}</span>`;
      }).join(" ");

      return `
        <div class="ls-p3-script-row" data-ls-script-row-idx="${idx}" data-ls-turn-time="${hasTime ? line.time : ""}">
          <button
            type="button"
            class="ls-p3-time-btn"
            data-ls-seek-item="${escapeHtml(item.id)}"
            data-ls-seek-url="${escapeHtml(item.audioUrl)}"
            data-ls-seek-time="${hasTime ? line.time : ""}"
            data-ls-seek-row="${idx}"
            title="Bấm để tua file nghe tới đoạn này"
            ${hasTime ? "" : "disabled"}
          ><span class="ls-p3-play-tri" aria-hidden="true">▷</span><span>${escapeHtml(timeLabel)}</span></button>
          <div class="ls-p3-text-cell">${spkHtml}${sentencesHtml}</div>
        </div>
      `;
    }).join("");

    const isBodyOpen = state.lsTranscriptOpen[item.id] !== false;

    return `
      <div class="ls-p3-tr-panel ${isBodyOpen ? "" : "is-collapsed"}" data-ls-p3-tr-panel="${escapeHtml(item.id)}">
        <div class="ls-p3-tr-head is-stacked">
          <button
            type="button"
            class="ls-p3-tr-toggle-btn"
            data-ls-p3-toggle-body="${escapeHtml(item.id)}"
            aria-expanded="${isBodyOpen ? "true" : "false"}"
            title="${isBodyOpen ? "Bấm để ẩn transcript" : "Bấm để hiện transcript"}"
          ><span class="ls-p3-tr-title">Transcript</span></button>
          <p class="ls-p3-tr-tip">Bấm <strong>▷ mốc thời gian</strong> để tua file nghe tới đúng câu đó · Bấm trực tiếp vào câu để hiện nghĩa.</p>
        </div>
        <div class="ls-p3-script-box" data-ls-p3-script-box="${escapeHtml(item.id)}">
          ${rowsHtml}
        </div>
      </div>
    `;
  }

  function renderPart3StudioHtml(unit, mode) {
    const isQtMode = mode === "qtype";
    const unitList = isQtMode ? LISTENING_QTYPES : LISTENING_PARTS;
    const backNav = isQtMode ? "listening-qtypes" : "listening-home";
    const backLabel = isQtMode ? `Tất cả ${LISTENING_QTYPES.length} Dạng Câu Hỏi Listening` : "Tất cả 3 Part Listening";
    const shortBackLabel = isQtMode ? "← 5 dạng câu hỏi" : "← Danh sách Part";
    const heroPill = isQtMode ? `DẠNG ${escapeHtml(unit.num)} / 0${LISTENING_QTYPES.length}` : `PART ${escapeHtml(unit.num)} / 03`;
    const examples = unit.examples || [];
    const exercises = unit.exercises || [];
    const allItems = [
      ...examples.map((ex, i) => ({ item: ex, kind: "example", idx: i, shortLabel: `VD${i + 1}`, badgeText: `VÍ DỤ ${i + 1}/${examples.length}` })),
      ...exercises.map((ex, i) => ({ item: ex, kind: "exercise", idx: i, shortLabel: `BT${i + 1}`, badgeText: `BÀI TẬP ${i + 1}/${exercises.length}` }))
    ];
    if (allItems.length === 0) return "";

    let activePos = allItems.findIndex(x => x.item.id === state.lsStudioItemByPart[unit.id]);
    if (activePos < 0) activePos = 0;
    const activeEntry = allItems[activePos];
    state.lsStudioItemByPart[unit.id] = activeEntry.item.id;
    const ex = activeEntry.item;
    const isExample = activeEntry.kind === "example";
    const prevEntry = activePos > 0 ? allItems[activePos - 1] : null;
    const nextEntry = activePos < allItems.length - 1 ? allItems[activePos + 1] : null;

    // Clean theory-only subview toggled via topbar "Lý thuyết" button
    if (state.lsStudioTheoryByPart[unit.id]) {
      return `
        <main class="home-container">
          <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <button type="button" class="nb-back-btn" data-ls-p3-theory-toggle="0">← Quay lại ${escapeHtml(activeEntry.shortLabel)}</button>
            <button type="button" class="nb-back-btn" data-sb-nav="${backNav}">${backLabel}</button>
          </div>
          <section class="qt-hero-card">
            <div class="qt-hero-badges">
              <span class="qt-meta-pill yellow">${heroPill}</span>
              <span class="qt-meta-pill">${escapeHtml(unit.frequency || unit.examMeta || "")}</span>
            </div>
            <h1 class="home-h1" style="margin-bottom:8px;">${escapeHtml(unit.name)}</h1>
            <p class="home-desc" style="margin-bottom:0;">${escapeHtml(unit.meaning)}</p>
          </section>
          <section class="theory-card">
            <h2 class="theory-card-title">Đặc trưng nhận diện &amp; Câu hỏi mẫu</h2>
            <ul class="qt-bullet-list">${(unit.recognition || []).map(r => `<li>${renderQtRichText(r)}</li>`).join("")}</ul>
            <div class="qt-stems-box">
              <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:#52525B;">Câu hỏi mẫu thường gặp:</div>
              <div class="qt-stems-list">${(unit.sampleStems || []).map(st => `<div class="qt-stem-chip">${escapeHtml(st)}</div>`).join("")}</div>
            </div>
          </section>
          <section class="theory-card">
            <h2 class="theory-card-title">Quy trình 4 bước &amp; Bẫy cần tránh</h2>
            <div class="qt-steps-grid">
              ${(unit.steps || []).map((st, idx) => `
                <div class="qt-step-card">
                  <span class="qt-step-badge">BƯỚC ${idx + 1}</span>
                  <div style="font-size:14px;font-weight:800;color:#18181B;margin-bottom:5px;">${escapeHtml(st.title)}</div>
                  <p style="font-size:13.2px;line-height:1.6;color:#3F3F46;">${renderQtRichText(st.desc)}</p>
                </div>
              `).join("")}
            </div>
            ${unit.traps && unit.traps.length > 0 ? `
              <div class="qt-trap-box">
                <div class="qt-trap-title">⚠️ Bẫy thường gặp</div>
                <ul class="qt-bullet-list">${unit.traps.map(tr => `<li>${escapeHtml(tr)}</li>`).join("")}</ul>
              </div>
            ` : ""}
          </section>
          <div class="qt-bottom-nav-row" style="justify-content:flex-end;">
            <button type="button" class="submit-take-btn" data-ls-p3-theory-toggle="0">Bắt đầu nghe ${escapeHtml(activeEntry.shortLabel)} →</button>
          </div>
        </main>
      `;
    }

    const rec = ensureListeningPartState(unit.id);
    const qList = ex.questions || [];
    const trackList = Array.isArray(ex.tracks) && ex.tracks.length > 0 ? ex.tracks : null;
    const activeTrackIdx = trackList
      ? Math.max(0, Math.min(trackList.length - 1, state.lsPart1TrackBySet[ex.id] || 0))
      : 0;
    const activeTrack = trackList ? trackList[activeTrackIdx] : ex;
    const shownQList = trackList ? qList.filter(q => q.trackId === activeTrack.id) : qList;
    const transcriptTarget = trackList
      ? { id: activeTrack.id, audioUrl: activeTrack.audioUrl, transcript: activeTrack.transcript || [], questions: shownQList }
      : ex;

    const isChecked = isExample
      ? Boolean(state.lsExampleAnalysisOpen[ex.id])
      : Boolean(rec.submitted || rec.checkedEx[ex.id]);
    const answeredCount = isExample
      ? qList.filter(q => Boolean(state.lsExampleSelections[q.id])).length
      : qList.filter(q => Boolean(rec.answers[q.id])).length;
    const correctCount = isChecked
      ? qList.filter(q => {
          const picked = String((isExample ? state.lsExampleSelections[q.id] : rec.answers[q.id]) || "").toUpperCase();
          return picked === q.answer;
        }).length
      : 0;

    const aud = listeningAudioMap[activeTrack.id];
    const isPlaying = Boolean(aud && !aud.paused && !aud.ended);
    const curSec = aud ? (aud.currentTime || 0) : 0;
    const durSec = aud && isFinite(aud.duration) && aud.duration > 0 ? aud.duration : 0;
    const pct = durSec > 0 ? Math.min(100, Math.round((curSec / durSec) * 1000) / 10) : 0;
    const durText = durSec > 0 ? formatAudioTime(durSec) : (activeTrack.durationLabel || "0:00");

    const subBarHtml = trackList ? `
      <div class="ls-p1-subbar">
        <div class="ls-p1-q-pills">
          ${trackList.map((tr, i) => {
            const q = qList.find(x => x.trackId === tr.id);
            const picked = q ? String((isExample ? state.lsExampleSelections[q.id] : rec.answers[q.id]) || "").toUpperCase() : "";
            const cls = [
              "ls-p1-q-pill",
              i === activeTrackIdx ? "active" : "",
              isChecked && q ? (picked === q.answer ? "is-ok" : "is-bad") : (picked ? "is-answered" : "")
            ].filter(Boolean).join(" ");
            return `<button type="button" class="${cls}" data-ls-p1-track-set="${escapeHtml(ex.id)}" data-ls-p1-track-idx="${i}" title="${escapeHtml(tr.title || `Câu ${i + 1}`)}">${i + 1}</button>`;
          }).join("")}
        </div>
        <span class="ls-p1-sub-label">Câu ${activeTrackIdx + 1}/${trackList.length}${activeTrack.title ? ` · ${escapeHtml(activeTrack.title)}` : ""}</span>
      </div>
    ` : "";

    const isEntryDone = entry => entry.kind === "example"
      ? Boolean(state.lsExampleAnalysisOpen[entry.item.id])
      : Boolean(rec.submitted || rec.checkedEx[entry.item.id]);

    const buildTrackPill = entry => {
      const act = entry.item.id === ex.id;
      const done = isEntryDone(entry);
      return `<button type="button" class="ls-p3-pill ${act ? "active" : ""} ${done ? "is-done" : ""}" data-ls-p3-select-item="${escapeHtml(entry.item.id)}" title="${escapeHtml(entry.item.title)}">${escapeHtml(entry.shortLabel)}</button>`;
    };

    const actionHtml = isChecked
      ? `<span class="ls-p3-score ${correctCount === qList.length ? "is-ok" : ""}">${correctCount}/${qList.length} đúng</span>
         <button type="button" class="ls-p3-flat-btn" ${isExample ? `data-ls-retry-example="${escapeHtml(ex.id)}"` : `data-ls-retry-ex="${escapeHtml(ex.id)}"`}>↻ Làm lại</button>`
      : answeredCount >= qList.length
        ? `<button type="button" class="ls-p3-cta-btn" ${isExample ? `data-ls-check-example="${escapeHtml(ex.id)}"` : `data-ls-check-ex="${escapeHtml(ex.id)}"`}>✓ Kiểm tra</button>`
        : `<span class="ls-p3-progress-txt">${answeredCount}/${qList.length} câu</span>`;

    const questionsHtml = shownQList.map(q => {
      const picked = String((isExample ? state.lsExampleSelections[q.id] : rec.answers[q.id]) || "").toUpperCase();
      const isRight = isChecked && picked === q.answer;
      const qidAttr = isExample ? "data-ls-ex-qid" : "data-ls-pr-qid";
      const letAttr = isExample ? "data-ls-ex-letter" : "data-ls-pr-letter";

      return `
        <div class="ls-p3-q-item">
          <div class="ls-p3-q-stem"><span class="ls-p3-q-num">${q.num}.</span> ${escapeHtml(q.question)}</div>
          <div class="ls-p3-opts">
            ${(q.options || []).map(opt => {
              const isSel = picked === opt.letter;
              const isRightOpt = opt.letter === q.answer;
              let cls = "ls-p3-opt";
              if (isChecked) {
                cls += " is-disabled";
                if (isRightOpt) cls += " is-correct";
                else if (isSel) cls += " is-wrong";
              } else if (isSel) {
                cls += " selected";
              }
              return `
                <div role="button" tabindex="${isChecked ? "-1" : "0"}" class="${cls}" ${qidAttr}="${escapeHtml(q.id)}" ${letAttr}="${opt.letter}" aria-disabled="${isChecked ? "true" : "false"}">
                  <span class="ls-p3-opt-letter">${opt.letter}</span>
                  <span class="ls-p3-opt-text">${escapeHtml(opt.text)}</span>
                </div>
              `;
            }).join("")}
          </div>
          ${isChecked && q.explain ? `
            <div class="ls-p3-explain ${isRight ? "is-ok" : "is-bad"}">
              <strong>Đáp án ${escapeHtml(q.answer)}</strong>${isRight ? " · Chính xác" : ` · Bạn chọn ${escapeHtml(picked || "trống")}`} — ${escapeHtml(q.explain)}
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    const unitIdx = unitList.findIndex(x => x.id === unit.id);
    const nextUnit = unitIdx >= 0 && unitIdx < unitList.length - 1 ? unitList[unitIdx + 1] : null;
    const nextUnitLock = !isQtMode && nextUnit ? getListeningPartLockInfo(nextUnit) : { locked: false };
    const nextUnitAttr = isQtMode ? "data-open-ls-qtype" : "data-open-ls-part";
    const lsQtStats = isQtMode ? getListeningQTypesUnlockStats() : null;
    const rdQtStats = !isQtMode ? getReadingQTypesUnlockStats() : null;
    const rdTarget = !isQtMode && isStrictProgressionActive() && !rdQtStats.allDone ? "question-types" : "home";
    const endNavBtn = nextEntry
      ? `<button type="button" class="ls-p3-cta-btn" data-ls-p3-select-item="${escapeHtml(nextEntry.item.id)}">Bài tiếp: ${escapeHtml(nextEntry.shortLabel)} →</button>`
      : nextUnit
        ? `<button type="button" class="${nextUnitLock.locked ? "ls-p3-flat-btn" : "ls-p3-cta-btn"}" ${nextUnitAttr}="${escapeHtml(nextUnit.id)}" title="${escapeHtml(nextUnitLock.locked ? nextUnitLock.reason : "")}">${nextUnitLock.locked ? "🔒 " : ""}Sang ${escapeHtml(nextUnit.shortName)} →</button>`
        : isQtMode
          ? (isStrictProgressionActive() && !lsQtStats.allDone
              ? `<button type="button" class="ls-p3-flat-btn" data-sb-nav="listening-home">🔒 Hoàn thành đủ ${lsQtStats.totalCount} dạng (${lsQtStats.doneCount}/${lsQtStats.totalCount})</button>`
              : `<button type="button" class="ls-p3-cta-btn" data-sb-nav="listening-home">Sang luyện theo 3 Part →</button>`)
          : `<button type="button" class="ls-p3-cta-btn" data-sb-nav="${rdTarget}">Sang học Reading →</button>`;

    const leftNavBtn = trackList && activeTrackIdx > 0
      ? `<button type="button" class="ls-p3-flat-btn" data-ls-p1-track-set="${escapeHtml(ex.id)}" data-ls-p1-track-idx="${activeTrackIdx - 1}">← Câu ${activeTrackIdx}</button>`
      : prevEntry
        ? `<button type="button" class="ls-p3-flat-btn" data-ls-p3-select-item="${escapeHtml(prevEntry.item.id)}">← ${escapeHtml(prevEntry.shortLabel)}</button>`
        : `<button type="button" class="ls-p3-flat-btn" data-sb-nav="${backNav}">${shortBackLabel}</button>`;
    const rightNavBtn = trackList && activeTrackIdx < trackList.length - 1
      ? `<button type="button" class="ls-p3-cta-btn" data-ls-p1-track-set="${escapeHtml(ex.id)}" data-ls-p1-track-idx="${activeTrackIdx + 1}">Câu tiếp: ${activeTrackIdx + 2} →</button>`
      : endNavBtn;

    return `
      <div class="ls-p3-studio">
        <div class="ls-p3-trackbar">
          <div class="ls-p3-track-meta">
            <span class="ls-p3-badge">${escapeHtml(activeEntry.badgeText)}</span>
            <h1 class="ls-p3-title" title="${escapeHtml(ex.title)}">${escapeHtml(ex.title)}</h1>
          </div>
          <div class="ls-p3-track-nav">
            <button type="button" class="ls-p3-flat-btn ls-p3-theory-btn" data-ls-p3-theory-toggle="1">Lý thuyết</button>
            <span class="ls-p3-nav-sep" aria-hidden="true"></span>
            <div class="ls-p3-pill-group">
              ${allItems.filter(x => x.kind === "example").map(buildTrackPill).join("")}
              <span class="ls-p3-nav-sep" aria-hidden="true"></span>
              ${allItems.filter(x => x.kind === "exercise").map(buildTrackPill).join("")}
            </div>
          </div>
        </div>

        <div class="ls-p3-audiobar" data-ls-player="${escapeHtml(activeTrack.id)}" data-ls-audio-url="${escapeHtml(activeTrack.audioUrl)}">
          <button type="button" class="ls-p3-play-circle ${isPlaying ? "playing" : ""}" data-ls-play="${escapeHtml(activeTrack.id)}" data-ls-url="${escapeHtml(activeTrack.audioUrl)}" data-ls-compact-play="1" aria-label="${isPlaying ? "Tạm dừng" : "Phát audio"}">${isPlaying ? "⏸" : "▶"}</button>
          <span class="ls-p3-time" data-ls-time="${escapeHtml(activeTrack.id)}">${formatAudioTime(curSec)} / ${escapeHtml(durText)}</span>
          <div class="ls-seek-track ls-p3-seek" data-ls-seek-track="${escapeHtml(activeTrack.id)}" role="slider" tabindex="0" aria-label="Thanh tua audio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
            <div class="ls-seek-rail ls-p3-rail">
              <div class="ls-seek-fill ls-p3-fill" data-ls-seek-fill="${escapeHtml(activeTrack.id)}" style="width:${pct}%"></div>
              <div class="ls-seek-thumb ls-p3-thumb" data-ls-seek-thumb="${escapeHtml(activeTrack.id)}" style="left:${pct}%"></div>
            </div>
          </div>
          <span class="ls-p3-nav-sep" aria-hidden="true"></span>
          <div class="ls-p3-bar-actions">
            ${actionHtml}
          </div>
        </div>

        ${subBarHtml}

        <div class="ls-p3-studio-split">
          <section class="ls-p3-pane ls-p3-pane-q" aria-label="Câu hỏi ${escapeHtml(unit.shortName)}">
            <div class="ls-p3-pane-inner">
              ${questionsHtml}
              <div class="ls-p3-bottom-nav">
                ${leftNavBtn}
                ${rightNavBtn}
              </div>
            </div>
          </section>
          <section class="ls-p3-pane ls-p3-pane-tr" aria-label="Transcript có timestamps">
            <div class="ls-p3-pane-inner">
              ${renderPart3TranscriptPaneHtml(transcriptTarget, isChecked)}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderListeningUnitDetailHtml(unit, mode) {
    const isQtMode = mode === "qtype";
    if (isQtMode || unit.id === "part-1" || unit.id === "part-2" || unit.id === "part-3") {
      return renderPart3StudioHtml(unit, mode);
    }
    const list = isQtMode ? LISTENING_QTYPES : LISTENING_PARTS;
    const activeIdx = list.findIndex(x => x.id === unit.id);
    const prevUnit = activeIdx > 0 ? list[activeIdx - 1] : null;
    const nextUnit = activeIdx >= 0 && activeIdx < list.length - 1 ? list[activeIdx + 1] : null;
    const rec = ensureListeningPartState(unit.id);
    const prog = getListeningPartProgress(unit);
    const exTotal = (unit.examples || []).length;
    const prTotal = (unit.exercises || []).length;
    const openAttr = isQtMode ? "data-open-ls-qtype" : "data-open-ls-part";
    const backNav = isQtMode ? "listening-qtypes" : "listening-home";

    return `
      <main class="home-container">
        <div style="margin-bottom:14px;">
          <button type="button" class="nb-back-btn" data-sb-nav="${backNav}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>${isQtMode ? `Tất cả ${LISTENING_QTYPES.length} Dạng Câu Hỏi Listening` : `Tất cả 3 Part Listening`}</span>
          </button>
        </div>

        <section class="qt-hero-card">
          <div class="qt-hero-badges">
            <span class="qt-meta-pill yellow">${isQtMode ? `DẠNG ${escapeHtml(unit.num)} / 0${LISTENING_QTYPES.length}` : `PART ${escapeHtml(unit.num)} / 03`}</span>
            <span class="qt-meta-pill">${escapeHtml(unit.frequency || unit.examMeta || "")}</span>
          </div>
          <h1 class="home-h1" style="margin-bottom:8px;">${escapeHtml(unit.name)}</h1>
          <p class="home-desc" style="margin-bottom:0;">
            Nắm vững đặc điểm, dấu hiệu nhận diện, quy trình 4 bước xử lý bẫy cùng <strong>${exTotal} ví dụ minh họa có audio</strong> và <strong>${prTotal} bài tập thực hành chấm điểm ngay</strong>.
          </p>
        </section>

        <!-- SECTION 1: MEANING & FORMAT -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">1</span>
            ${isQtMode ? `Dạng câu hỏi này kiểm tra điều gì?` : `Đặc điểm &amp; Cấu trúc ${escapeHtml(unit.shortName)}`}
          </h2>
          <p style="font-size:14px;line-height:1.7;color:#27272A;">
            ${escapeHtml(unit.meaning)}
          </p>
        </section>

        <!-- SECTION 2: RECOGNITION & SAMPLE STEMS -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">2</span>
            Đặc trưng nhận diện &amp; Câu hỏi mẫu thường gặp
          </h2>
          <ul class="qt-bullet-list">
            ${(unit.recognition || []).map(r => `<li>${renderQtRichText(r)}</li>`).join("")}
          </ul>
          <div class="qt-stems-box">
            <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:#52525B;">
              Một số câu hỏi mẫu thường gặp:
            </div>
            <div class="qt-stems-list">
              ${(unit.sampleStems || []).map(st => `<div class="qt-stem-chip">${escapeHtml(st)}</div>`).join("")}
            </div>
          </div>
        </section>

        <!-- SECTION 3: 4-STEP STRATEGY & TRAPS -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">3</span>
            Quy trình nghe hiệu quả (4 bước) &amp; Bẫy cần tránh
          </h2>
          <div class="qt-steps-grid">
            ${(unit.steps || []).map((st, idx) => `
              <div class="qt-step-card">
                <span class="qt-step-badge">BƯỚC ${idx + 1}</span>
                <div style="font-size:14px;font-weight:800;color:#18181B;margin-bottom:5px;">${escapeHtml(st.title)}</div>
                <p style="font-size:13.2px;line-height:1.6;color:#3F3F46;">${renderQtRichText(st.desc)}</p>
              </div>
            `).join("")}
          </div>

          ${unit.traps && unit.traps.length > 0 ? `
            <div class="qt-trap-box">
              <div class="qt-trap-title">⚠️ Bẫy thường gặp &amp; Mẹo tránh mất điểm</div>
              <ul class="qt-bullet-list">
                ${unit.traps.map(tr => `<li>${escapeHtml(tr)}</li>`).join("")}
              </ul>
            </div>
          ` : ""}
        </section>

        <!-- SECTION 4: AUTHENTIC AUDIO EXAMPLES -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">4</span>
            ${exTotal} Ví dụ minh họa thực tế (Có Audio)
          </h2>
          <div class="qt-item-stack">
            ${(unit.examples || []).map((ex, idx) => {
              const exQList = ex.questions || [];
              const exAnswered = exQList.filter(q => Boolean(state.lsExampleSelections[q.id])).length;
              const allExAnswered = exQList.length > 0 && exAnswered >= exQList.length;
              const isExChecked = Boolean(state.lsExampleAnalysisOpen[ex.id]);
              const exCorrect = isExChecked
                ? exQList.filter(q => String(state.lsExampleSelections[q.id] || "").toUpperCase() === q.answer).length
                : 0;
              const exQuestionsHtml = `
                  <div class="ls-questions-stack">
                    ${exQList.map(q => {
                      const picked = String(state.lsExampleSelections[q.id] || "").toUpperCase();
                      return `
                        <div class="ls-q-block">
                          <div class="qt-question-stem">${exQList.length > 1 ? `Câu ${q.num}. ` : "Câu hỏi: "}${escapeHtml(q.question)}</div>
                          <div class="mcq-options-list">
                            ${(q.options || []).map(opt => {
                              const isSel = picked === opt.letter;
                              const isRightOpt = opt.letter === q.answer;
                              let cls = "mcq-option-btn";
                              if (isExChecked) {
                                cls += " is-disabled";
                                if (isRightOpt) cls += " is-correct-opt";
                                else if (isSel && !isRightOpt) cls += " is-wrong-opt";
                              } else if (isSel) {
                                cls += " selected";
                              }
                              return `
                                <div
                                  role="button"
                                  tabindex="${isExChecked ? "-1" : "0"}"
                                  class="${cls}"
                                  data-ls-ex-qid="${escapeHtml(q.id)}"
                                  data-ls-ex-letter="${opt.letter}"
                                  aria-disabled="${isExChecked ? "true" : "false"}"
                                >
                                  <span class="mcq-opt-letter">${opt.letter}</span>
                                  <span class="mcq-opt-text">${escapeHtml(opt.text)}</span>
                                </div>
                              `;
                            }).join("")}
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>

                  ${isExChecked ? `
                    <div class="qt-ex-footer" style="margin-top:12px;justify-content:flex-end;">
                      <button type="button" class="nb-back-btn" style="height:34px;font-size:12.5px;" data-ls-retry-example="${escapeHtml(ex.id)}">
                        ↻ Làm lại ví dụ này
                      </button>
                    </div>
                  ` : allExAnswered ? `
                    <div class="qt-ex-footer" style="margin-top:12px;justify-content:flex-end;">
                      <button
                        type="button"
                        class="submit-take-btn"
                        style="height:36px;font-size:13px;"
                        data-ls-check-example="${escapeHtml(ex.id)}"
                      >✓ Kiểm tra</button>
                    </div>
                  ` : (exQList.length > 1 ? `
                    <div class="qt-ex-footer" style="margin-top:12px;">
                      <span style="font-size:12.5px;color:#71717A;">Đã chọn ${exAnswered}/${exQList.length} câu</span>
                    </div>
                  ` : "")}
              `;

              return `
                <article class="qt-example-card" id="ls-card-${escapeHtml(ex.id)}">
                  <div class="qt-item-head">
                    <div class="qt-item-head-left">
                      <span class="qt-item-num-tag">VÍ DỤ ${idx + 1}/${exTotal}</span>
                      <span class="qt-source-meta"><strong>${escapeHtml(ex.title)}</strong></span>
                    </div>
                  </div>

                  ${renderListeningAudioPlayerHtml(ex)}
                  ${renderListeningTranscriptHtml(ex, isExChecked)}
                  ${exQuestionsHtml}
                </article>
              `;
            }).join("")}
          </div>
        </section>

        <!-- SECTION 5: INTERACTIVE AUDIO EXERCISES -->
        <section class="theory-card" style="background:#FFFDF9;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <h2 class="theory-card-title" style="margin-bottom:0;">
              <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">5</span>
              ${prTotal} Bài tập thực hành ${escapeHtml(unit.shortName)}
            </h2>
            <span class="qt-meta-pill ${prog.isDone ? "green" : ""}">
              ${prog.checkedQ > 0 ? `Đã chấm ${prog.checkedExCount}/${prog.totalEx} bài — Đúng ${prog.correctQ}/${prog.totalQ} câu` : `Đã chọn ${prog.answeredQ}/${prog.totalQ} câu`}
            </span>
          </div>

          <div class="qt-item-stack">
            ${(unit.exercises || []).map((ex, idx) => {
              const isChecked = Boolean(rec.submitted || rec.checkedEx[ex.id]);
              const qList = ex.questions || [];
              const exAnswered = qList.filter(q => Boolean(rec.answers[q.id])).length;
              const exCorrect = isChecked ? qList.filter(q => String(rec.answers[q.id] || "").toUpperCase() === q.answer).length : 0;
              const cardCls = isChecked ? (exCorrect === qList.length ? "is-correct" : "is-wrong") : "";

              const prQuestionsHtml = `
                  <div class="ls-questions-stack">
                    ${qList.map(q => {
                      const chosen = String(rec.answers[q.id] || "").toUpperCase();
                      const isRight = isChecked && chosen === q.answer;
                      return `
                        <div class="ls-q-block">
                          <div class="qt-question-stem">${qList.length > 1 ? `Câu ${q.num}. ` : `Câu ${idx + 1}. `}${escapeHtml(q.question)}</div>
                          <div class="mcq-options-list">
                            ${(q.options || []).map(opt => {
                              const isSel = chosen === opt.letter;
                              const isRightOpt = opt.letter === q.answer;
                              let optCls = "mcq-option-btn";
                              if (isChecked) {
                                optCls += " is-disabled";
                                if (isRightOpt) optCls += " is-correct-opt";
                                else if (isSel && !isRightOpt) optCls += " is-wrong-opt";
                              } else if (isSel) {
                                optCls += " selected";
                              }
                              return `
                                <div
                                  role="button"
                                  tabindex="${isChecked ? "-1" : "0"}"
                                  class="${optCls}"
                                  data-ls-pr-qid="${escapeHtml(q.id)}"
                                  data-ls-pr-letter="${opt.letter}"
                                  aria-disabled="${isChecked ? "true" : "false"}"
                                >
                                  <span class="mcq-opt-letter">${opt.letter}</span>
                                  <span class="mcq-opt-text">${escapeHtml(opt.text)}</span>
                                </div>
                              `;
                            }).join("")}
                          </div>

                          ${isChecked ? `
                            <div class="q-explanation-box ${!isRight ? "wrong-exp" : ""}" style="margin-top:8px;">
                              <strong>
                                Đáp án đúng: <span style="color:#2D5A47;">${escapeHtml(q.answer)}</span>
                                ${isRight ? `<span style="color:#2D5A47;"> (Bạn chọn đúng ✓)</span>` : `<span style="color:#A64B3C;"> (Bạn chọn: ${escapeHtml(chosen || "Trống")})</span>`}
                              </strong>
                              <div style="margin-top:4px;">${escapeHtml(q.explain || "")}</div>
                            </div>
                          ` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>

                  ${isChecked ? `
                    <div class="qt-ex-footer" style="margin-top:12px;justify-content:flex-end;">
                      <button type="button" class="nb-back-btn" style="height:34px;font-size:12.5px;" data-ls-retry-ex="${escapeHtml(ex.id)}">
                        ↻ Làm lại bài tập này
                      </button>
                    </div>
                  ` : exAnswered >= qList.length ? `
                    <div class="qt-ex-footer" style="margin-top:12px;justify-content:flex-end;">
                      <button
                        type="button"
                        class="submit-take-btn"
                        style="height:36px;font-size:13px;"
                        data-ls-check-ex="${escapeHtml(ex.id)}"
                      >✓ Kiểm tra</button>
                    </div>
                  ` : (qList.length > 1 ? `
                    <div class="qt-ex-footer" style="margin-top:12px;">
                      <span style="font-size:12.5px;color:#71717A;">Đã chọn ${exAnswered}/${qList.length} câu</span>
                    </div>
                  ` : "")}
              `;

              return `
                <article class="qt-exercise-card ${cardCls}" id="ls-card-${escapeHtml(ex.id)}">
                  <div class="qt-item-head">
                    <div class="qt-item-head-left">
                      <span class="qt-item-num-tag exercise">BÀI TẬP ${idx + 1}/${prTotal}</span>
                      <span class="qt-source-meta"><strong>${escapeHtml(ex.title)}</strong></span>
                    </div>
                  </div>

                  ${renderListeningAudioPlayerHtml(ex)}
                  ${renderListeningTranscriptHtml(ex, isChecked)}
                  ${prQuestionsHtml}
                </article>
              `;
            }).join("")}
          </div>
        </section>

        <div class="qt-bottom-nav-row">
          ${prevUnit
            ? `<button type="button" class="nb-back-btn" ${openAttr}="${escapeHtml(prevUnit.id)}">← ${escapeHtml(prevUnit.shortName)}</button>`
            : `<button type="button" class="nb-back-btn" data-sb-nav="${backNav}">← Về danh sách</button>`}
          ${(() => {
            if (nextUnit) {
              const nextLock = !isQtMode ? getListeningPartLockInfo(nextUnit) : { locked: false };
              if (nextLock.locked) {
                return `<button type="button" class="nb-back-btn is-locked-btn" ${openAttr}="${escapeHtml(nextUnit.id)}" title="${escapeHtml(nextLock.reason)}">🔒 Sang ${escapeHtml(nextUnit.shortName)} (Hoàn thành ${escapeHtml(unit.shortName)} trước)</button>`;
              }
              return `<button type="button" class="submit-take-btn" ${openAttr}="${escapeHtml(nextUnit.id)}">Sang ${escapeHtml(nextUnit.shortName)} →</button>`;
            }
            if (isQtMode) {
              const lsQtStats = getListeningQTypesUnlockStats();
              if (isStrictProgressionActive() && !lsQtStats.allDone) {
                if (lsQtStats.firstUndoneLq && lsQtStats.firstUndoneLq.id !== unit.id) {
                  return `<button type="button" class="submit-take-btn" data-open-ls-qtype="${escapeHtml(lsQtStats.firstUndoneLq.id)}">Làm tiếp Dạng ${escapeHtml(lsQtStats.firstUndoneLq.num)}: ${escapeHtml(lsQtStats.firstUndoneLq.shortName)} →</button>`;
                }
                return `<button type="button" class="nb-back-btn is-locked-btn" data-sb-nav="listening-home">🔒 Hoàn thành đủ ${lsQtStats.totalCount}/${lsQtStats.totalCount} dạng (${lsQtStats.doneCount}/${lsQtStats.totalCount}) để mở 3 Part</button>`;
              }
              return `<button type="button" class="submit-take-btn" data-sb-nav="listening-home">Sang luyện theo 3 Part →</button>`;
            }
            const rdQtStats = getReadingQTypesUnlockStats();
            const rdTarget = isStrictProgressionActive() && !rdQtStats.allDone ? "question-types" : "home";
            return `<button type="button" class="submit-take-btn" data-sb-nav="${rdTarget}">Chuyển sang học Reading →</button>`;
          })()}
        </div>
      </main>
    `;
  }

  function renderListeningQuestionTypesView() {
    const activeQt = state.currentListeningQtId ? LS_QT_BY_ID[state.currentListeningQtId] : null;
    if (activeQt) return renderListeningUnitDetailHtml(activeQt, "qtype");

    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">KỸ NĂNG LISTENING · LUYỆN PHẢN XẠ THEO DẠNG CÂU HỎI</div>
            <h1 class="home-h1">${LISTENING_QTYPES.length} DẠNG CÂU HỎI LISTENING HAY XUẤT HIỆN</h1>
            <p class="home-desc">
              Luyện riêng từng dạng câu hỏi cốt lõi trước khi vào luyện đầy đủ Part 1 – Part 2 – Part 3. Mỗi dạng gồm lý thuyết nhận diện, mẹo né bẫy, <strong>3 ví dụ audio thực tế</strong> và <strong>3 bài tập chấm điểm ngay</strong>.
            </p>
          </div>
        </div>

        <div class="topics-grid">
          ${LISTENING_QTYPES.map(lq => {
            const p = getListeningPartProgress(lq);
            return `
              <article class="topic-card" data-open-ls-qtype="${escapeHtml(lq.id)}">
                <div class="topic-card-top">
                  <div class="topic-num-badge">${escapeHtml(lq.num)}</div>
                  <span class="topic-progress-tag ${p.isDone ? "done" : p.checkedExCount > 0 ? "warn" : ""}">
                    ${p.isDone
                      ? `Đúng ${p.correctQ}/${p.totalQ} câu ✓`
                      : p.checkedExCount > 0
                        ? `Đã làm ${p.checkedExCount}/${p.totalEx} bài tập`
                        : "3 Ví dụ · 3 Bài tập"}
                  </span>
                </div>

                <h2 class="topic-card-title">${escapeHtml(lq.name)}</h2>
                <div class="topic-card-vi">${escapeHtml(lq.frequency)}</div>

                <p style="font-size:13px;line-height:1.58;color:#3F3F46;margin-bottom:10px;">
                  ${escapeHtml(lq.meaning)}
                </p>

                ${lq.sampleStems && lq.sampleStems[0] ? `
                  <div class="qt-stem-chip" style="margin-bottom:12px;">
                    “${escapeHtml(lq.sampleStems[0])}”
                  </div>
                ` : ""}

                <div class="topic-card-footer">
                  <span>${p.checkedQ > 0 ? `Kết quả: ${p.correctQ}/${p.totalQ} câu đúng` : `Lý thuyết + 3 Ví dụ + 3 Bài tập`}</span>
                  <span>Vào học &amp; nghe →</span>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </main>
    `;
  }

  function renderListeningHomeView() {
    const activePart = state.currentListeningPartId ? LS_PART_BY_ID[state.currentListeningPartId] : null;
    if (activePart && !getListeningPartLockInfo(activePart).locked) {
      return renderListeningUnitDetailHtml(activePart, "part");
    }
    if (activePart && getListeningPartLockInfo(activePart).locked) {
      state.currentListeningPartId = "";
    }

    const strictOn = isStrictProgressionActive();
    const lsQtStats = getListeningQTypesUnlockStats();
    const lsPartStats = getListeningPartsUnlockStats();
    const clsLabel = getActiveStudentClassLabel();
    const lsQtPct = lsQtStats.totalCount ? Math.round((lsQtStats.doneCount / lsQtStats.totalCount) * 100) : 0;
    const lsPartPct = lsPartStats.totalCount ? Math.round((lsPartStats.doneCount / lsPartStats.totalCount) * 100) : 0;

    // OVERVIEW HUB: 3 LISTENING PARTS
    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">KỸ NĂNG LISTENING · LUYỆN THEO TỪNG PART (B1 – B2 – C1)</div>
            <h1 class="home-h1">CHINH PHỤC 3 PART KỸ NĂNG LISTENING VSTEP</h1>
            <p class="home-desc">
              Mỗi Part gồm đầy đủ <strong>đặc điểm &amp; cấu trúc</strong>, <strong>dấu hiệu nhận diện</strong>, <strong>quy trình nghe 4 bước</strong>, <strong>cảnh báo bẫy kinh điển</strong>, <strong>3 ví dụ có audio phân tích chi tiết</strong> và <strong>4 bài tập thực hành chấm điểm ngay</strong>.
            </p>
          </div>
          <button type="button" class="nb-back-btn" data-sb-nav="listening-qtypes">
            🎯 Học ${LISTENING_QTYPES.length} Dạng Câu Hỏi trước →
          </button>
        </div>

        ${strictOn ? `
          <section class="progression-lock-banner ${lsQtStats.allDone ? "is-unlocked" : "is-locked"}">
            <div class="prog-lock-banner-main">
              <div class="prog-lock-badge">${lsQtStats.allDone ? "✓ ĐÃ MỞ KHOÁ 3 PART" : `🔒 LỘ TRÌNH ${escapeHtml(clsLabel).toUpperCase()}`}</div>
              <h2 class="prog-lock-title">
                ${lsQtStats.allDone
                  ? `Đã hoàn thành ${lsQtStats.totalCount}/${lsQtStats.totalCount} dạng câu hỏi Listening — Luyện lần lượt Part 1 → Part 2 → Part 3`
                  : `Hoàn thành hết bài tập của ${lsQtStats.totalCount} dạng câu hỏi Listening để mở khoá 3 Bài học theo Part`}
              </h2>
              <p class="prog-lock-sub">
                ${lsQtStats.allDone
                  ? `Bạn đã hoàn thành <strong>${lsPartStats.doneCount}/${lsPartStats.totalCount} Part</strong>. Hoàn thành hết bài tập của mỗi Part để mở khoá Part kế tiếp.`
                  : `Tiến độ hiện tại: <strong>${lsQtStats.doneCount}/${lsQtStats.totalCount} dạng câu hỏi</strong> đã làm xong hết bài tập. Sau khi xong cả ${lsQtStats.totalCount} dạng, Part 1 sẽ mở khoá trước, tiếp theo là Part 2 và Part 3.`}
              </p>
              <div class="prog-lock-bar-wrap">
                <div class="prog-lock-bar-track">
                  <div class="prog-lock-bar-fill" style="width:${lsQtStats.allDone ? lsPartPct : lsQtPct}%;"></div>
                </div>
                <span class="prog-lock-bar-label">${lsQtStats.allDone ? `${lsPartStats.doneCount}/${lsPartStats.totalCount} Part` : `${lsQtStats.doneCount}/${lsQtStats.totalCount} dạng`}</span>
              </div>
            </div>
            ${!lsQtStats.allDone && lsQtStats.firstUndoneLq ? `
              <button type="button" class="submit-take-btn prog-lock-cta" data-open-ls-qtype="${escapeHtml(lsQtStats.firstUndoneLq.id)}">
                Làm tiếp Dạng ${escapeHtml(lsQtStats.firstUndoneLq.num)}: ${escapeHtml(lsQtStats.firstUndoneLq.shortName)} →
              </button>
            ` : lsQtStats.allDone && lsPartStats.firstUndonePart ? `
              <button type="button" class="submit-take-btn prog-lock-cta" data-open-ls-part="${escapeHtml(lsPartStats.firstUndonePart.id)}">
                Vào học ${escapeHtml(lsPartStats.firstUndonePart.shortName)} →
              </button>
            ` : ""}
          </section>
        ` : ""}

        <div class="topics-grid">
          ${LISTENING_PARTS.map(lp => {
            const p = getListeningPartProgress(lp);
            const isDone = isListeningUnitCompleted(lp);
            const lockInfo = getListeningPartLockInfo(lp);
            return `
              <article class="topic-card ${lockInfo.locked ? "is-locked" : ""}" data-open-ls-part="${escapeHtml(lp.id)}" title="${escapeHtml(lockInfo.locked ? lockInfo.reason : lp.name)}">
                <div class="topic-card-top">
                  <div class="topic-num-badge">${lockInfo.locked ? "🔒" : escapeHtml(lp.num)}</div>
                  <span class="topic-progress-tag ${lockInfo.locked ? "locked" : (isDone ? "done" : p.checkedExCount > 0 ? "warn" : "")}">
                    ${lockInfo.locked
                      ? "🔒 Đang khoá"
                      : isDone
                        ? `Đúng ${p.correctQ}/${p.totalQ} câu ✓`
                        : p.checkedExCount > 0
                          ? `Đã làm ${p.checkedExCount}/${p.totalEx} bài tập`
                          : "3 Ví dụ · 4 Bài tập"}
                  </span>
                </div>

                <h2 class="topic-card-title">${escapeHtml(lp.name)}</h2>
                <div class="topic-card-vi">${escapeHtml(lp.examMeta)}</div>

                <p style="font-size:13px;line-height:1.58;color:#3F3F46;margin-bottom:10px;">
                  ${escapeHtml(lp.meaning)}
                </p>

                ${lp.sampleStems && lp.sampleStems[0] ? `
                  <div class="qt-stem-chip" style="margin-bottom:12px;">
                    “${escapeHtml(lp.sampleStems[0])}”
                  </div>
                ` : ""}

                <div class="topic-card-footer">
                  ${lockInfo.locked
                    ? `<span class="locked-footer-reason">🔒 ${escapeHtml(lockInfo.shortReason)}</span><span>Chưa mở khoá</span>`
                    : `<span>${p.checkedQ > 0 ? `Kết quả: ${p.correctQ}/${p.totalQ} câu đúng` : `Lý thuyết + 3 Ví dụ + 4 Bài tập (${p.totalQ} câu)`}</span><span>Vào học &amp; nghe →</span>`}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 1: HOME HUB (8 VSTEP READING FULL TESTS)
  // --------------------------------------------------------------------------
  function renderHomeView() {
    const strictOn = isStrictProgressionActive();
    const qtStats = getReadingQTypesUnlockStats();
    const testStats = getReadingTestsUnlockStats();
    const clsLabel = getActiveStudentClassLabel();
    const qtPct = qtStats.totalCount ? Math.round((qtStats.doneCount / qtStats.totalCount) * 100) : 0;
    const testPct = testStats.totalCount ? Math.round((testStats.doneCount / testStats.totalCount) * 100) : 0;

    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">LUYỆN ĐỀ VSTEP READING - THANG ĐIỂM 0–10 (B1 – B2 – C1)</div>
            <h1 class="home-h1">BỘ ${TESTS.length} ĐỀ THI VSTEP READING TƯƠNG TÁC</h1>
            <p class="home-desc">
              Luyện trọn bộ <strong>${TESTS.length} đề thi VSTEP Reading</strong> (${ALL_PASSAGES.length} bài đọc - 320 câu trắc nghiệm) với giao diện chia đôi 50/50, đồng hồ 60 phút, <strong>Highlight 5 màu</strong>, <strong>Quét Tên &amp; Số</strong>, <strong>Dịch từng câu</strong>, giải thích đáp án kèm nhảy thẳng tới câu bằng chứng!
            </p>
          </div>
        </div>

        ${strictOn ? `
          <section class="progression-lock-banner ${qtStats.allDone ? "is-unlocked" : "is-locked"}">
            <div class="prog-lock-banner-main">
              <div class="prog-lock-badge">${qtStats.allDone ? "✓ ĐÃ MỞ KHOÁ BỘ ĐỀ THI" : `🔒 LỘ TRÌNH ${escapeHtml(clsLabel).toUpperCase()}`}</div>
              <h2 class="prog-lock-title">
                ${qtStats.allDone
                  ? `Đã hoàn thành ${qtStats.totalCount}/${qtStats.totalCount} dạng câu hỏi — Làm lần lượt từng đề từ Đề 1 → Đề ${TESTS.length}`
                  : `Hoàn thành hết bài tập của ${qtStats.totalCount} dạng câu hỏi Reading để mở khoá Bộ ${TESTS.length} Đề Thi`}
              </h2>
              <p class="prog-lock-sub">
                ${qtStats.allDone
                  ? `Bạn đã hoàn thành <strong>${testStats.doneCount}/${testStats.totalCount} đề thi</strong>. Hoàn thành và nộp đủ 40/40 câu của mỗi đề để mở khoá đề tiếp theo.`
                  : `Tiến độ hiện tại: <strong>${qtStats.doneCount}/${qtStats.totalCount} dạng câu hỏi</strong> đã hoàn thành bài tập. Sau khi xong cả ${qtStats.totalCount} dạng, Đề 01 sẽ mở khoá trước, xong Đề 01 mới mở Đề 02 và tiếp tục cho tới Đề 08.`}
              </p>
              <div class="prog-lock-bar-wrap">
                <div class="prog-lock-bar-track">
                  <div class="prog-lock-bar-fill" style="width:${qtStats.allDone ? testPct : qtPct}%;"></div>
                </div>
                <span class="prog-lock-bar-label">${qtStats.allDone ? `${testStats.doneCount}/${testStats.totalCount} đề` : `${qtStats.doneCount}/${qtStats.totalCount} dạng`}</span>
              </div>
            </div>
            ${!qtStats.allDone && qtStats.firstUndoneQt ? `
              <button type="button" class="submit-take-btn prog-lock-cta" data-open-qtype="${escapeHtml(qtStats.firstUndoneQt.id)}">
                Làm tiếp Dạng ${escapeHtml(qtStats.firstUndoneQt.num)}: ${escapeHtml(String(qtStats.firstUndoneQt.shortName || "").replace(/\s*\([^)]*\)/g, "").trim())} →
              </button>
            ` : qtStats.allDone && testStats.firstUndoneTest ? `
              <button type="button" class="submit-take-btn prog-lock-cta" data-open-test="${escapeHtml(testStats.firstUndoneTest.id)}" data-open-part-num="1">
                Vào làm Đề Reading ${escapeHtml(testStats.firstUndoneTest.testNumber)} →
              </button>
            ` : ""}
          </section>
        ` : ""}

        <div class="topics-grid">
          ${TESTS.map(test => {
            const prog = getTestProgressSummary(test);
            const isDone = isReadingTestCompleted(test);
            const lockInfo = getReadingTestLockInfo(test);
            return `
              <article class="topic-card ${lockInfo.locked ? "is-locked" : ""}" data-open-test="${escapeHtml(test.id)}" data-open-part-num="1" title="${escapeHtml(lockInfo.locked ? lockInfo.reason : test.title)}">
                <div class="topic-card-top">
                  <div class="topic-num-badge">${lockInfo.locked ? "🔒" : escapeHtml(test.testNumber)}</div>
                  <span class="topic-progress-tag ${lockInfo.locked ? "locked" : (isDone ? "done" : prog.submittedParts > 0 ? "warn" : "")}">
                    ${lockInfo.locked
                      ? "🔒 Đang khoá"
                      : isDone
                        ? `${prog.score10 !== null ? `${prog.score10.toFixed(1)}/10 - ${prog.band.code}` : "Đã hoàn thành"} ✓`
                        : prog.submittedParts > 0
                          ? `Đã làm ${prog.submittedParts}/4 Part`
                          : "40 câu - 60 phút"}
                  </span>
                </div>

                <h2 class="topic-card-title">${escapeHtml(test.title)}</h2>

                <ul class="topic-questions-preview">
                  ${(test.parts || []).map(pt => `
                    <li>
                      <span class="preview-q-num">P${pt.part}.</span>
                      <span><strong>${escapeHtml(pt.title)}</strong>${pt.titleVi ? ` — ${escapeHtml(pt.titleVi)}` : ""}</span>
                    </li>
                  `).join("")}
                </ul>

                <div class="topic-card-footer">
                  ${lockInfo.locked
                    ? `<span class="locked-footer-reason">🔒 ${escapeHtml(lockInfo.shortReason)}</span><span>Chưa mở khoá</span>`
                    : `<span>${prog.answered > 0 ? `Đã chọn ${prog.answered}/40 câu` : ""}</span><span>${isDone ? "Xem lại bài làm →" : "Vào làm đề →"}</span>`}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 2: QUESTION-TYPE TRAINING HUB & DETAIL (8 VSTEP QUESTION TYPES)
  // --------------------------------------------------------------------------
  function formatQtExcerptHtml(rawText, evidenceText, showEvidence, highlightTarget, qtId) {
    let text = String(rawText || "");
    const applyInlineBadges = str => {
      let out = escapeHtml(str);
      out = out.replace(/\[([1-4A-D])\]/g, '<span class="insertion-slot-badge">[$1]</span>');
      if (highlightTarget && (qtId === "vocab" || qtId === "reference")) {
        const safeT = highlightTarget.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        try {
          const re = new RegExp(`\\b(${safeT})\\b`, "gi");
          out = out.replace(re, '<span class="qt-target-word">$1</span>');
        } catch (e) {}
      }
      return out;
    };

    if (showEvidence && evidenceText && text.includes(evidenceText)) {
      const idx = text.indexOf(evidenceText);
      const before = text.slice(0, idx);
      const match = text.slice(idx, idx + evidenceText.length);
      const after = text.slice(idx + evidenceText.length);
      return `${applyInlineBadges(before)}<mark class="qt-ev-highlight">${applyInlineBadges(match)}</mark>${applyInlineBadges(after)}`;
    }
    return applyInlineBadges(text);
  }

  function renderQtRichText(str) {
    return escapeHtml(str).replace(/\[\[([^\]]+)\]\]/g, '<span class="qt-key-red">$1</span>');
  }

  function getQtItemSentenceIds(item) {
    const ids = [];
    (item.excerpt || []).forEach(pa => {
      (pa.sentences || []).forEach(s => { if (s && s.id) ids.push(s.id); });
    });
    return ids;
  }

  function renderQtExcerptHtml(item, showEvidence, highlightTarget, qtId) {
    const transMode = Boolean(state.qtTranslateMode[item.id]);
    const evText = showEvidence ? String(item.evidenceText || "") : "";
    const excerptList = item.excerpt || [];
    const hasLongLabel = excerptList.some(pa => String(pa.label || "").replace("Đoạn ", "Đ").length > 4);
    return `
      <div class="qt-excerpt-box" data-qt-excerpt-item="${escapeHtml(item.id)}">
        ${excerptList.map(pa => {
          const shortLabel = String(pa.label || "").replace("Đoạn ", "Đ");
          const sents = Array.isArray(pa.sentences) && pa.sentences.length > 0
            ? pa.sentences
            : [{ id: `${item.id}-${pa.label}`, en: pa.en, vi: pa.vi }];
          return `
            <div class="qt-excerpt-para ${hasLongLabel ? "has-long-label" : ""}">
              <span class="para-label-badge ${hasLongLabel ? "is-long" : ""}" title="${escapeHtml(pa.label)}">${escapeHtml(shortLabel)}</span>
              <div class="qt-excerpt-text">
                ${sents.map(sent => {
                  const isSentEv = showEvidence && evText && (evText.includes(sent.en) || sent.en.includes(evText));
                  const sentHtml = isSentEv
                    ? formatQtExcerptHtml(sent.en, evText.includes(sent.en) ? sent.en : evText, true, highlightTarget, qtId)
                    : formatQtExcerptHtml(sent.en, "", false, highlightTarget, qtId);
                  const isTransOpen = Boolean(state.qtRevealedSents[sent.id]);
                  return `<span class="passage-sentence qt-sentence ${transMode ? "translate-ready" : ""}" data-qt-sent-id="${escapeHtml(sent.id)}">${sentHtml}</span>${isTransOpen && sent.vi ? `<span class="sent-vi-inline">${escapeHtml(sent.vi)}</span>` : ""} `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderQtTranslateControlsHtml(item) {
    const transMode = Boolean(state.qtTranslateMode[item.id]);
    const sIds = getQtItemSentenceIds(item);
    const allOpen = sIds.length > 0 && sIds.every(id => Boolean(state.qtRevealedSents[id]));
    return `
      <div class="qt-item-tools">
        <button
          type="button"
          class="tool-toggle-btn ${transMode ? "active" : ""}"
          data-qt-toggle-mode="${escapeHtml(item.id)}"
          title="Bật chế độ bấm vào từng câu tiếng Anh để xem bản dịch tiếng Việt"
        >
          <span>🌐</span><span>${transMode ? "Đang bật Dịch câu" : "Dịch từng câu"}</span>
        </button>
        ${transMode ? `
          <button
            type="button"
            class="tool-toggle-btn ${allOpen ? "active" : ""}"
            data-qt-toggle-all="${escapeHtml(item.id)}"
          >
            <span>${allOpen ? "Ẩn dịch cả đoạn" : "Hiện dịch cả đoạn"}</span>
          </button>
        ` : ""}
      </div>
    `;
  }

  function renderQuestionTypesView() {
    const activeQt = state.currentQuestionTypeId ? QT_BY_ID[state.currentQuestionTypeId] : null;

    // OVERVIEW HUB: ALL 8 QUESTION TYPES
    if (!activeQt) {
      return `
        <main class="home-container">
          <div class="home-header-block">
            <div>
              <div class="home-eyebrow">VSTEP READING - LUYỆN THEO DẠNG CÂU HỎI</div>
              <h1 class="home-h1">CHINH PHỤC ${QUESTION_TYPES.length} DẠNG CÂU HỎI CHUẨN VSTEP READING</h1>
              <p class="home-desc">
                Mỗi dạng câu hỏi trình bày đầy đủ <strong>khái niệm</strong>, <strong>cách nhận dạng</strong>, <strong>câu hỏi mẫu</strong>, <strong>quy trình xử lý từng bước</strong>, <strong>3 ví dụ minh họa</strong> và <strong>4 bài tập thực hành</strong> chấm điểm ngay.
              </p>
            </div>
          </div>

          <div class="topics-grid">
            ${QUESTION_TYPES.map(qt => {
              const prog = getQuestionTypeProgress(qt);
              return `
                <article class="topic-card" data-open-qtype="${escapeHtml(qt.id)}">
                  <div class="topic-card-top">
                    <div class="topic-num-badge">${escapeHtml(qt.num)}</div>
                    <span class="topic-progress-tag ${prog.isDone ? "done" : prog.checked > 0 ? "warn" : ""}">
                      ${prog.isDone
                        ? `Đúng ${prog.correct}/${prog.total} ✓`
                        : prog.checked > 0
                          ? `Đã làm ${prog.checked}/${prog.total} bài tập`
                          : "3 Ví dụ - 4 Bài tập"}
                    </span>
                  </div>

                  <h2 class="topic-card-title">${escapeHtml(qt.name)}</h2>
                  <div class="topic-card-vi">${escapeHtml(qt.frequency)}</div>

                  <p style="font-size:13px;line-height:1.58;color:#3F3F46;margin-bottom:10px;">
                    ${escapeHtml(qt.meaning)}
                  </p>

                  ${qt.sampleStems && qt.sampleStems[0] ? `
                    <div class="qt-stem-chip" style="margin-bottom:12px;">
                      “${escapeHtml(qt.sampleStems[0])}”
                    </div>
                  ` : ""}

                  <div class="topic-card-footer">
                    <span>${prog.checked > 0 ? `Kết quả: ${prog.correct}/${prog.total} câu đúng` : "Lý thuyết + 3 Ví dụ + 4 Bài tập"}</span>
                    <span>Vào học &amp; luyện →</span>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </main>
      `;
    }

    // DETAIL VIEW FOR ONE QUESTION TYPE
    const activeIdx = QUESTION_TYPES.findIndex(q => q.id === activeQt.id);
    const prevQt = activeIdx > 0 ? QUESTION_TYPES[activeIdx - 1] : null;
    const nextQt = activeIdx >= 0 && activeIdx < QUESTION_TYPES.length - 1 ? QUESTION_TYPES[activeIdx + 1] : null;
    const rec = ensureQuestionTypeState(activeQt.id);
    const prog = getQuestionTypeProgress(activeQt);

    return `
      <main class="home-container">
        <div style="margin-bottom:14px;">
          <button type="button" class="nb-back-btn" id="btn-back-qtypes-hub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Tất cả ${QUESTION_TYPES.length} dạng câu hỏi</span>
          </button>
        </div>

        <section class="qt-hero-card">
          <div class="qt-hero-badges">
            <span class="qt-meta-pill yellow">DẠNG ${escapeHtml(activeQt.num)} / 0${QUESTION_TYPES.length}</span>
            <span class="qt-meta-pill">${escapeHtml(activeQt.frequency)}</span>
          </div>
          <h1 class="home-h1" style="margin-bottom:8px;">${escapeHtml(activeQt.name)}</h1>
          <p class="home-desc" style="margin-bottom:0;">
            Nắm vững khái niệm, dấu hiệu nhận dạng, quy trình xử lý chuẩn cùng <strong>3 ví dụ minh họa</strong> và <strong>4 bài tập thực hành</strong>.
          </p>
        </section>

        <!-- SECTION 1: MEANING -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">1</span>
            Dạng câu hỏi này nghĩa là gì?
          </h2>
          <p style="font-size:14px;line-height:1.7;color:#27272A;">
            ${escapeHtml(activeQt.meaning)}
          </p>
        </section>

        <!-- SECTION 2: RECOGNITION & SAMPLE STEMS -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">2</span>
            Cách nhận dạng &amp; Câu hỏi ví dụ
          </h2>
          <ul class="qt-bullet-list">
            ${(activeQt.recognition || []).map(r => `<li>${renderQtRichText(r)}</li>`).join("")}
          </ul>
          <div class="qt-stems-box">
            <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:#52525B;">
              Một số câu hỏi ví dụ thường gặp:
            </div>
            <div class="qt-stems-list">
              ${(activeQt.sampleStems || []).map(st => `<div class="qt-stem-chip">${escapeHtml(st)}</div>`).join("")}
            </div>
          </div>
        </section>

        <!-- SECTION 3: STEP-BY-STEP STRATEGY & TRAPS -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">3</span>
            Cách xử lý dạng câu hỏi này (Quy trình từng bước)
          </h2>
          <div class="qt-steps-grid">
            ${(activeQt.steps || []).map((st, idx) => `
              <div class="qt-step-card">
                <span class="qt-step-badge">BƯỚC ${idx + 1}</span>
                <div style="font-size:14px;font-weight:800;color:#18181B;margin-bottom:5px;">${escapeHtml(st.title)}</div>
                <p style="font-size:13.2px;line-height:1.6;color:#3F3F46;">${renderQtRichText(st.desc)}</p>
              </div>
            `).join("")}
          </div>

          ${activeQt.traps && activeQt.traps.length > 0 ? `
            <div class="qt-trap-box">
              <div class="qt-trap-title">⚠️ Bẫy thường gặp &amp; Mẹo tránh mất điểm</div>
              <ul class="qt-bullet-list">
                ${activeQt.traps.map(tr => `<li>${escapeHtml(tr)}</li>`).join("")}
              </ul>
            </div>
          ` : ""}
        </section>

        <!-- SECTION 4: 3 CLASSROOM EXAMPLES (NO SPOILERS / ANSWERS / HINTS) -->
        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">4</span>
            3 Ví dụ minh họa thực tế
          </h2>
          <div class="qt-item-stack">
            ${(activeQt.examples || []).map((ex, idx) => {
              const picked = String(state.qtExampleSelections[ex.id] || "").toUpperCase();
              return `
                <article class="qt-example-card" id="qt-ex-card-${escapeHtml(ex.id)}">
                  <div class="qt-item-head">
                    <div class="qt-item-head-left">
                      <span class="qt-item-num-tag">VÍ DỤ ${idx + 1}/3</span>
                      <span class="qt-source-meta"><strong>${escapeHtml(ex.topic)}</strong></span>
                    </div>
                    ${renderQtTranslateControlsHtml(ex)}
                  </div>

                  ${renderQtExcerptHtml(ex, false, "", activeQt.id)}

                  <div class="qt-question-stem">Câu hỏi: ${escapeHtml(ex.question)}</div>

                  <div class="mcq-options-list">
                    ${(ex.options || []).map(opt => {
                      const isSel = picked === opt.letter;
                      return `
                        <div
                          role="button"
                          tabindex="0"
                          class="mcq-option-btn ${isSel ? "selected" : ""}"
                          data-qt-example-id="${escapeHtml(ex.id)}"
                          data-qt-example-letter="${opt.letter}"
                        >
                          <span class="mcq-opt-letter">${opt.letter}</span>
                          <span class="mcq-opt-text">${escapeHtml(opt.text)}</span>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>

        <!-- SECTION 5: 4 INTERACTIVE REAL EXERCISES -->
        <section class="theory-card" style="background:#FFFDF9;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <h2 class="theory-card-title" style="margin-bottom:0;">
              <span class="topic-num-badge" style="width:30px;height:30px;font-size:12.5px;">5</span>
              4 Bài tập thực hành dạng ${escapeHtml(activeQt.shortName)}
            </h2>
            <span class="qt-meta-pill ${prog.isDone ? "green" : ""}">
              ${prog.checked > 0 ? `Đã chấm ${prog.checked}/${prog.total} — Đúng ${prog.correct}/${prog.total}` : `Đã chọn ${prog.answered}/${prog.total} câu`}
            </span>
          </div>

          <div class="qt-item-stack">
            ${(activeQt.exercises || []).map((ex, idx) => {
              const chosen = String(rec.answers[ex.id] || "").toUpperCase();
              const isChecked = Boolean(rec.submitted || rec.checked[ex.id]);
              const isCorrect = isChecked && chosen === ex.answer;
              const cardCls = isChecked ? (isCorrect ? "is-correct" : "is-wrong") : "";
              return `
                <article class="qt-exercise-card ${cardCls}" id="qt-ex-card-${escapeHtml(ex.id)}">
                  <div class="qt-item-head">
                    <div class="qt-item-head-left">
                      <span class="qt-item-num-tag exercise">BÀI TẬP ${idx + 1}/4</span>
                      <span class="qt-source-meta"><strong>${escapeHtml(ex.topic)}</strong></span>
                    </div>
                    ${renderQtTranslateControlsHtml(ex)}
                  </div>

                  ${renderQtExcerptHtml(ex, isChecked, ex.highlightTarget, activeQt.id)}

                  <div class="qt-question-stem">Câu ${idx + 1}. ${escapeHtml(ex.question)}</div>

                  <div class="mcq-options-list">
                    ${(ex.options || []).map(opt => {
                      const isSel = chosen === opt.letter;
                      const isRightOpt = opt.letter === ex.answer;
                      let optCls = "mcq-option-btn";
                      if (isChecked) {
                        optCls += " is-disabled";
                        if (isRightOpt) optCls += " is-correct-opt";
                        else if (isSel && !isRightOpt) optCls += " is-wrong-opt";
                      } else if (isSel) {
                        optCls += " selected";
                      }
                      return `
                        <div
                          role="button"
                          tabindex="${isChecked ? "-1" : "0"}"
                          class="${optCls}"
                          data-qt-ex-id="${escapeHtml(ex.id)}"
                          data-qt-letter="${opt.letter}"
                          aria-disabled="${isChecked ? "true" : "false"}"
                        >
                          <span class="mcq-opt-letter">${opt.letter}</span>
                          <span class="mcq-opt-text">${escapeHtml(opt.text)}</span>
                        </div>
                      `;
                    }).join("")}
                  </div>

                  ${isChecked ? `
                    <div class="qt-ex-footer">
                      <span style="font-size:13px;font-weight:800;color:${isCorrect ? "#15803D" : "#B91C1C"};">
                        ${isCorrect
                          ? `✓ Chính xác! Đáp án chuẩn là ${escapeHtml(ex.answer)} (Đã đánh dấu câu bằng chứng màu vàng ở trích đoạn trên).`
                          : `✕ Chưa đúng (Bạn chọn ${escapeHtml(chosen || "Trống")}). Đáp án chuẩn là ${escapeHtml(ex.answer)}.`}
                      </span>
                    </div>
                    <div class="q-explanation-box ${isCorrect ? "" : "wrong-exp"}" style="margin-top:10px;">
                      <strong>Giải thích đáp án ${escapeHtml(ex.answer)}:</strong> ${escapeHtml(ex.explain || "Đối chiếu câu bằng chứng được đánh dấu màu vàng trong trích đoạn phía trên.")}
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>

          <div class="submit-take-bar" style="margin-top:16px;">
            <div class="vstep-submit-actions" style="width:100%;justify-content:space-between;">
              <div style="font-size:13.2px;font-weight:800;color:${prog.isDone ? "#15803D" : "#18181B"};">
                ${prog.isDone
                  ? `🏆 Đã ghi nhận kết quả dạng ${escapeHtml(activeQt.shortName)}: ${prog.correct}/${prog.total} câu đúng${rec.submittedAt ? ` (Nộp lúc ${escapeHtml(formatDateTime(rec.submittedAt))})` : ""}`
                  : prog.answered >= prog.total
                    ? `✓ Đã hoàn thành đủ ${prog.answered}/${prog.total} bài tập — Bấm nộp bài để ghi nhận kết quả và xem đáp án.`
                    : `Đã chọn ${prog.answered}/${prog.total} bài tập — Hãy làm đủ ${prog.total}/${prog.total} câu để hiện nút nộp bài.`}
              </div>
              ${!prog.isDone && prog.answered >= prog.total ? `
                <button type="button" class="submit-take-btn" id="btn-qt-submit-all">
                  <span>✓ Nộp bài &amp; Xem đáp án</span>
                </button>
              ` : ""}
            </div>
          </div>
        </section>

        <div class="qt-bottom-nav-row">
          ${prevQt
            ? `<button type="button" class="nb-back-btn" data-open-qtype="${escapeHtml(prevQt.id)}">← Dạng ${escapeHtml(prevQt.num)}: ${escapeHtml(prevQt.shortName)}</button>`
            : `<button type="button" class="nb-back-btn" id="btn-back-qtypes-hub-bottom">← Về danh sách 8 dạng</button>`}
          ${nextQt
            ? `<button type="button" class="submit-take-btn" data-open-qtype="${escapeHtml(nextQt.id)}">Sang Dạng ${escapeHtml(nextQt.num)}: ${escapeHtml(nextQt.shortName)} →</button>`
            : (() => {
                const qtStats = getReadingQTypesUnlockStats();
                if (isStrictProgressionActive() && !qtStats.allDone) {
                  if (qtStats.firstUndoneQt && qtStats.firstUndoneQt.id !== activeQt.id) {
                    return `<button type="button" class="submit-take-btn" data-open-qtype="${escapeHtml(qtStats.firstUndoneQt.id)}">Làm tiếp Dạng ${escapeHtml(qtStats.firstUndoneQt.num)}: ${escapeHtml(qtStats.firstUndoneQt.shortName)} →</button>`;
                  }
                  return `<button type="button" class="nb-back-btn is-locked-btn" data-sb-nav="home">🔒 Hoàn thành đủ ${qtStats.totalCount}/${qtStats.totalCount} dạng (${qtStats.doneCount}/${qtStats.totalCount}) để mở 8 Đề</button>`;
                }
                return `<button type="button" class="submit-take-btn" data-sb-nav="home">Chuyển sang làm Bộ 8 Đề VSTEP →</button>`;
              })()}
        </div>
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 3: VSTEP READING THEORY & STRATEGY + MINI QUIZ
  // --------------------------------------------------------------------------
  function renderTheoryView() {
    const stu = getActiveStudent();
    const quizState = stu.theoryQuiz || { answers: {}, submitted: false, score: 0 };

    return `
      <main class="home-container">
        <div style="margin-bottom:14px;">
          <button type="button" class="nb-back-btn" data-sb-nav="home">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Quay lại Bộ 8 Đề</span>
          </button>
        </div>

        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">VSTEP READING - LÝ THUYẾT &amp; CHIẾN THUẬT</div>
            <h1 class="home-h1">HIỂU ĐÚNG CẤU TRÚC &amp; CÁCH ĂN ĐIỂM VSTEP READING</h1>
            <p class="home-desc">
              Nắm chắc thang quy đổi điểm VSTEP 0–10, phân bổ thời gian 60 phút cho 4 bài đọc và cách xử lý ${QUESTION_TYPES.length} dạng câu hỏi xuất hiện trong 100% đề thi VSTEP Reading.
            </p>
          </div>
        </div>

        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:32px;height:32px;font-size:13px;">1</span>
            Cấu trúc bài thi VSTEP Reading &amp; Thang điểm 0–10
          </h2>
          <div class="theory-metrics-grid">
            ${(THEORY.metrics || []).map(m => `
              <div class="theory-metric-card">
                <div class="theory-metric-big">${escapeHtml(m.big)}</div>
                <div style="font-size:13.8px;font-weight:800;color:#18181B;margin-bottom:4px;">${escapeHtml(m.title)}</div>
                <p style="font-size:12.8px;color:#3F3F46;line-height:1.55;">${escapeHtml(m.desc)}</p>
              </div>
            `).join("")}
          </div>

          <div class="vocab-table-wrap">
            <table class="vocab-table">
              <thead>
                <tr>
                  <th style="width:120px;">Mục tiêu</th>
                  <th style="width:150px;">Điểm VSTEP</th>
                  <th style="width:165px;">Số câu đúng / 40</th>
                  <th>Chiến thuật phân bổ thời gian</th>
                </tr>
              </thead>
              <tbody>
                ${(THEORY.bandTargets || []).map(b => `
                  <tr>
                    <td><strong>${escapeHtml(b.band)}</strong></td>
                    <td><strong style="font-family:var(--font-mono);color:#15803D;">${escapeHtml(b.score10)}</strong></td>
                    <td><strong style="font-family:var(--font-mono);">${escapeHtml(b.correctRange)}</strong></td>
                    <td>${escapeHtml(b.strategy)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="theory-card">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:32px;height:32px;font-size:13px;">2</span>
            Chiến thuật xử lý ${QUESTION_TYPES.length} dạng câu hỏi thường gặp trong VSTEP Reading
          </h2>
          <div class="principles-grid">
            ${QUESTION_TYPES.map(qt => `
              <div class="principle-item" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <span class="principle-num">DẠNG ${escapeHtml(qt.num)}</span>
                  <div style="font-size:14.2px;font-weight:800;color:#18181B;margin-bottom:5px;">${escapeHtml(qt.name)}</div>
                  <p style="font-size:13px;line-height:1.6;color:#3F3F46;">${escapeHtml(qt.meaning)}</p>
                </div>
                <div>
                  <button type="button" class="nb-back-btn" style="height:32px;font-size:12px;" data-open-qtype="${escapeHtml(qt.id)}">
                    Xem 3 ví dụ &amp; 4 bài tập →
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="theory-card" style="background:#FFFDF9;">
          <h2 class="theory-card-title">
            <span class="topic-num-badge" style="width:32px;height:32px;font-size:13px;">✓</span>
            Mini Quiz Kiểm Tra Nhanh Chiến Thuật (5 câu)
          </h2>
          ${(THEORY.quickQuiz || []).map((q, idx) => {
            const chosen = quizState.answers[q.id];
            return `
              <div style="margin-bottom:14px;padding:13px 15px;background:#FFFFFF;border:1.5px solid #18181B;border-radius:8px;">
                <div style="font-size:14px;font-weight:800;color:#18181B;margin-bottom:8px;">
                  Câu ${idx + 1}. ${escapeHtml(q.question)}
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${q.options.map((opt, optIdx) => {
                    let cls = "theory-quiz-option";
                    if (quizState.submitted) {
                      if (optIdx === q.correctIndex) cls += " correct";
                      else if (chosen === optIdx) cls += " wrong";
                    } else if (chosen === optIdx) {
                      cls += " selected";
                    }
                    return `<button type="button" class="${cls}" data-tq-id="${q.id}" data-tq-opt="${optIdx}">${String.fromCharCode(65 + optIdx)}. ${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${quizState.submitted ? `<div class="q-explanation-box ${chosen === q.correctIndex ? "" : "wrong-exp"}">${escapeHtml(q.explain)}</div>` : ""}
              </div>
            `;
          }).join("")}

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:12px;">
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
              ${quizState.submitted
                ? `<span style="font-size:13.5px;font-weight:800;color:#15803D;">✓ Đã ghi nhận kết quả Quiz: ${quizState.score}/${(THEORY.quickQuiz || []).length} câu đúng</span>`
                : Object.keys(quizState.answers || {}).length >= (THEORY.quickQuiz || []).length
                  ? `<button type="button" class="submit-take-btn" id="btn-submit-theory-quiz">Nộp bài &amp; Xem đáp án Quiz →</button>`
                  : `<span style="font-size:13px;font-weight:600;color:#52525B;">Đã chọn ${Object.keys(quizState.answers || {}).length}/${(THEORY.quickQuiz || []).length} câu — Hoàn thành hết ${(THEORY.quickQuiz || []).length} câu để hiện nút nộp bài.</span>`}
            </div>
            <button type="button" class="top-pill-btn yellow" data-sb-nav="home">
              <span>Bắt đầu làm Bộ 8 Đề VSTEP →</span>
            </button>
          </div>
        </section>
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // SHARED KEYWORD TABLE RENDERER
  // --------------------------------------------------------------------------
  function renderKeywordTableHtml(rows, sourceLabel) {
    const stu = getActiveStudent();
    if (!rows || rows.length === 0) {
      return `<p style="font-size:13px;color:#71717A;">Chưa có cặp từ đồng nghĩa cho mục này.</p>`;
    }
    return `
      <div class="vocab-table-wrap">
        <table class="vocab-table">
          <thead>
            <tr>
              <th>Từ trong Bài / Câu hỏi</th>
              <th>Từ đồng nghĩa / Diễn đạt tương đương</th>
              <th>Nghĩa tiếng Việt</th>
              <th style="width:120px;">Lưu kho</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => {
              const keyWord = `${row.q} ↔ ${row.p}`;
              const isSaved = stu.savedVocab.some(v => v.word.toLowerCase() === keyWord.toLowerCase());
              return `
                <tr>
                  <td><strong>${escapeHtml(row.q)}</strong></td>
                  <td>
                    <strong style="color:#15803D;">${escapeHtml(row.p)}</strong>
                    ${row.ipa ? `<span class="vocab-ipa-line">${escapeHtml(row.ipa)}</span>` : ""}
                  </td>
                  <td>${escapeHtml(row.vi)}</td>
                  <td>
                    <button
                      type="button"
                      class="vocab-save-mini-btn ${isSaved ? "saved" : ""}"
                      data-toggle-save-vocab="${escapeHtml(keyWord)}"
                      data-vocab-ipa="${escapeHtml(row.ipa || "")}"
                      data-vocab-pos="synonym"
                      data-vocab-meaning="${escapeHtml(row.vi || "")}"
                      data-vocab-example="${escapeHtml(row.q)} ↔ ${escapeHtml(row.p)}"
                      data-vocab-topic="${escapeHtml(row.source || sourceLabel)}"
                    >${isSaved ? "✓ Đã lưu" : "+ Lưu kho"}</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 4: 50/50 SPLIT-SCREEN PRACTICE ROOM (IELTS READING ENGINE + VSTEP)
  // --------------------------------------------------------------------------
  function renderPracticeView() {
    const test = getCurrentTest();
    const p = getCurrentPassage();
    if (!test || !p || getReadingTestLockInfo(test).locked) {
      state.view = "home";
      return renderHomeView();
    }
    const pState = ensurePassageState(p.id);
    const testProg = getTestProgressSummary(test);

    const scorePct = pState.submitted && pState.total ? Math.round((pState.score / pState.total) * 100) : 0;
    const partScore10 = pState.submitted ? computeVstepScore10(pState.score, pState.total) : 0;
    const partBand = getVstepBand(partScore10);
    let bannerTone = "";
    if (pState.submitted) {
      if (scorePct >= 75) bannerTone = "";
      else if (scorePct >= 50) bannerTone = "mid";
      else bannerTone = "low";
    }

    const qStart = p.questions[0] ? p.questions[0].num : 1;
    const qEnd = p.questions[p.questions.length - 1] ? p.questions[p.questions.length - 1].num : 10;
    const stu = getActiveStudent();
    const isWarn = state.timerRemainingSec <= 300;
    const allSentIds = (p.paragraphs || []).flatMap(pa => (pa.sentences || []).map(s => s.id));
    const allTransOpen = allSentIds.length > 0 && allSentIds.every(id => Boolean(state.revealedTranslations[id]));
    const answerInfo = getTestAnswerBreakdown(test);
    const isTestSubmitted = Boolean(testProg.isFullDone || pState.submitted);

    return `
      <main class="practice-workspace" style="flex:1;min-height:0;">
        <!-- LEFT PANE: INTERACTIVE PASSAGE -->
        <section class="left-pane" aria-label="Bài đọc tương tác">
          <div class="left-pane-inner">
            <div class="passage-toolbar">
              <button
                type="button"
                class="tool-toggle-btn ${state.scanHelperActive ? "active" : ""}"
                id="btn-toggle-scan"
                title="Đánh dấu nhanh Tên riêng & Con số trong bài đọc"
              >
                <span>🔍</span><span>Quét Tên &amp; Số</span>
              </button>

              <button
                type="button"
                class="tool-toggle-btn ${state.translateModeActive ? "active" : ""}"
                id="btn-toggle-translate"
                title="Bật chế độ bấm vào bất kỳ câu tiếng Anh nào để hiện nghĩa tiếng Việt"
              >
                <span>🌐</span><span>${state.translateModeActive ? "Đang bật Dịch câu" : "Dịch từng câu"}</span>
              </button>

              ${state.translateModeActive ? `
                <button
                  type="button"
                  class="tool-toggle-btn ${allTransOpen ? "active" : ""}"
                  id="btn-toggle-translate-all"
                  title="Hiện hoặc ẩn bản dịch tiếng Việt toàn bộ bài đọc"
                >
                  <span>${allTransOpen ? "Ẩn dịch cả bài" : "Hiện dịch cả bài"}</span>
                </button>
              ` : ""}
            </div>

            ${p.supportVocab && p.supportVocab.length > 0 ? `
              <div class="support-vocab-box">
                <div style="font-size:12.5px;font-weight:800;color:#92400E;">
                  📖 Từ vựng hỗ trợ trong bài:
                </div>
                <div class="support-vocab-chips">
                  ${p.supportVocab.map(v => `
                    <span class="support-vocab-chip no-audio">
                      <strong>${escapeHtml(v.word)}</strong>
                      <span style="color:#71717A;">=</span>
                      <span>${escapeHtml(v.meaning)}</span>
                    </span>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <article class="passage-paper-card" id="passage-paper-card">
              <div style="font-family:var(--font-mono);font-size:11px;font-weight:800;color:#71717A;text-transform:uppercase;margin-bottom:4px;">
                ${escapeHtml(test.title)} - ${escapeHtml(p.badge)}
              </div>
              <h2 class="passage-title">${escapeHtml(p.title)}</h2>
              ${p.titleVi ? `<div style="font-size:13px;font-weight:400;color:#71717A;margin-top:-6px;margin-bottom:14px;">${escapeHtml(p.titleVi)}</div>` : ""}

              ${(p.paragraphs || []).map(para => `
                <div class="passage-para">
                  <span class="para-label-badge" title="${escapeHtml(para.label)}">
                    ${escapeHtml(para.label.replace("Đoạn ", "Đ"))}
                  </span>
                  <div style="flex:1;">
                    ${(para.sentences || []).map(sent => {
                      const hlColor = normalizeHighlightColor(pState.highlightedSentences && pState.highlightedSentences[sent.id]);
                      const isEv = state.activeEvidenceSentenceId === sent.id;
                      const isTransOpen = Boolean(state.revealedTranslations[sent.id]);
                      const clickable = state.translateModeActive;
                      return `<span
                        id="sent-${escapeHtml(sent.id)}"
                        class="passage-sentence ${clickable ? "translate-ready" : ""} ${hlColor ? `user-hl hl-${hlColor}` : ""} ${isEv ? "evidence-active" : ""}"
                        data-sentence-id="${escapeHtml(sent.id)}"
                      >${decorateSentenceText(sent.en, p, sent.id, pState)}</span>${isTransOpen && sent.vi ? `<span class="sent-vi-inline">${escapeHtml(sent.vi)}</span>` : ""} `;
                    }).join("")}
                  </div>
                </div>
              `).join("")}
            </article>
          </div>
        </section>

        <!-- RIGHT PANE: QUESTIONS + FULL-TEST SUBMISSION + EXPLANATIONS -->
        <aside class="right-pane" aria-label="Câu hỏi và giải thích">
          <div class="right-pane-inner">
            <div class="ielts-rubric-box">
              <div style="font-size:13.2px;line-height:1.6;color:#18181B;">
                <strong>PART ${p.part} - Questions ${qStart}–${qEnd}:</strong> Read the passage and choose the best answer (<strong>A, B, C, or D</strong>) for each question.
              </div>
            </div>

            ${isTestSubmitted ? `
              <div class="score-result-banner ${bannerTone}">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                  <span style="font-size:16px;font-weight:900;color:#18181B;">
                    🎯 Part ${p.part}: ${pState.score}/${pState.total} câu đúng (${scorePct}%)
                  </span>
                  <span class="vstep-band-pill ${partBand.tone}">
                    Quy đổi: ${partScore10.toFixed(1)}/10 - ${escapeHtml(partBand.code)}
                  </span>
                </div>
                ${testProg.isFullDone ? `
                  <div style="font-size:13.2px;font-weight:800;color:#166534;background:#FFFFFF;border:1.5px solid #16A34A;border-radius:7px;padding:7px 10px;margin-top:6px;">
                    🏆 Tổng toàn Đề ${escapeHtml(test.testNumber)}: ${testProg.correct}/${testProg.total} câu → <strong>${testProg.score10.toFixed(1)}/10 điểm VSTEP (${escapeHtml(testProg.band.label)})</strong>
                  </div>
                ` : ""}
              </div>
            ` : ""}

            <div>
              ${(p.questions || []).map(q => {
                const chosen = String(pState.answers[q.id] || "").toUpperCase();
                const evalRes = isTestSubmitted ? evaluateQuestion(q, chosen) : null;
                const rowCls = evalRes ? (evalRes.isCorrect ? "is-correct" : "is-wrong") : "";
                return `
                  <div class="matching-q-row ${rowCls}" id="q-card-${escapeHtml(q.id)}">
                    <div class="matching-q-text">
                      <span class="gap-num-badge" style="margin-right:6px;">${q.num}</span>
                      ${escapeHtml(q.statement)}
                      ${isTestSubmitted && q.qTypeLabel ? `<span class="qtype-mini-pill">${escapeHtml(q.qTypeLabel)}</span>` : ""}
                    </div>
                    <div class="mcq-options-list">
                      ${(q.options || []).map(opt => {
                        const isSel = chosen === opt.letter;
                        const isCorrectOpt = (q.accepted || [q.displayAnswer]).includes(opt.letter);
                        let optCls = "mcq-option-btn";
                        if (isTestSubmitted) {
                          optCls += " is-disabled";
                          if (isCorrectOpt) optCls += " is-correct-opt";
                          else if (isSel && !isCorrectOpt) optCls += " is-wrong-opt";
                        } else if (isSel) {
                          optCls += " selected";
                        }
                        return `
                          <div
                            role="button"
                            tabindex="${isTestSubmitted ? "-1" : "0"}"
                            class="${optCls}"
                            data-mcq-qid="${escapeHtml(q.id)}"
                            data-mcq-letter="${opt.letter}"
                            aria-disabled="${isTestSubmitted ? "true" : "false"}"
                          >
                            <span class="mcq-opt-letter">${opt.letter}</span>
                            <span class="mcq-opt-text">${escapeHtml(opt.text)}</span>
                          </div>
                        `;
                      }).join("")}
                    </div>
                    ${isTestSubmitted ? `
                      <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <span style="font-size:12.2px;font-weight:800;color:#15803D;">Đáp án chuẩn: ${escapeHtml(q.displayAnswer)}</span>
                        <button type="button" class="evidence-jump-btn" style="margin-top:0;" data-jump-evidence="${escapeHtml(q.evidenceSentenceId)}">
                          📍 Xem bằng chứng (${escapeHtml(q.location)})
                        </button>
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>

            <div class="submit-take-bar">
              ${!isTestSubmitted ? `
                <div class="vstep-submit-actions" style="width:100%;justify-content:space-between;">
                  <div style="font-size:12.8px;font-weight:700;color:${answerInfo.isComplete ? "#15803D" : "#52525B"};">
                    ${answerInfo.isComplete
                      ? `✓ Đã hoàn thành đủ ${answerInfo.totalAnswered}/${answerInfo.totalQuestions} câu ở cả 4 Part — sẵn sàng nộp bài!`
                      : `Tiến độ: ${answerInfo.totalAnswered}/${answerInfo.totalQuestions} câu (Làm đủ 4 Part để hiện nút nộp bài: ${answerInfo.missingParts.map(m => `Part ${m.part} còn ${m.missing}`).join(", ")})`}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    ${p.part < 4 && !answerInfo.isComplete ? `
                      <button type="button" class="nb-back-btn" id="btn-go-next-part-inline">
                        <span>Sang Part ${p.part + 1} →</span>
                      </button>
                    ` : ""}
                    ${answerInfo.isComplete ? `
                      <button type="button" class="submit-take-btn" id="btn-submit-full-test">
                        <span>✓ Nộp bài &amp; Xem đáp án (${answerInfo.totalAnswered}/${answerInfo.totalQuestions})</span>
                      </button>
                    ` : ""}
                  </div>
                </div>
              ` : `
                <div class="vstep-submit-actions">
                  <span style="font-size:13px;color:#15803D;font-weight:800;">
                    ✓ Đã ghi nhận kết quả bài làm — Chuyển qua lại các tab Part 1–4 ở cuối trang để xem đáp án và giải thích toàn bộ 40 câu.
                  </span>
                </div>
              `}
            </div>

            ${isTestSubmitted ? `
              <section class="guide-section">
                <div class="guide-section-header">
                  <h2 class="guide-section-title">Giải thích Đáp án &amp; Bằng chứng (Part ${p.part})</h2>
                </div>
                <div style="display:flex;flex-direction:column;gap:9px;">
                  ${(p.questions || []).map(q => {
                    const evalRes = evaluateQuestion(q, pState.answers[q.id] || "");
                    return `
                      <div class="q-explanation-box ${!evalRes.isCorrect ? "wrong-exp" : ""}">
                        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
                          <strong>
                            Câu ${q.num} → Đáp án: <span style="color:#15803D;">${escapeHtml(q.displayAnswer)}</span>
                            ${evalRes.isCorrect ? `<span style="color:#15803D;">(Bạn làm đúng ✓)</span>` : `<span style="color:#B91C1C;">(Bạn chọn: ${escapeHtml(pState.answers[q.id] || "Trống")})</span>`}
                          </strong>
                          <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;background:#F4F1EA;padding:2px 7px;border-radius:4px;">
                            ${escapeHtml(q.location)}
                          </span>
                        </div>
                        <div>${escapeHtml(q.explain || "Đối chiếu trực tiếp thông tin ở câu bằng chứng trong bài đọc.")}</div>
                        <button type="button" class="evidence-jump-btn" data-jump-evidence="${escapeHtml(q.evidenceSentenceId)}">
                          📍 Xem câu bằng chứng trong bài
                        </button>
                      </div>
                    `;
                  }).join("")}
                </div>
              </section>
            ` : ""}
          </div>
        </aside>
      </main>

      <nav class="practice-bottom-nav vstep-bottom-centered" aria-label="Điều hướng Part và đồng hồ">
        <div class="vstep-bottom-center-group">
          <div class="vstep-part-tabs" role="tablist" aria-label="Chọn Part">
            ${(test.parts || []).map(pt => {
              const ps = stu.passages[pt.id];
              const ansCnt = ps ? (pt.questions || []).filter(q => Boolean(ps.answers && ps.answers[q.id])).length : 0;
              const isDone = Boolean(ps && ps.submitted);
              const isAct = state.currentPartNum === pt.part;
              return `
                <button
                  type="button"
                  class="vstep-part-tab ${isAct ? "active" : ""} ${isDone ? "done" : ""}"
                  data-switch-part="${pt.part}"
                  title="Part ${pt.part}: ${escapeHtml(pt.title)}"
                >
                  <span>Part ${pt.part}</span>
                  <span class="vstep-part-tab-cnt">${isDone ? `${ps.score}/${ps.total}✓` : `${ansCnt}/10`}</span>
                </button>
              `;
            }).join("")}
          </div>

          <div class="vstep-bottom-timer-slot">
            <button
              type="button"
              class="vstep-timer-pill ${state.timerRunning && !isWarn ? "running" : ""} ${isWarn ? "warning" : ""}"
              id="btn-exam-timer"
              title="Bấm để Bắt đầu / Tạm dừng đồng hồ 60 phút"
            >
              <span>⏱</span>
              <span data-timer-text>${state.timerRemainingSec <= 0 ? "Hết giờ!" : formatTimerMMSS(state.timerRemainingSec)}</span>
            </button>
          </div>

          <div class="vstep-bottom-actions-right">
            <button type="button" class="btn-prev-q" id="btn-prev-part" ${p.part <= 1 ? "disabled" : ""}>
              ← Part trước
            </button>
            <button type="button" class="btn-next-q" id="btn-next-part">
              ${p.part < 4 ? `Sang Part ${p.part + 1} →` : "Về danh sách đề →"}
            </button>
          </div>
        </div>
      </nav>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 5: SIMPLE & VISUAL SYNONYM / PARAPHRASE HUB + FLASHCARD TRAINER
  // --------------------------------------------------------------------------
  function getFilteredParaphraseEntries() {
    const qNorm = normalizeSearchText(state.kwHubSearch.trim());

    return PARAPHRASE_BANK.filter(item => {
      if (state.kwHubFilter !== "all" && item.paraphraseKind !== state.kwHubFilter) return false;
      if (!qNorm) return true;
      const hay = normalizeSearchText(`${item.corePassage} ${item.coreAnswer} ${item.meaningVi}`);
      return hay.includes(qNorm);
    });
  }

  function renderSimpleParaphraseTableHtml(rows) {
    if (!rows || rows.length === 0) {
      return `
        <div class="para-empty-box">
          <div class="para-empty-title">Không tìm thấy cặp từ đồng nghĩa phù hợp</div>
          <p class="para-empty-desc">Thử xóa từ khóa tìm kiếm hoặc chuyển sang mục <strong>Tất cả</strong>.</p>
          <button type="button" class="nb-back-btn" id="btn-para-reset-empty">Xem tất cả (${PARAPHRASE_BANK.length} cặp)</button>
        </div>
      `;
    }

    return `
      <div class="vocab-table-wrap para-simple-wrap">
        <table class="vocab-table para-simple-table">
          <thead>
            <tr>
              <th style="width:36%;">Diễn đạt trong bài đọc</th>
              <th style="width:36%;">Diễn đạt đồng nghĩa (Đáp án / Câu hỏi)</th>
              <th style="width:28%;">Nghĩa tiếng Việt</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(item => `
              <tr>
                <td><span class="para-expr-src">${escapeHtml(item.corePassage)}</span></td>
                <td><span class="para-expr-ans">${escapeHtml(item.coreAnswer)}</span></td>
                <td><span class="para-expr-vi">${escapeHtml(item.meaningVi)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderKeywordHubView() {
    const counts = {
      all: PARAPHRASE_BANK.length,
      synonym: PARAPHRASE_BANK.filter(x => x.paraphraseKind === "synonym").length,
      phrase: PARAPHRASE_BANK.filter(x => x.paraphraseKind === "phrase").length,
      inference: PARAPHRASE_BANK.filter(x => x.paraphraseKind === "inference").length
    };

    const filtered = getFilteredParaphraseEntries();
    const total = filtered.length;
    const safeIdx = total > 0 ? ((state.kwHubCardIdx % total) + total) % total : 0;
    const mappedIdx = (Array.isArray(state.kwHubCardOrder) && state.kwHubCardOrder.length === total)
      ? state.kwHubCardOrder[safeIdx]
      : safeIdx;
    const cardItem = total > 0 ? (filtered[mappedIdx] || filtered[0]) : null;
    const rev = Boolean(state.kwHubCardReverse);

    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">VSTEP READING - VOCABULARY &amp; PARAPHRASE BANK</div>
            <h1 class="home-h1">BẢNG TỪ ĐỒNG NGHĨA &amp; PARAPHRASE (${counts.all} CẶP)</h1>
            <p class="home-desc">
              Học Reading không cần học hết từ vựng trong bài — chỉ cần nắm chắc các cách diễn đạt đồng nghĩa (paraphrase) giữa bài đọc và đáp án. Chuyển sang Flashcard để ôn thuộc nhanh!
            </p>
          </div>
          <button type="button" class="submit-take-btn" id="btn-toggle-kwhub-flashcard">
            ${state.kwHubFlashcardMode ? "📋 Xem dạng Bảng tổng hợp" : "🃏 Luyện Flashcard Đồng nghĩa"}
          </button>
        </div>

        <div class="para-toolbar-row">
          <div class="level-switch-group" style="flex-wrap:wrap;">
            <button type="button" class="level-switch-btn ${state.kwHubFilter === "all" ? "active" : ""}" data-kw-filter="all">Tất cả (${counts.all})</button>
            <button type="button" class="level-switch-btn ${state.kwHubFilter === "synonym" ? "active" : ""}" data-kw-filter="synonym">Từ đồng nghĩa (${counts.synonym})</button>
            <button type="button" class="level-switch-btn ${state.kwHubFilter === "phrase" ? "active" : ""}" data-kw-filter="phrase">Diễn đạt cụm từ (${counts.phrase})</button>
            <button type="button" class="level-switch-btn ${state.kwHubFilter === "inference" ? "active" : ""}" data-kw-filter="inference">Suy luận &amp; Sắc thái (${counts.inference})</button>
          </div>
          <input
            type="text"
            id="kwhub-search-input"
            class="form-input"
            style="width:260px;height:36px;"
            placeholder="Tìm từ, cụm từ hoặc nghĩa..."
            value="${escapeHtml(state.kwHubSearch)}"
          />
        </div>

        ${state.kwHubFlashcardMode ? (cardItem ? `
          <div style="max-width:660px;margin:18px auto;">
            <div class="para-fc-topbar">
              <div style="font-family:var(--font-mono);font-size:12.5px;font-weight:700;color:#71717A;">
                Thẻ ${safeIdx + 1} / ${total}
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="para-tool-chip ${rev ? "active" : ""}" id="btn-kwhub-reverse">
                  ⇄ ${rev ? "Đáp án → Bài đọc" : "Bài đọc → Đáp án"}
                </button>
                <button type="button" class="para-tool-chip ${state.kwHubCardOrder ? "active" : ""}" id="btn-kwhub-shuffle">
                  🔀 ${state.kwHubCardOrder ? "Đang trộn" : "Trộn thẻ"}
                </button>
              </div>
            </div>

            <div class="flashcard-stage" id="btn-flip-kwhub-card">
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:#71717A;">
                ${rev ? "Diễn đạt ở Đáp án / Câu hỏi (Bấm vào thẻ để lật)" : "Diễn đạt trong Bài đọc (Bấm vào thẻ để lật)"}
              </div>
              <div class="para-fc-expr ${rev ? "is-ans" : "is-src"}">“${escapeHtml(rev ? cardItem.coreAnswer : cardItem.corePassage)}”</div>
              ${state.kwHubCardFlipped ? `
                <div class="flashcard-back">
                  <div style="font-size:11.5px;font-weight:700;color:#71717A;text-transform:uppercase;">
                    ${rev ? "Diễn đạt tương đương trong Bài đọc" : "Từ đồng nghĩa / Paraphrase ở Đáp án"}
                  </div>
                  <div class="para-fc-expr ${rev ? "is-src" : "is-ans"}" style="margin:6px 0;">
                    ${escapeHtml(rev ? cardItem.corePassage : cardItem.coreAnswer)}
                  </div>
                  <div style="font-size:14.5px;font-weight:400;color:#3F3F46;">
                    Nghĩa: ${escapeHtml(cardItem.meaningVi)}
                  </div>
                </div>
              ` : `<div style="margin-top:14px;font-size:12.5px;color:#71717A;">👆 Thử nhớ cách diễn đạt đồng nghĩa rồi bấm vào thẻ để kiểm tra!</div>`}
            </div>

            <div style="display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="nb-back-btn" id="btn-kwhub-prev">← Thẻ trước</button>
              <button type="button" class="submit-take-btn" style="height:36px;" id="btn-kwhub-next">Thẻ tiếp theo →</button>
            </div>
          </div>
        ` : `
          <div class="para-empty-box">
            <div class="para-empty-title">Không có thẻ Flashcard nào trong mục này</div>
            <p class="para-empty-desc">Hãy chọn mục khác hoặc xóa từ khóa tìm kiếm để tiếp tục ôn tập.</p>
            <button type="button" class="nb-back-btn" id="btn-para-reset-empty">Xem tất cả (${counts.all} cặp)</button>
          </div>
        `) : renderSimpleParaphraseTableHtml(filtered)}
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 6: MY SUBMISSIONS HISTORY
  // --------------------------------------------------------------------------
  function renderSubmissionsView() {
    const stu = getActiveStudent();
    const fullList = TESTS.filter(t => stu.fullTests[t.id] && stu.fullTests[t.id].submitted)
      .map(t => ({ test: t, rec: stu.fullTests[t.id], cloud: cloudState.submissionsByKey[`${t.id}__full`] }))
      .sort((a, b) => new Date(b.rec.submittedAt || 0) - new Date(a.rec.submittedAt || 0));

    const qtList = QUESTION_TYPES.filter(qt => {
      const p = getQuestionTypeProgress(qt);
      return p.isDone;
    }).map(qt => {
      const rec = ensureQuestionTypeState(qt.id);
      const prog = getQuestionTypeProgress(qt);
      return { qt, rec, prog, cloud: cloudState.submissionsByKey[`qtype-${qt.id}__practice-4`] };
    }).sort((a, b) => new Date(b.rec.submittedAt || 0) - new Date(a.rec.submittedAt || 0));

    const partList = ALL_PASSAGES.filter(p => stu.passages[p.id] && stu.passages[p.id].submitted)
      .map(p => ({ p, st: stu.passages[p.id], cloud: cloudState.submissionsByKey[`${p.testId}__${p.id}`] }))
      .sort((a, b) => new Date(b.st.submittedAt || 0) - new Date(a.st.submittedAt || 0));

    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">VSTEP READING - LỊCH SỬ BÀI LÀM</div>
            <h1 class="home-h1">KẾT QUẢ &amp; TIẾN ĐỘ LUYỆN ĐỀ</h1>
            <p class="home-desc">
              Theo dõi toàn bộ điểm VSTEP 0–10, bài tập theo dạng đã nộp và nhận xét từ Giáo viên.
            </p>
          </div>
          <button type="button" class="top-pill-btn yellow" id="btn-export-student-json">
            📤 Xuất lịch sử (.json)
          </button>
        </div>

        ${fullList.length === 0 && qtList.length === 0 && partList.length === 0 ? `
          <div class="ej-history-empty">
            <p style="font-size:15.5px;font-weight:800;color:#18181B;margin-bottom:6px;">Bạn chưa hoàn thành bài đọc nào.</p>
            <p style="font-size:13.5px;margin-bottom:14px;">Chọn một trong 8 đề VSTEP Reading hoặc 8 dạng câu hỏi để bắt đầu luyện và ghi nhận kết quả!</p>
            <button type="button" class="submit-take-btn" data-sb-nav="home">Vào Bộ 8 Đề Reading →</button>
          </div>
        ` : `
          ${qtList.length > 0 ? `
            <h2 class="wr-history-group-title">🎯 Bài tập theo dạng câu hỏi đã nộp (${qtList.length}/${QUESTION_TYPES.length})</h2>
            <div class="ej-history-list" style="margin-bottom:22px;">
              ${qtList.map(({ qt, rec, prog, cloud }) => {
                const pct = prog.total ? Math.round((prog.correct / prog.total) * 100) : 0;
                const fb = cloud && cloud.teacher_feedback ? cloud.teacher_feedback.trim() : "";
                return `
                  <div class="ej-history-card">
                    <div class="ej-history-left">
                      <div class="ej-history-badges">
                        <span class="class-badge-pill">Dạng ${escapeHtml(qt.num)}</span>
                        <span class="vstep-band-pill ${pct >= 75 ? "c1" : pct >= 50 ? "b2" : "b1"}">${prog.correct}/${prog.total} câu đúng (${pct}%)</span>
                      </div>
                      <div class="ej-history-title">${escapeHtml(qt.name)}</div>
                      ${rec.submittedAt ? `<div class="ej-history-meta">Nộp lúc ${escapeHtml(formatDateTime(rec.submittedAt))}</div>` : ""}
                      ${fb ? `<div style="margin-top:6px;font-size:12.8px;color:#166534;background:#F0FDF4;border:1px solid #86EFAC;padding:6px 9px;border-radius:6px;">👨‍🏫 <strong>Nhận xét GV:</strong> ${escapeHtml(fb)}</div>` : ""}
                    </div>
                    <button type="button" class="nb-back-btn" data-open-qtype="${escapeHtml(qt.id)}">
                      Xem lại đáp án →
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}
          ${fullList.length > 0 ? `
            <h2 class="wr-history-group-title">🏆 Full Test đã hoàn thành (${fullList.length})</h2>
            <div class="ej-history-list" style="margin-bottom:22px;">
              ${fullList.map(({ test, rec, cloud }) => {
                const band = getVstepBand(rec.score10);
                const fb = cloud && cloud.teacher_feedback ? cloud.teacher_feedback.trim() : "";
                return `
                  <div class="ej-history-card">
                    <div class="ej-history-left">
                      <div class="ej-history-badges">
                        <span class="class-badge-pill">${escapeHtml(test.title)}</span>
                        <span class="vstep-band-pill ${band.tone}">${rec.score10.toFixed(1)}/10 - ${escapeHtml(band.code)}</span>
                        <span class="notif-item-tag">${rec.score}/${rec.total} câu</span>
                      </div>
                      <div class="ej-history-title">Full Test 40 câu — ${escapeHtml(band.label)}</div>
                      <div class="ej-history-meta">Nộp lúc ${escapeHtml(formatDateTime(rec.submittedAt))}</div>
                      ${fb ? `<div style="margin-top:6px;font-size:12.8px;color:#166534;background:#F0FDF4;border:1px solid #86EFAC;padding:6px 9px;border-radius:6px;">👨‍🏫 <strong>Nhận xét GV:</strong> ${escapeHtml(fb)}</div>` : ""}
                    </div>
                    <button type="button" class="nb-back-btn" data-open-test="${escapeHtml(test.id)}" data-open-part-num="1">
                      Xem lại &amp; Bằng chứng →
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}

          ${partList.length > 0 ? `
            <h2 class="wr-history-group-title">📖 Các Part đã chấm điểm (${partList.length}/${ALL_PASSAGES.length})</h2>
            <div class="ej-history-list">
              ${partList.map(({ p, st, cloud }) => {
                const pct = st.total ? Math.round((st.score / st.total) * 100) : 0;
                const s10 = computeVstepScore10(st.score, st.total);
                const band = getVstepBand(s10);
                const fb = cloud && cloud.teacher_feedback ? cloud.teacher_feedback.trim() : "";
                return `
                  <div class="ej-history-card">
                    <div class="ej-history-left">
                      <div class="ej-history-badges">
                        <span class="class-badge-pill">Đề ${escapeHtml(p.testNumber)} - Part ${p.part}</span>
                        <span class="vstep-band-pill ${band.tone}">${st.score}/${st.total} (${pct}%)</span>
                      </div>
                      <div class="ej-history-title">${escapeHtml(p.title)}</div>
                      <div class="ej-history-meta">Nộp lúc ${escapeHtml(formatDateTime(st.submittedAt))} - ${escapeHtml(p.badge)}</div>
                      ${fb ? `<div style="margin-top:6px;font-size:12.8px;color:#166534;background:#F0FDF4;border:1px solid #86EFAC;padding:6px 9px;border-radius:6px;">👨‍🏫 <strong>Nhận xét GV:</strong> ${escapeHtml(fb)}</div>` : ""}
                    </div>
                    <button type="button" class="nb-back-btn" data-open-test="${escapeHtml(p.testId)}" data-open-part-num="${p.part}">
                      Xem lại bài đọc →
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}
        `}
      </main>
    `;
  }

  function renderListeningSubmissionsView() {
    const lsQtList = LISTENING_QTYPES.map(lq => {
      const rec = ensureListeningPartState(lq.id);
      const prog = getListeningPartProgress(lq);
      const isDone = isListeningUnitCompleted(lq);
      const cloud = cloudState.submissionsByKey[`ls-qtype-${lq.id}__ls-practice`];
      return { unit: lq, rec, prog, isDone, cloud };
    }).filter(x => x.isDone || x.prog.checkedExCount > 0);

    const lsPartList = LISTENING_PARTS.map(lp => {
      const rec = ensureListeningPartState(lp.id);
      const prog = getListeningPartProgress(lp);
      const isDone = isListeningUnitCompleted(lp);
      const cloud = cloudState.submissionsByKey[`ls-part-${lp.id}__ls-practice`];
      return { unit: lp, rec, prog, isDone, cloud };
    }).filter(x => x.isDone || x.prog.checkedExCount > 0);

    return `
      <main class="home-container">
        <div class="home-header-block">
          <div>
            <div class="home-eyebrow">VSTEP LISTENING - LỊCH SỬ BÀI ĐÃ NỘP</div>
            <h1 class="home-h1">KẾT QUẢ &amp; TIẾN ĐỘ LUYỆN NGHE</h1>
            <p class="home-desc">
              Theo dõi toàn bộ bài tập 5 Dạng Câu Hỏi Listening và 3 Part theo format đề thi VSTEP đã làm.
            </p>
          </div>
          <button type="button" class="top-pill-btn yellow" id="btn-export-student-json">
            📤 Xuất lịch sử (.json)
          </button>
        </div>

        ${lsQtList.length === 0 && lsPartList.length === 0 ? `
          <div class="ej-history-empty">
            <p style="font-size:15.5px;font-weight:800;color:#18181B;margin-bottom:6px;">Bạn chưa hoàn thành bài luyện Listening nào.</p>
            <p style="font-size:13.5px;margin-bottom:14px;">Chọn một trong ${LISTENING_QTYPES.length} dạng câu hỏi Listening hoặc 3 Part luyện nghe để bắt đầu!</p>
            <button type="button" class="submit-take-btn" data-sb-nav="listening-qtypes">Vào luyện ${LISTENING_QTYPES.length} Dạng Listening →</button>
          </div>
        ` : `
          ${lsQtList.length > 0 ? `
            <h2 class="wr-history-group-title">🎯 5 Dạng Câu Hỏi Listening (${lsQtList.length}/${LISTENING_QTYPES.length})</h2>
            <div class="ej-history-list" style="margin-bottom:22px;">
              ${lsQtList.map(({ unit, rec, prog, isDone, cloud }) => {
                const pct = prog.totalQ ? Math.round((prog.correctQ / prog.totalQ) * 100) : 0;
                const fb = cloud && cloud.teacher_feedback ? cloud.teacher_feedback.trim() : "";
                return `
                  <div class="ej-history-card">
                    <div class="ej-history-left">
                      <div class="ej-history-badges">
                        <span class="class-badge-pill">Dạng ${escapeHtml(unit.num)}</span>
                        <span class="vstep-band-pill ${pct >= 75 ? "c1" : pct >= 50 ? "b2" : "b1"}">${prog.correctQ}/${prog.totalQ} câu đúng (${pct}%)</span>
                        <span class="notif-item-tag">${isDone ? "✓ Hoàn thành" : `${prog.checkedExCount}/${prog.totalEx} bài tập`}</span>
                      </div>
                      <div class="ej-history-title">${escapeHtml(unit.name)}</div>
                      ${rec.submittedAt ? `<div class="ej-history-meta">Cập nhật lúc ${escapeHtml(formatDateTime(rec.submittedAt))}</div>` : ""}
                      ${fb ? `<div style="margin-top:6px;font-size:12.8px;color:#166534;background:#F0FDF4;border:1px solid #86EFAC;padding:6px 9px;border-radius:6px;">👨‍🏫 <strong>Nhận xét GV:</strong> ${escapeHtml(fb)}</div>` : ""}
                    </div>
                    <button type="button" class="nb-back-btn" data-open-ls-qtype="${escapeHtml(unit.id)}">
                      Xem lại &amp; Nghe lại →
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}

          ${lsPartList.length > 0 ? `
            <h2 class="wr-history-group-title">🎧 3 Part Listening (${lsPartList.length}/${LISTENING_PARTS.length})</h2>
            <div class="ej-history-list">
              ${lsPartList.map(({ unit, rec, prog, isDone, cloud }) => {
                const pct = prog.totalQ ? Math.round((prog.correctQ / prog.totalQ) * 100) : 0;
                const fb = cloud && cloud.teacher_feedback ? cloud.teacher_feedback.trim() : "";
                return `
                  <div class="ej-history-card">
                    <div class="ej-history-left">
                      <div class="ej-history-badges">
                        <span class="class-badge-pill">${escapeHtml(unit.shortName)}</span>
                        <span class="vstep-band-pill ${pct >= 75 ? "c1" : pct >= 50 ? "b2" : "b1"}">${prog.correctQ}/${prog.totalQ} câu đúng (${pct}%)</span>
                        <span class="notif-item-tag">${isDone ? "✓ Hoàn thành" : `${prog.checkedExCount}/${prog.totalEx} bài tập`}</span>
                      </div>
                      <div class="ej-history-title">${escapeHtml(unit.name)}</div>
                      ${rec.submittedAt ? `<div class="ej-history-meta">Cập nhật lúc ${escapeHtml(formatDateTime(rec.submittedAt))}</div>` : ""}
                      ${fb ? `<div style="margin-top:6px;font-size:12.8px;color:#166534;background:#F0FDF4;border:1px solid #86EFAC;padding:6px 9px;border-radius:6px;">👨‍🏫 <strong>Nhận xét GV:</strong> ${escapeHtml(fb)}</div>` : ""}
                    </div>
                    <button type="button" class="nb-back-btn" data-open-ls-part="${escapeHtml(unit.id)}">
                      Xem lại &amp; Nghe lại →
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}
        `}
      </main>
    `;
  }

  // --------------------------------------------------------------------------
  // MODALS: VOCAB BANK + EDIT PROFILE (NAME & CLASS)
  // --------------------------------------------------------------------------
  function renderModalsHtml() {
    const stu = getActiveStudent();
    let html = "";

    if (state.vocabModalOpen) {
      const allWords = stu.savedVocab || [];
      const q = state.vocabSearchQuery.trim().toLowerCase();
      const filtered = q
        ? allWords.filter(v => `${v.word} ${v.meaning} ${v.topic}`.toLowerCase().includes(q))
        : allWords;
      const fcItem = filtered.length > 0 ? filtered[state.flashcardIndex % filtered.length] : null;

      html += `
        <div class="modal-backdrop" id="vocab-modal-backdrop">
          <div class="modal-panel" onclick="event.stopPropagation()">
            <div class="modal-header">
              <div>
                <h2 style="font-size:17px;font-weight:900;color:#18181B;">📚 Kho từ vựng của tôi (${allWords.length} mục)</h2>
                <p style="font-size:12.5px;color:#52525B;margin-top:2px;">Tìm kiếm từ đã lưu hoặc ôn nhanh bằng Flashcard.</p>
              </div>
              <button type="button" class="close-modal-btn" id="btn-close-vocab-modal">✕</button>
            </div>
            <div class="modal-body">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <div class="level-switch-group">
                  <button type="button" class="level-switch-btn ${state.vocabModalTab === "list" ? "active" : ""}" data-vocab-tab="list">📋 Danh sách từ</button>
                  <button type="button" class="level-switch-btn ${state.vocabModalTab === "flashcard" ? "active" : ""}" data-vocab-tab="flashcard">🃏 Flashcard</button>
                </div>
                <input type="text" id="vocab-search-input" class="form-input" style="height:35px;max-width:260px;" placeholder="Tìm từ đã lưu..." value="${escapeHtml(state.vocabSearchQuery)}" />
              </div>

              ${state.vocabModalTab === "flashcard" ? (fcItem ? `
                <div class="flashcard-stage" id="btn-flip-vocab-fc">
                  <div style="font-size:11px;font-weight:800;color:#71717A;text-transform:uppercase;">
                    Thẻ ${(state.flashcardIndex % filtered.length) + 1}/${filtered.length} - ${escapeHtml(fcItem.topic || "")}
                  </div>
                  <div class="flashcard-front">${escapeHtml(fcItem.word)}</div>
                  ${fcItem.ipa ? `<div style="font-family:var(--font-mono);font-size:13px;color:#71717A;">${escapeHtml(fcItem.ipa)}</div>` : ""}
                  ${state.flashcardFlipped ? `
                    <div class="flashcard-back">
                      <div style="font-size:18px;font-weight:900;color:#15803D;">${escapeHtml(fcItem.meaning)}</div>
                    </div>
                  ` : `<div style="margin-top:12px;font-size:12.5px;color:#71717A;">👆 Bấm vào thẻ để xem nghĩa</div>`}
                </div>
                <div style="display:flex;justify-content:center;gap:10px;">
                  <button type="button" class="nb-back-btn" id="btn-fc-prev">← Trước</button>
                  <button type="button" class="submit-take-btn" style="height:36px;" id="btn-fc-next">Tiếp →</button>
                </div>
              ` : `<p style="color:#71717A;">Chưa có từ vựng nào để ôn Flashcard.</p>`) : `
                <form id="add-custom-vocab-form" onsubmit="return false;" style="background:#FAF9F6;border:1.5px solid #E4E4E7;border-radius:8px;padding:12px 14px;margin-bottom:14px;">
                  <div style="font-size:12px;font-weight:800;text-transform:uppercase;margin-bottom:8px;">+ Tự thêm từ vựng mới</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
                    <input type="text" id="custom-vocab-word" class="form-input" style="height:34px;" placeholder="Từ tiếng Anh *" required />
                    <input type="text" id="custom-vocab-ipa" class="form-input" style="height:34px;" placeholder="IPA (tùy chọn)" />
                    <input type="text" id="custom-vocab-meaning" class="form-input" style="height:34px;" placeholder="Nghĩa tiếng Việt *" required />
                  </div>
                  <div style="display:flex;justify-content:flex-end;margin-top:8px;">
                    <button type="submit" class="top-pill-btn dark" style="height:34px;">+ Lưu từ</button>
                  </div>
                </form>
                <div class="vocab-table-wrap">
                  <table class="vocab-table">
                    <thead>
                      <tr><th>Từ / Cặp từ</th><th>Nghĩa</th><th>Nguồn</th><th style="width:55px;">Xóa</th></tr>
                    </thead>
                    <tbody>
                      ${filtered.length === 0 ? `<tr><td colspan="4" style="text-align:center;color:#71717A;padding:16px;">Kho từ vựng đang trống — hãy bấm "+ Lưu kho" trong các bài đọc!</td></tr>` : filtered.map(item => `
                        <tr>
                          <td>
                            <strong>${escapeHtml(item.word)}</strong>
                            ${item.ipa ? `<span class="vocab-ipa-line">${escapeHtml(item.ipa)}</span>` : ""}
                          </td>
                          <td>${escapeHtml(item.meaning)}</td>
                          <td style="font-size:12px;color:#52525B;">${escapeHtml(item.topic || "")}</td>
                          <td><button type="button" class="take-delete-btn" data-remove-saved-vocab="${escapeHtml(item.word)}">Xóa</button></td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    if (state.profileModalOpen) {
      const classList = (CLOUD && CLOUD.CLASS_LIST) || ["ONB204", "CB221", "CB212", "ONB102", "ONB104", "B210", "C1"];
      html += `
        <div class="modal-backdrop" id="profile-modal-backdrop">
          <div class="modal-panel" style="max-width:480px;" onclick="event.stopPropagation()">
            <div class="modal-header">
              <h2 style="font-size:16.5px;font-weight:900;color:#18181B;">Cập nhật Họ tên &amp; Lớp học</h2>
              <button type="button" class="close-modal-btn" id="btn-close-profile-modal">✕</button>
            </div>
            <div class="modal-body">
              ${cloudState.profileFormError ? `<div class="auth-msg-err">⚠️ ${escapeHtml(cloudState.profileFormError)}</div>` : ""}
              <form id="edit-profile-form" onsubmit="return false;">
                <div class="form-field">
                  <label class="form-label" for="inp-edit-fullname">Họ và tên đầy đủ *</label>
                  <input type="text" id="inp-edit-fullname" class="form-input" value="${escapeHtml(cloudState.profileFormName)}" required />
                </div>
                <div class="form-field" style="margin-bottom:16px;">
                  <label class="form-label">Chọn lớp học của bạn *</label>
                  <div class="class-select-grid">
                    ${classList.map(cls => `
                      <button type="button" class="class-option-btn ${cloudState.profileFormClass === cls ? "active" : ""}" data-setup-class="${cls}">Lớp ${cls}</button>
                    `).join("")}
                  </div>
                </div>
                <button type="submit" class="form-submit-btn" ${cloudState.profileSaving ? "disabled" : ""}>
                  ${cloudState.profileSaving ? "Đang cập nhật..." : "Lưu thay đổi →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    if (state.lockModal) {
      const lm = state.lockModal;
      html += `
        <div class="modal-backdrop" id="lock-modal-backdrop">
          <div class="modal-panel lock-modal-panel" onclick="event.stopPropagation()">
            <div class="modal-header lock-modal-header">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="lock-modal-ico">🔒</span>
                <h2 style="font-size:16.5px;font-weight:900;color:#18181B;">${escapeHtml(lm.title)}</h2>
              </div>
              <button type="button" class="close-modal-btn" id="btn-close-lock-modal">✕</button>
            </div>
            <div class="modal-body">
              <p class="lock-modal-desc">${escapeHtml(lm.message)}</p>
              ${lm.progressText ? `
                <div class="lock-modal-progress-box">
                  <div class="lock-modal-progress-text">${escapeHtml(lm.progressText)}</div>
                  <div class="prog-lock-bar-track">
                    <div class="prog-lock-bar-fill" style="width:${Math.max(0, Math.min(100, lm.progressPct || 0))}%;"></div>
                  </div>
                </div>
              ` : ""}
              <div class="lock-modal-actions">
                <button type="button" class="nb-back-btn" id="btn-cancel-lock-modal">Để sau</button>
                ${lm.ctaLabel ? `
                  <button type="button" class="submit-take-btn" id="btn-lock-modal-cta">${escapeHtml(lm.ctaLabel)}</button>
                ` : ""}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return html;
  }

  // --------------------------------------------------------------------------
  // MAIN RENDER & NAVIGATION
  // --------------------------------------------------------------------------
  function openTestPart(testId, partNum, focusEvidenceSentenceId) {
    const targetTest = TEST_BY_ID[testId] || TESTS[0];
    if (!targetTest) return;
    const lockInfo = getReadingTestLockInfo(targetTest);
    if (lockInfo.locked) {
      openLockModal(lockInfo);
      return;
    }
    if (state.view !== "practice") state.prevDashboardView = state.view;
    state.currentTestId = targetTest.id;
    state.currentPartNum = Number(partNum) || 1;
    state.activeEvidenceSentenceId = focusEvidenceSentenceId || "";
    state.mobileSidebarOpen = false;
    state.notifOpen = false;
    state.accountMenuOpen = false;
    state.searchOpen = false;
    state.view = "practice";
    resetExamTimerForTest(targetTest.id);
    renderApp(true);
    if (focusEvidenceSentenceId) {
      setTimeout(() => {
        const el = document.getElementById(`sent-${focusEvidenceSentenceId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    }
  }

  function renderApp(resetScrollPanes) {
    closeHighlightContextMenu();
    const root = document.getElementById("app");
    if (!root) return;

    if (!currentAccount) {
      root.innerHTML = renderAuthScreen();
      bindEvents();
      return;
    }

    if (cloudState.needsProfileSetup) {
      root.innerHTML = renderProfileSetupScreen();
      bindEvents();
      return;
    }

    const leftPane = document.querySelector(".left-pane, .ls-p3-pane-q");
    const rightPane = document.querySelector(".right-pane, .ls-p3-pane-tr");
    const sbNav = document.querySelector(".ej-sidebar-nav");
    const savedL = !resetScrollPanes && leftPane ? leftPane.scrollTop : 0;
    const savedR = !resetScrollPanes && rightPane ? rightPane.scrollTop : 0;
    const savedS = sbNav ? sbNav.scrollTop : 0;

    const isPractice = state.view === "practice";
    const isSkillsHub = state.view === "skills-hub";
    const isPart3Studio =
      (state.view === "listening-home" &&
        (state.currentListeningPartId === "part-1" || state.currentListeningPartId === "part-2" || state.currentListeningPartId === "part-3") &&
        !state.lsStudioTheoryByPart[state.currentListeningPartId]) ||
      (state.view === "listening-qtypes" &&
        Boolean(state.currentListeningQtId && LS_QT_BY_ID[state.currentListeningQtId]) &&
        !state.lsStudioTheoryByPart[state.currentListeningQtId]);
    const layoutClasses = [
      "app-layout",
      state.sidebarCollapsed ? "sidebar-collapsed" : "",
      state.mobileSidebarOpen ? "mobile-sidebar-open" : "",
      isPractice ? "focus-lesson-mode split-tab-active" : "",
      isPart3Studio ? "split-tab-active ls-p3-studio-mode" : "",
      isSkillsHub ? "skills-hub-mode" : ""
    ].filter(Boolean).join(" ");

    let bodyHtml = "";
    if (isPractice) bodyHtml = renderPracticeView();
    else if (isSkillsHub) bodyHtml = renderSkillsHubView();
    else if (state.view === "listening-qtypes") bodyHtml = renderListeningQuestionTypesView();
    else if (state.view === "listening-home") bodyHtml = renderListeningHomeView();
    else if (state.view === "listening-submissions") bodyHtml = renderListeningSubmissionsView();
    else if (state.view === "question-types") bodyHtml = renderQuestionTypesView();
    else if (state.view === "theory") bodyHtml = renderTheoryView();
    else if (state.view === "keyword-hub") bodyHtml = renderKeywordHubView();
    else if (state.view === "my-submissions") bodyHtml = renderSubmissionsView();
    else bodyHtml = renderHomeView();

    root.innerHTML = `
      <div class="${layoutClasses}" id="main-app-layout">
        ${renderSidebarHtml()}
        <div class="ej-main-shell">
          ${renderTopbarHtml()}
          ${bodyHtml}
        </div>
      </div>
      ${renderModalsHtml()}
    `;

    const nextL = document.querySelector(".left-pane, .ls-p3-pane-q");
    const nextR = document.querySelector(".right-pane, .ls-p3-pane-tr");
    const nextS = document.querySelector(".ej-sidebar-nav");
    if (nextL) nextL.scrollTop = savedL;
    if (nextR) nextR.scrollTop = savedR;
    if (nextS) nextS.scrollTop = savedS;

    bindEvents();
    applyPageHighlights(root);
  }

  function exportStudentJson() {
    const stu = getActiveStudent();
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "VSTEP Reading Studio",
      account: currentAccount,
      student: stu
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vstep-reading-${(currentAccount ? currentAccount.name : "hocvien").toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // --------------------------------------------------------------------------
  // EVENT BINDING
  // --------------------------------------------------------------------------
  function bindEvents() {
    const stu = getActiveStudent();

    // Auth Screen handlers
    const btnTabLogin = document.getElementById("btn-tab-login");
    if (btnTabLogin) btnTabLogin.onclick = () => { state.authMode = "login"; state.authError = ""; renderApp(); };
    const btnTabReg = document.getElementById("btn-tab-register");
    if (btnTabReg) btnTabReg.onclick = () => { state.authMode = "register"; state.authError = ""; renderApp(); };

    document.querySelectorAll("[data-reg-class]").forEach(btn => {
      btn.onclick = () => {
        cloudState.regSelectedClass = btn.getAttribute("data-reg-class");
        document.querySelectorAll("[data-reg-class]").forEach(b => b.classList.toggle("active", b === btn));
      };
    });

    document.querySelectorAll("[data-setup-class]").forEach(btn => {
      btn.onclick = () => {
        cloudState.profileFormClass = btn.getAttribute("data-setup-class");
        document.querySelectorAll("[data-setup-class]").forEach(b => b.classList.toggle("active", b === btn));
      };
    });

    const btnGoogleLogin = document.getElementById("btn-google-login");
    if (btnGoogleLogin) {
      btnGoogleLogin.onclick = async () => {
        if (!CLOUD) return;
        state.authError = "";
        state.authInfo = "";
        state.authLoading = true;
        renderApp();
        const { error } = await CLOUD.signInWithGoogle();
        if (error) {
          state.authLoading = false;
          state.authError = "Không thể mở đăng nhập Google: " + (error.message || "Lỗi kết nối");
          renderApp();
        }
      };
    }

    const authForm = document.getElementById("auth-form");
    if (authForm) {
      authForm.onsubmit = async e => {
        e.preventDefault();
        const client = CLOUD ? CLOUD.getClient() : null;
        if (!client) {
          state.authError = "Chưa cấu hình kết nối Supabase.";
          renderApp();
          return;
        }
        const nameEl = document.getElementById("inp-auth-name");
        const email = (document.getElementById("inp-auth-email").value || "").trim().toLowerCase();
        const password = (document.getElementById("inp-auth-pass").value || "").trim();
        const name = (nameEl ? nameEl.value : "").trim();
        const chosenClass = cloudState.regSelectedClass || CLOUD.CLASS_LIST[0];

        if (!email || !password) {
          state.authError = "Vui lòng nhập đầy đủ Email và Mật khẩu.";
          renderApp();
          return;
        }

        state.authLoading = true;
        state.authError = "";
        state.authInfo = "";
        renderApp();

        if (state.authMode === "register") {
          if (!name) {
            state.authLoading = false;
            state.authError = "Vui lòng nhập đầy đủ họ và tên của bạn.";
            renderApp();
            return;
          }
          if (password.length < 6) {
            state.authLoading = false;
            state.authError = "Mật khẩu cần tối thiểu 6 ký tự.";
            renderApp();
            return;
          }
          const { data, error } = await client.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: CLOUD.formatStoredFullName(name, chosenClass),
                class_name: chosenClass
              },
              emailRedirectTo: CLOUD.getRedirectUrl()
            }
          });
          state.authLoading = false;
          if (error) {
            state.authError = error.message || "Không thể tạo tài khoản.";
            renderApp();
            return;
          }
          if (data && data.session && data.user) {
            await loadCloudAccount(data.user);
          } else {
            state.authInfo = "Đăng ký thành công! Vui lòng kiểm tra Email để xác nhận tài khoản, hoặc dùng 'Tiếp tục với Google'.";
            state.authMode = "login";
            renderApp();
          }
        } else {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          state.authLoading = false;
          if (error) {
            state.authError = "Email hoặc mật khẩu chưa đúng (hoặc tài khoản chưa xác nhận email).";
            renderApp();
            return;
          }
          if (data && data.user) {
            await loadCloudAccount(data.user);
          }
        }
      };
    }

    // Mandatory Profile Setup & Edit Profile Form handler (same Supabase profiles table as VSTEP Writing)
    async function saveProfileForm(inputId, closeModalOnDone) {
      const client = CLOUD ? CLOUD.getClient() : null;
      if (!currentAccount) return;
      const nameInp = document.getElementById(inputId);
      const cleanName = (nameInp ? nameInp.value : cloudState.profileFormName).trim();
      const chosenClass = String(cloudState.profileFormClass || "").trim().toUpperCase();
      cloudState.profileFormName = cleanName;
      if (!cleanName) {
        cloudState.profileFormError = "Vui lòng nhập đầy đủ họ và tên của bạn.";
        renderApp();
        return;
      }
      if (!CLOUD || !CLOUD.CLASS_LIST.includes(chosenClass)) {
        cloudState.profileFormError = "Vui lòng chọn lớp học của bạn.";
        renderApp();
        return;
      }
      const storedFullName = CLOUD.formatStoredFullName(cleanName, chosenClass);
      cloudState.profileSaving = true;
      cloudState.profileFormError = "";
      renderApp();

      if (client && !state.localPreviewMode) {
        const { error: profErr } = await client.from("profiles").upsert(
          {
            id: currentAccount.id,
            email: currentAccount.email,
            full_name: storedFullName,
            last_active_at: new Date().toISOString()
          },
          { onConflict: "id" }
        );
        if (profErr) {
          cloudState.profileSaving = false;
          cloudState.profileFormError = "Không lưu được thông tin: " + profErr.message;
          renderApp();
          return;
        }
        try {
          await client.auth.updateUser({ data: { full_name: storedFullName, class_name: chosenClass } });
        } catch (err) {}
      }

      cloudState.profileSaving = false;
      currentAccount.name = cleanName;
      currentAccount.className = chosenClass;
      cloudState.needsProfileSetup = false;
      if (closeModalOnDone) state.profileModalOpen = false;
      if (state.view === "practice" && getReadingTestLockInfo(state.currentTestId).locked) {
        stopExamTimer();
        state.view = "home";
      }
      if (state.view === "listening-home" && state.currentListeningPartId && getListeningPartLockInfo(state.currentListeningPartId).locked) {
        stopAllListeningAudio();
        state.currentListeningPartId = "";
      }
      store.profile.name = cleanName;
      persist();
      renderApp();
    }

    const profileSetupForm = document.getElementById("profile-setup-form");
    if (profileSetupForm) {
      profileSetupForm.onsubmit = e => { e.preventDefault(); saveProfileForm("inp-setup-fullname", false); };
    }
    const editProfileForm = document.getElementById("edit-profile-form");
    if (editProfileForm) {
      editProfileForm.onsubmit = e => { e.preventDefault(); saveProfileForm("inp-edit-fullname", true); };
    }

    // Navigation
    document.querySelectorAll("[data-sb-nav]").forEach(btn => {
      btn.onclick = () => {
        const target = btn.getAttribute("data-sb-nav") || "home";
        if (target !== "listening-home" && target !== "listening-qtypes") stopAllListeningAudio();
        state.view = target;
        state.prevDashboardView = target;
        if (target === "question-types") state.currentQuestionTypeId = "";
        if (target === "listening-home") state.currentListeningPartId = "";
        if (target === "listening-qtypes") state.currentListeningQtId = "";
        if (target === "listening-home" || target === "listening-qtypes") state.sbLsSkillCollapsed = false;
        if (target === "home" || target === "question-types") state.sbRdSkillCollapsed = false;
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        renderApp(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    // Listening Sidebar Skill Accordion & Navigation
    const btnSbLsSkillAcc = document.getElementById("btn-sb-ls-skill-acc");
    if (btnSbLsSkillAcc) btnSbLsSkillAcc.onclick = e => { e.stopPropagation(); state.sbLsSkillCollapsed = !state.sbLsSkillCollapsed; renderApp(); };

    document.querySelectorAll("[data-open-ls-qtype]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const qtId = btn.getAttribute("data-open-ls-qtype") || "";
        if (!LS_QT_BY_ID[qtId]) return;
        stopAllListeningAudio();
        state.view = "listening-qtypes";
        state.currentListeningQtId = qtId;
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        renderApp(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    document.querySelectorAll("[data-open-ls-part]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const partId = btn.getAttribute("data-open-ls-part") || "";
        if (!LS_PART_BY_ID[partId]) return;
        const lockInfo = getListeningPartLockInfo(partId);
        if (lockInfo.locked) {
          openLockModal(lockInfo);
          return;
        }
        stopAllListeningAudio();
        state.view = "listening-home";
        state.currentListeningPartId = partId;
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        renderApp(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    const activeListeningUnit = (state.view === "listening-home" && state.currentListeningPartId && LS_PART_BY_ID[state.currentListeningPartId])
      ? LS_PART_BY_ID[state.currentListeningPartId]
      : (state.view === "listening-qtypes" && state.currentListeningQtId && LS_QT_BY_ID[state.currentListeningQtId])
        ? LS_QT_BY_ID[state.currentListeningQtId]
        : null;

    if (activeListeningUnit) {
      const activePart = activeListeningUnit;
      const lsRec = ensureListeningPartState(activePart.id);
      const allItems = [...(activePart.examples || []), ...(activePart.exercises || [])]
        .flatMap(x => Array.isArray(x.tracks) ? [x, ...x.tracks] : [x]);

      const syncActiveScriptRow = (itemId, currentSec, forceIdx) => {
        const box = document.querySelector(`[data-ls-p3-script-box="${CSS.escape(itemId)}"]`);
        if (!box) return;
        const rows = box.querySelectorAll(".ls-p3-script-row");
        let activeIdx = typeof forceIdx === "number" ? forceIdx : -1;
        if (activeIdx < 0 && typeof currentSec === "number") {
          rows.forEach((row, i) => {
            const rawT = row.getAttribute("data-ls-turn-time");
            if (rawT === "" || rawT === null) return;
            const tVal = Number(rawT);
            if (isFinite(tVal) && currentSec + 0.15 >= tVal) activeIdx = i;
          });
        }
        rows.forEach((row, i) => {
          row.classList.toggle("is-playing-row", i === activeIdx);
        });
      };

      const syncPlayerDom = itemId => {
        const aud = listeningAudioMap[itemId];
        if (!aud) return;
        const escId = CSS.escape(itemId);
        const playBtn = document.querySelector(`[data-ls-play="${escId}"]`);
        const track = document.querySelector(`[data-ls-seek-track="${escId}"]`);
        const fill = document.querySelector(`[data-ls-seek-fill="${escId}"]`);
        const thumb = document.querySelector(`[data-ls-seek-thumb="${escId}"]`);
        const timeEl = document.querySelector(`[data-ls-time="${escId}"]`);
        const isPlaying = !aud.paused && !aud.ended;
        if (playBtn) {
          playBtn.classList.toggle("playing", isPlaying);
          playBtn.textContent = playBtn.getAttribute("data-ls-compact-play")
            ? (isPlaying ? "⏸" : "▶")
            : (isPlaying ? "⏸ Tạm dừng" : "▶ Nghe audio");
        }
        const dur = isFinite(aud.duration) && aud.duration > 0 ? aud.duration : 0;
        const cur = aud.currentTime || 0;
        const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
        if (fill) fill.style.width = `${pct}%`;
        if (thumb) thumb.style.left = `${pct}%`;
        if (track) track.setAttribute("aria-valuenow", String(Math.round(pct * 10) / 10));
        if (timeEl) {
          const fallbackDur = (allItems.find(x => x.id === itemId) || {}).durationLabel || "0:00";
          timeEl.textContent = `${formatAudioTime(cur)} / ${dur > 0 ? formatAudioTime(dur) : fallbackDur}`;
        }
        syncActiveScriptRow(itemId, isPlaying || cur > 0 ? cur : -1);
      };

      // Attach listeners for every rendered audio player
      document.querySelectorAll("[data-ls-player]").forEach(bar => {
        const itemId = bar.getAttribute("data-ls-player");
        const url = bar.getAttribute("data-ls-audio-url");
        if (!itemId || !url) return;
        const aud = getListeningAudio(itemId, url);
        if (!aud) return;
        aud.playbackRate = 1;
        aud.ontimeupdate = () => syncPlayerDom(itemId);
        aud.onloadedmetadata = () => syncPlayerDom(itemId);
        aud.onended = () => syncPlayerDom(itemId);
        aud.onpause = () => syncPlayerDom(itemId);
        aud.onplay = () => syncPlayerDom(itemId);
        syncPlayerDom(itemId);
      });

      document.querySelectorAll("[data-ls-play]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-play");
          const url = btn.getAttribute("data-ls-url");
          const aud = getListeningAudio(itemId, url);
          if (!aud) return;
          if (aud.paused || aud.ended) {
            stopAllListeningAudio(itemId);
            if (aud.ended) aud.currentTime = 0;
            aud.playbackRate = 1;
            activeListeningAudioId = itemId;
            aud.play().catch(() => {});
          } else {
            aud.pause();
          }
          syncPlayerDom(itemId);
        };
      });

      // Click & drag directly anywhere on the audio bar to seek
      document.querySelectorAll("[data-ls-seek-track]").forEach(track => {
        const itemId = track.getAttribute("data-ls-seek-track");
        const applySeekRatio = ratio => {
          const bar = document.querySelector(`[data-ls-player="${CSS.escape(itemId)}"]`);
          const url = bar ? bar.getAttribute("data-ls-audio-url") : "";
          const aud = getListeningAudio(itemId, url);
          if (!aud) return;

          const clamped = Math.max(0, Math.min(1, ratio));
          const pct = clamped * 100;
          const escId = CSS.escape(itemId);
          const fill = document.querySelector(`[data-ls-seek-fill="${escId}"]`);
          const thumb = document.querySelector(`[data-ls-seek-thumb="${escId}"]`);
          const timeEl = document.querySelector(`[data-ls-time="${escId}"]`);
          if (fill) fill.style.width = `${pct}%`;
          if (thumb) thumb.style.left = `${pct}%`;
          track.setAttribute("aria-valuenow", String(Math.round(pct * 10) / 10));

          const dur = isFinite(aud.duration) && aud.duration > 0 ? aud.duration : 0;
          const targetSec = dur > 0 ? clamped * dur : 0;
          if (timeEl && dur > 0) {
            timeEl.textContent = `${formatAudioTime(targetSec)} / ${formatAudioTime(dur)}`;
          }

          if (dur > 0 && isAudioSeekableTo(aud, targetSec)) {
            aud._pendingSeekRatio = null;
            aud.currentTime = targetSec;
            syncPlayerDom(itemId);
          } else {
            // Upgrade to local Blob URL so seeking works even on static servers without HTTP Range support
            aud._pendingSeekRatio = clamped;
            ensureSeekableListeningAudio(itemId, aud, url, readyAud => {
              const d = isFinite(readyAud.duration) && readyAud.duration > 0 ? readyAud.duration : 0;
              if (typeof readyAud._pendingSeekRatio === "number" && d > 0) {
                readyAud.currentTime = readyAud._pendingSeekRatio * d;
                readyAud._pendingSeekRatio = null;
              }
              syncPlayerDom(itemId);
            });
          }
        };

        const seekAtClientX = clientX => {
          const rect = track.getBoundingClientRect();
          if (!rect.width) return;
          applySeekRatio((clientX - rect.left) / rect.width);
        };

        let isSeeking = false;
        track.onpointerdown = e => {
          isSeeking = true;
          track.classList.add("seeking");
          if (track.setPointerCapture) {
            try { track.setPointerCapture(e.pointerId); } catch (err) {}
          }
          seekAtClientX(e.clientX);
        };
        track.onpointermove = e => {
          if (!isSeeking) return;
          seekAtClientX(e.clientX);
        };
        const endSeek = e => {
          if (!isSeeking) return;
          isSeeking = false;
          track.classList.remove("seeking");
          if (track.releasePointerCapture) {
            try { track.releasePointerCapture(e.pointerId); } catch (err) {}
          }
        };
        track.onpointerup = endSeek;
        track.onpointercancel = endSeek;

        track.onkeydown = e => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          const bar = document.querySelector(`[data-ls-player="${CSS.escape(itemId)}"]`);
          const url = bar ? bar.getAttribute("data-ls-audio-url") : "";
          const aud = getListeningAudio(itemId, url);
          if (!aud || !isFinite(aud.duration) || aud.duration <= 0) return;
          const delta = e.key === "ArrowRight" ? 3 : -3;
          const nextSec = Math.max(0, Math.min(aud.duration, (aud.currentTime || 0) + delta));
          applySeekRatio(nextSec / aud.duration);
        };
      });

      document.querySelectorAll("[data-ls-toggle-transcript]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-toggle-transcript");
          const currentlyOpen = state.lsTranscriptOpen[itemId] !== false;
          state.lsTranscriptOpen[itemId] = !currentlyOpen;
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-toggle-transmode]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-toggle-transmode");
          state.lsTranslateMode[itemId] = !state.lsTranslateMode[itemId];
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-toggle-transall]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-toggle-transall");
          const item = allItems.find(x => x.id === itemId);
          if (!item) return;
          const sIds = (item.transcript || []).map(s => s.id);
          const allOpen = sIds.length > 0 && sIds.every(id => Boolean(state.lsRevealedSents[id]));
          sIds.forEach(id => { state.lsRevealedSents[id] = !allOpen; });
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-transcript-item]").forEach(box => {
        box.onclick = e => {
          const itemId = box.getAttribute("data-ls-transcript-item");
          if (!itemId || !state.lsTranslateMode[itemId]) return;
          const sentEl = e.target && e.target.closest ? e.target.closest("[data-ls-sent-id]") : null;
          if (!sentEl) return;
          const sid = sentEl.getAttribute("data-ls-sent-id");
          if (!sid) return;
          state.lsRevealedSents[sid] = !state.lsRevealedSents[sid];
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-p1-track-set]").forEach(btn => {
        btn.onclick = () => {
          const setId = btn.getAttribute("data-ls-p1-track-set");
          const idx = parseInt(btn.getAttribute("data-ls-p1-track-idx") || "0", 10);
          if (!setId || isNaN(idx) || state.lsPart1TrackBySet[setId] === idx) return;
          stopAllListeningAudio();
          state.lsPart1TrackBySet[setId] = idx;
          renderApp(true);
        };
      });

      document.querySelectorAll("[data-ls-p3-select-item]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-p3-select-item");
          if (!itemId || itemId === state.lsStudioItemByPart[activePart.id]) return;
          stopAllListeningAudio();
          state.lsStudioItemByPart[activePart.id] = itemId;
          state.lsStudioTheoryByPart[activePart.id] = false;
          renderApp(true);
        };
      });

      document.querySelectorAll("[data-ls-p3-theory-toggle]").forEach(btn => {
        btn.onclick = () => {
          stopAllListeningAudio();
          state.lsStudioTheoryByPart[activePart.id] = btn.getAttribute("data-ls-p3-theory-toggle") === "1";
          renderApp(true);
        };
      });

      document.querySelectorAll("[data-ls-p3-toggle-body]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-p3-toggle-body");
          if (!itemId) return;
          const nextOpen = state.lsTranscriptOpen[itemId] === false;
          state.lsTranscriptOpen[itemId] = nextOpen;
          btn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
          btn.setAttribute("title", nextOpen ? "Bấm để ẩn transcript" : "Bấm để hiện transcript");
          const panel = btn.closest("[data-ls-p3-tr-panel]");
          if (panel) panel.classList.toggle("is-collapsed", !nextOpen);
        };
      });

      document.querySelectorAll("[data-ls-p3-teacher-unlock]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-p3-teacher-unlock");
          if (!itemId) return;
          state.lsTranscriptOpen[itemId] = true;
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-seek-item]").forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const itemId = btn.getAttribute("data-ls-seek-item");
          const url = btn.getAttribute("data-ls-seek-url");
          const rawT = btn.getAttribute("data-ls-seek-time");
          const rowIdx = parseInt(btn.getAttribute("data-ls-seek-row") || "-1", 10);
          if (!itemId || !url || rawT === "" || rawT === null) return;
          const targetSec = Math.max(0, Number(rawT));
          if (!isFinite(targetSec)) return;
          const aud = getListeningAudio(itemId, url);
          if (!aud) return;

          stopAllListeningAudio(itemId);
          aud.playbackRate = 1;
          activeListeningAudioId = itemId;

          const playFromTarget = a => {
            const dur = isFinite(a.duration) && a.duration > 0 ? a.duration : 0;
            try {
              a.currentTime = dur > 0 ? Math.min(targetSec, Math.max(0, dur - 0.1)) : targetSec;
            } catch (err) {}
            if (rowIdx >= 0) syncActiveScriptRow(itemId, targetSec, rowIdx);
            a.play().catch(() => {});
            syncPlayerDom(itemId);
          };

          if (isAudioSeekableTo(aud, targetSec)) {
            playFromTarget(aud);
          } else {
            ensureSeekableListeningAudio(itemId, aud, url, playFromTarget);
          }
        };
      });

      document.querySelectorAll("[data-ls-p3-script-box]").forEach(box => {
        box.onclick = e => {
          const sentEl = e.target && e.target.closest ? e.target.closest("[data-ls-p3-sent-key]") : null;
          if (!sentEl || hasActiveSelectionInside(sentEl)) return;
          const key = sentEl.getAttribute("data-ls-p3-sent-key");
          if (!key) return;
          const next = !state.lsRevealedSents[key];
          state.lsRevealedSents[key] = next;
          sentEl.classList.toggle("is-translated", next);
        };
      });

      document.querySelectorAll("[data-ls-ex-qid]").forEach(btn => {
        const trigger = () => {
          if (btn.getAttribute("aria-disabled") === "true") return;
          if (hasActiveSelectionInside(btn)) return;
          const qId = btn.getAttribute("data-ls-ex-qid");
          const letter = btn.getAttribute("data-ls-ex-letter");
          state.lsExampleSelections[qId] = state.lsExampleSelections[qId] === letter ? "" : letter;
          renderApp();
        };
        btn.onclick = trigger;
        btn.onkeydown = e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
        };
      });

      function syncListeningItemToCloud(unit, ex, kind) {
        if (!unit || !ex) return;
        const qList = ex.questions || [];
        const answersMap = kind === "example" ? state.lsExampleSelections : ensureListeningPartState(unit.id).answers;
        const itemAnswers = {};
        let score = 0;
        qList.forEach(q => {
          const picked = String((answersMap && answersMap[q.id]) || "").toUpperCase();
          if (picked) itemAnswers[q.id] = picked;
          if (picked === String(q.answer || "").toUpperCase()) score++;
        });
        const total = qList.length;
        const score10 = computeVstepScore10(score, total || 1);
        const band = getVstepBand(score10);
        const isLsQt = Boolean(LS_QT_BY_ID[unit.id]);
        const list = kind === "example" ? (unit.examples || []) : (unit.exercises || []);
        const idx = list.findIndex(x => x.id === ex.id);
        const shortTag = `${kind === "example" ? "VD" : "BT"} ${idx >= 0 ? idx + 1 : ""}`.trim();
        syncSubmissionToCloud({
          testId: isLsQt ? `ls-qtype-${unit.id}` : `ls-part-${unit.id}`,
          testTitle: isLsQt
            ? `Listening Dạng ${unit.num}: ${unit.shortName}`
            : `Listening ${unit.shortName}`,
          partId: `ls-item-${ex.id}`,
          partTitle: `${shortTag}: ${ex.title || ex.id}`,
          score,
          total,
          score10,
          vstepBand: band.code,
          answers: itemAnswers,
          partScores: { item: { id: ex.id, kind, score, total } }
        });
      }

      document.querySelectorAll("[data-ls-check-example]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-check-example");
          state.lsExampleAnalysisOpen[itemId] = true;
          state.lsTranscriptOpen[itemId] = true;
          const ex = (activePart.examples || []).find(x => x.id === itemId);
          if (ex) syncListeningItemToCloud(activePart, ex, "example");
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-retry-example]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-ls-retry-example");
          const ex = (activePart.examples || []).find(x => x.id === itemId);
          if (ex) {
            (ex.questions || []).forEach(q => { delete state.lsExampleSelections[q.id]; });
            (ex.tracks || []).forEach(t => { delete state.lsTranscriptOpen[t.id]; });
          }
          delete state.lsExampleAnalysisOpen[itemId];
          delete state.lsTranscriptOpen[itemId];
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-pr-qid]").forEach(btn => {
        const trigger = () => {
          if (btn.getAttribute("aria-disabled") === "true") return;
          if (hasActiveSelectionInside(btn)) return;
          const qId = btn.getAttribute("data-ls-pr-qid");
          const letter = btn.getAttribute("data-ls-pr-letter");
          lsRec.answers[qId] = letter;
          persist();
          renderApp();
        };
        btn.onclick = trigger;
        btn.onkeydown = e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
        };
      });

      document.querySelectorAll("[data-ls-check-ex]").forEach(btn => {
        btn.onclick = () => {
          const exId = btn.getAttribute("data-ls-check-ex");
          lsRec.checkedEx[exId] = true;
          state.lsTranscriptOpen[exId] = true;
          const ex = (activePart.exercises || []).find(x => x.id === exId);
          if (ex) syncListeningItemToCloud(activePart, ex, "exercise");
          const unitProg = getListeningPartProgress(activePart);
          if (unitProg.isDone) {
            lsRec.submitted = true;
            lsRec.submittedAt = new Date().toISOString();
            stu.completedListeningIds[activePart.id] = true;
            const isLsQt = Boolean(LS_QT_BY_ID[activePart.id]);
            const score10 = computeVstepScore10(unitProg.correctQ, unitProg.totalQ || 1);
            const band = getVstepBand(score10);
            syncSubmissionToCloud({
              testId: isLsQt ? `ls-qtype-${activePart.id}` : `ls-part-${activePart.id}`,
              testTitle: isLsQt
                ? `Listening Dạng ${activePart.num}: ${activePart.shortName}`
                : `Listening ${activePart.shortName}`,
              partId: "ls-practice",
              partTitle: `${unitProg.totalEx} Bài tập Listening`,
              score: unitProg.correctQ,
              total: unitProg.totalQ,
              score10,
              vstepBand: band.code,
              answers: { ...lsRec.answers },
              partScores: { practice: { score: unitProg.correctQ, total: unitProg.totalQ } }
            });
          }
          persist();
          renderApp();
        };
      });

      document.querySelectorAll("[data-ls-retry-ex]").forEach(btn => {
        btn.onclick = () => {
          const exId = btn.getAttribute("data-ls-retry-ex");
          const ex = (activePart.exercises || []).find(x => x.id === exId);
          if (ex) {
            (ex.questions || []).forEach(q => { delete lsRec.answers[q.id]; });
            (ex.tracks || []).forEach(t => { delete state.lsTranscriptOpen[t.id]; });
          }
          delete lsRec.checkedEx[exId];
          lsRec.submitted = false;
          state.lsTranscriptOpen[exId] = false;
          persist();
          renderApp();
        };
      });
    }

    document.querySelectorAll("[data-open-qtype]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const qtId = btn.getAttribute("data-open-qtype") || "";
        if (!QT_BY_ID[qtId]) return;
        state.view = "question-types";
        state.prevDashboardView = "question-types";
        state.currentQuestionTypeId = qtId;
        state.mobileSidebarOpen = false;
        state.notifOpen = false;
        state.accountMenuOpen = false;
        renderApp(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    ["btn-back-qtypes-hub", "btn-back-qtypes-hub-bottom"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.onclick = () => {
          state.view = "question-types";
          state.currentQuestionTypeId = "";
          renderApp(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      }
    });

    // Question-Type Training Interactions
    if (state.view === "question-types" && state.currentQuestionTypeId && QT_BY_ID[state.currentQuestionTypeId]) {
      const activeQt = QT_BY_ID[state.currentQuestionTypeId];
      const qtRec = ensureQuestionTypeState(activeQt.id);

      document.querySelectorAll("[data-qt-toggle-mode]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-qt-toggle-mode");
          if (!itemId) return;
          state.qtTranslateMode[itemId] = !state.qtTranslateMode[itemId];
          renderApp();
        };
      });

      document.querySelectorAll("[data-qt-toggle-all]").forEach(btn => {
        btn.onclick = () => {
          const itemId = btn.getAttribute("data-qt-toggle-all");
          const found = [...(activeQt.examples || []), ...(activeQt.exercises || [])].find(x => x.id === itemId);
          if (!found) return;
          const sIds = getQtItemSentenceIds(found);
          const allOpen = sIds.length > 0 && sIds.every(id => Boolean(state.qtRevealedSents[id]));
          sIds.forEach(id => { state.qtRevealedSents[id] = !allOpen; });
          renderApp();
        };
      });

      document.querySelectorAll("[data-qt-excerpt-item]").forEach(box => {
        box.onclick = e => {
          const itemId = box.getAttribute("data-qt-excerpt-item");
          if (!itemId || !state.qtTranslateMode[itemId]) return;
          const sentEl = e.target && e.target.closest ? e.target.closest("[data-qt-sent-id]") : null;
          if (!sentEl) return;
          const sel = window.getSelection ? window.getSelection() : null;
          if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
          const sId = sentEl.getAttribute("data-qt-sent-id");
          if (!sId) return;
          state.qtRevealedSents[sId] = !state.qtRevealedSents[sId];
          renderApp();
        };
      });

      document.querySelectorAll("[data-qt-example-id]").forEach(btn => {
        const trigger = () => {
          if (hasActiveSelectionInside(btn)) return;
          const exId = btn.getAttribute("data-qt-example-id");
          const letter = btn.getAttribute("data-qt-example-letter");
          if (!exId) return;
          state.qtExampleSelections[exId] = state.qtExampleSelections[exId] === letter ? "" : letter;
          renderApp();
        };
        btn.onclick = trigger;
        btn.onkeydown = e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
        };
      });

      document.querySelectorAll("[data-qt-ex-id]").forEach(btn => {
        const trigger = () => {
          if (btn.getAttribute("aria-disabled") === "true") return;
          if (hasActiveSelectionInside(btn)) return;
          const exId = btn.getAttribute("data-qt-ex-id");
          const letter = btn.getAttribute("data-qt-letter");
          if (!exId || qtRec.submitted || qtRec.checked[exId]) return;
          qtRec.answers[exId] = letter;
          persist();
          renderApp();
        };
        btn.onclick = trigger;
        btn.onkeydown = e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
        };
      });

      const btnQtSubAll = document.getElementById("btn-qt-submit-all");
      if (btnQtSubAll) {
        btnQtSubAll.onclick = () => {
          const exList = activeQt.exercises || [];
          const allAnswered = exList.length > 0 && exList.every(ex => Boolean(qtRec.answers[ex.id]));
          if (!allAnswered) return;
          const nowIso = new Date().toISOString();
          let score = 0;
          exList.forEach(ex => {
            qtRec.checked[ex.id] = true;
            if (String(qtRec.answers[ex.id] || "").toUpperCase() === ex.answer) score++;
          });
          const total = exList.length;
          const score10 = computeVstepScore10(score, total);
          const band = getVstepBand(score10);
          qtRec.submitted = true;
          qtRec.submittedAt = nowIso;
          qtRec.score = score;
          qtRec.total = total;

          stu.notifications.unshift({
            id: "qt_" + Date.now(),
            title: `Đã nộp bài tập Dạng ${activeQt.num}: ${activeQt.shortName}`,
            sub: `Đúng ${score}/${total} câu (${Math.round((score / total) * 100)}%) — Hệ thống đã ghi nhận kết quả.`,
            time: formatDateTime(nowIso),
            read: false,
            actionView: "question-types"
          });
          if (stu.notifications.length > 25) stu.notifications = stu.notifications.slice(0, 25);

          syncSubmissionToCloud({
            testId: `qtype-${activeQt.id}`,
            testTitle: `Dạng ${activeQt.num}: ${activeQt.shortName}`,
            partId: "practice-4",
            partTitle: "4 Bài tập thực hành",
            score,
            total,
            score10,
            vstepBand: band.code,
            answers: { ...qtRec.answers },
            partScores: { practice: { score, total } }
          });

          persist();
          renderApp();
        };
      }
    }

    document.querySelectorAll("[data-open-test]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const notifId = btn.getAttribute("data-notif-id");
        if (notifId) {
          const found = stu.notifications.find(n => n.id === notifId);
          if (found) { found.read = true; persist(); }
        }
        openTestPart(btn.getAttribute("data-open-test"), btn.getAttribute("data-open-part-num") || 1);
      };
    });

    // Quick Search
    const searchInp = document.getElementById("ej-quick-search-input");
    if (searchInp) {
      searchInp.onfocus = () => {
        if (!state.searchOpen) {
          state.searchOpen = true;
          renderApp();
          const el = document.getElementById("ej-quick-search-input");
          if (el) el.focus();
        }
      };
      searchInp.oninput = e => {
        state.searchQuery = e.target.value;
        state.searchOpen = true;
        const pos = e.target.selectionStart;
        renderApp();
        const el = document.getElementById("ej-quick-search-input");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      };
    }

    // Sidebar controls
    const btnSbCollapse = document.getElementById("ej-sidebar-collapse-btn");
    if (btnSbCollapse) {
      btnSbCollapse.onclick = () => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        try { localStorage.setItem("vstep_reading_sb_collapsed", state.sidebarCollapsed ? "1" : "0"); } catch (e) {}
        renderApp();
      };
    }
    const btnRdSkillAcc = document.getElementById("btn-sb-rd-skill-acc");
    if (btnRdSkillAcc) btnRdSkillAcc.onclick = e => { e.stopPropagation(); state.sbRdSkillCollapsed = !state.sbRdSkillCollapsed; renderApp(); };

    const btnMobMenu = document.getElementById("ej-mobile-menu-btn");
    if (btnMobMenu) btnMobMenu.onclick = () => { state.mobileSidebarOpen = !state.mobileSidebarOpen; renderApp(); };
    const sbBack = document.getElementById("ej-sidebar-backdrop");
    if (sbBack) sbBack.onclick = () => { state.mobileSidebarOpen = false; renderApp(); };

    // Topbar menus
    const btnNotif = document.getElementById("topbar-notif-btn");
    if (btnNotif) btnNotif.onclick = e => { e.stopPropagation(); state.notifOpen = !state.notifOpen; state.accountMenuOpen = false; renderApp(); };
    const btnMarkAll = document.getElementById("btn-mark-all-notifs-read");
    if (btnMarkAll) {
      btnMarkAll.onclick = e => {
        e.stopPropagation();
        (stu.notifications || []).forEach(n => { n.read = true; });
        persist();
        renderApp();
      };
    }
    const btnAccMenu = document.getElementById("btn-toggle-account-menu");
    if (btnAccMenu) btnAccMenu.onclick = e => { e.stopPropagation(); state.accountMenuOpen = !state.accountMenuOpen; state.notifOpen = false; renderApp(); };

    const btnOpenVocab = document.getElementById("btn-open-vocab-bank");
    if (btnOpenVocab) btnOpenVocab.onclick = () => { state.vocabModalOpen = true; state.accountMenuOpen = false; renderApp(); };

    const btnEditProfile = document.getElementById("btn-open-edit-profile");
    if (btnEditProfile) {
      btnEditProfile.onclick = () => {
        cloudState.profileFormName = (currentAccount && currentAccount.name) || "";
        cloudState.profileFormClass = (currentAccount && currentAccount.className) || CLOUD.CLASS_LIST[0];
        cloudState.profileFormError = "";
        state.profileModalOpen = true;
        state.accountMenuOpen = false;
        renderApp();
      };
    }

    const btnLogout = document.getElementById("btn-logout-account");
    if (btnLogout) {
      btnLogout.onclick = async () => {
        stopExamTimer();
        state.accountMenuOpen = false;
        state.notifOpen = false;
        state.lockModal = null;
        const client = CLOUD ? CLOUD.getClient() : null;
        if (client && !state.localPreviewMode) {
          try { await client.auth.signOut(); } catch (e) {}
        }
        currentAccount = null;
        cloudState.isTeacher = false;
        cloudState.needsProfileSetup = false;
        cloudState.submissionsByKey = {};
        state.localPreviewMode = false;
        state.authMode = "login";
        state.authError = "";
        state.authInfo = "";
        state.authLoading = false;
        state.view = "skills-hub";
        renderApp();
      };
    }

    const btnExport = document.getElementById("btn-export-student-json");
    if (btnExport) btnExport.onclick = exportStudentJson;

    // Theory Quiz
    document.querySelectorAll("[data-tq-id]").forEach(btn => {
      btn.onclick = () => {
        if (stu.theoryQuiz.submitted) return;
        stu.theoryQuiz.answers[btn.getAttribute("data-tq-id")] = parseInt(btn.getAttribute("data-tq-opt"), 10);
        persist();
        renderApp();
      };
    });
    const btnSubTq = document.getElementById("btn-submit-theory-quiz");
    if (btnSubTq) {
      btnSubTq.onclick = () => {
        let score = 0;
        (THEORY.quickQuiz || []).forEach(q => { if (stu.theoryQuiz.answers[q.id] === q.correctIndex) score++; });
        stu.theoryQuiz.submitted = true;
        stu.theoryQuiz.score = score;
        persist();
        renderApp();
      };
    }
    const btnResTq = document.getElementById("btn-reset-theory-quiz");
    if (btnResTq) btnResTq.onclick = () => { stu.theoryQuiz = { answers: {}, submitted: false, score: 0 }; persist(); renderApp(); };

    // Practice Room Controls
    const btnBackDash = document.getElementById("btn-back-dashboard");
    if (btnBackDash) {
      btnBackDash.onclick = () => {
        state.view = state.prevDashboardView && state.prevDashboardView !== "practice" ? state.prevDashboardView : "home";
        renderApp(true);
      };
    }

    if (state.view === "practice") {
      const p = getCurrentPassage();
      const pState = p ? ensurePassageState(p.id) : null;

      document.querySelectorAll("[data-switch-part]").forEach(btn => {
        btn.onclick = () => {
          state.currentPartNum = parseInt(btn.getAttribute("data-switch-part") || "1", 10);
          state.activeEvidenceSentenceId = "";
          renderApp(true);
        };
      });

      const btnTimer = document.getElementById("btn-exam-timer");
      if (btnTimer) btnTimer.onclick = toggleExamTimer;

      const btnScan = document.getElementById("btn-toggle-scan");
      if (btnScan) btnScan.onclick = () => { state.scanHelperActive = !state.scanHelperActive; renderApp(); };

      const btnTrans = document.getElementById("btn-toggle-translate");
      if (btnTrans) btnTrans.onclick = () => { state.translateModeActive = !state.translateModeActive; renderApp(); };

      const btnTransAll = document.getElementById("btn-toggle-translate-all");
      if (btnTransAll && p) {
        btnTransAll.onclick = () => {
          const ids = (p.paragraphs || []).flatMap(pa => (pa.sentences || []).map(s => s.id));
          const allOpen = ids.length > 0 && ids.every(id => Boolean(state.revealedTranslations[id]));
          ids.forEach(id => { state.revealedTranslations[id] = !allOpen; });
          renderApp();
        };
      }

      const passageCard = document.getElementById("passage-paper-card");
      if (passageCard) {
        passageCard.onclick = e => {
          if (!state.translateModeActive) return;
          const sentEl = e.target && e.target.closest ? e.target.closest("[data-sentence-id]") : null;
          if (!sentEl) return;
          const sel = window.getSelection ? window.getSelection() : null;
          if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
          const sId = sentEl.getAttribute("data-sentence-id");
          if (!sId) return;
          state.revealedTranslations[sId] = !state.revealedTranslations[sId];
          renderApp();
        };
      }

      document.querySelectorAll("[data-mcq-qid]").forEach(btn => {
        const trigger = () => {
          if (btn.getAttribute("aria-disabled") === "true") return;
          if (hasActiveSelectionInside(btn)) return;
          if (!pState || pState.submitted) return;
          pState.answers[btn.getAttribute("data-mcq-qid")] = btn.getAttribute("data-mcq-letter");
          persist();
          renderApp();
        };
        btn.onclick = trigger;
        btn.onkeydown = e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
        };
      });

      const btnGoNextInline = document.getElementById("btn-go-next-part-inline");
      if (btnGoNextInline) {
        btnGoNextInline.onclick = () => {
          if (state.currentPartNum < 4) {
            state.currentPartNum++;
            state.activeEvidenceSentenceId = "";
            renderApp(true);
          }
        };
      }

      const btnSubFull = document.getElementById("btn-submit-full-test");
      if (btnSubFull) btnSubFull.onclick = gradeEntireTest;

      const btnRetryFull = document.getElementById("btn-retry-full-test");
      if (btnRetryFull) {
        btnRetryFull.onclick = () => {
          if (confirm("Bạn có chắc muốn xóa toàn bộ đáp án của cả 4 Part để làm lại đề này từ đầu?")) {
            resetEntireTest();
          }
        };
      }

      document.querySelectorAll("[data-jump-evidence]").forEach(btn => {
        btn.onclick = () => {
          const sId = btn.getAttribute("data-jump-evidence");
          state.activeEvidenceSentenceId = sId;
          renderApp();
          setTimeout(() => {
            const targetEl = document.getElementById("sent-" + sId);
            if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 40);
        };
      });

      document.querySelectorAll("[data-scroll-q]").forEach(btn => {
        btn.onclick = () => {
          const qEl = document.getElementById("q-card-" + btn.getAttribute("data-scroll-q"));
          if (qEl) qEl.scrollIntoView({ behavior: "smooth", block: "center" });
        };
      });

      const btnPrevP = document.getElementById("btn-prev-part");
      if (btnPrevP) btnPrevP.onclick = () => { if (state.currentPartNum > 1) { state.currentPartNum--; state.activeEvidenceSentenceId = ""; renderApp(true); } };

      const btnNextP = document.getElementById("btn-next-part");
      if (btnNextP) {
        btnNextP.onclick = () => {
          if (state.currentPartNum < 4) {
            state.currentPartNum++;
            state.activeEvidenceSentenceId = "";
            renderApp(true);
          } else {
            state.view = "home";
            renderApp(true);
          }
        };
      }
    }

    // Keyword / Paraphrase Hub Controls (Simple & Clean)
    const btnToggleKwFc = document.getElementById("btn-toggle-kwhub-flashcard");
    if (btnToggleKwFc) {
      btnToggleKwFc.onclick = () => {
        state.kwHubFlashcardMode = !state.kwHubFlashcardMode;
        state.kwHubCardFlipped = false;
        renderApp();
      };
    }
    document.querySelectorAll("[data-kw-filter]").forEach(btn => {
      btn.onclick = () => {
        state.kwHubFilter = btn.getAttribute("data-kw-filter") || "all";
        state.kwHubCardIdx = 0;
        state.kwHubCardFlipped = false;
        state.kwHubCardOrder = null;
        renderApp();
      };
    });
    const btnParaResetEmpty = document.getElementById("btn-para-reset-empty");
    if (btnParaResetEmpty) {
      btnParaResetEmpty.onclick = () => {
        state.kwHubFilter = "all";
        state.kwHubSearch = "";
        state.kwHubCardIdx = 0;
        state.kwHubCardFlipped = false;
        state.kwHubCardOrder = null;
        renderApp();
      };
    }
    const kwHubInp = document.getElementById("kwhub-search-input");
    if (kwHubInp) {
      kwHubInp.oninput = e => {
        state.kwHubSearch = e.target.value;
        state.kwHubCardIdx = 0;
        state.kwHubCardFlipped = false;
        state.kwHubCardOrder = null;
        const pos = e.target.selectionStart;
        renderApp();
        const nextEl = document.getElementById("kwhub-search-input");
        if (nextEl) { nextEl.focus(); nextEl.setSelectionRange(pos, pos); }
      };
    }
    const btnFlipKw = document.getElementById("btn-flip-kwhub-card");
    if (btnFlipKw) btnFlipKw.onclick = () => { state.kwHubCardFlipped = !state.kwHubCardFlipped; renderApp(); };
    const btnKwPrev = document.getElementById("btn-kwhub-prev");
    if (btnKwPrev) btnKwPrev.onclick = () => { state.kwHubCardIdx = Math.max(0, state.kwHubCardIdx - 1); state.kwHubCardFlipped = false; renderApp(); };
    const btnKwNext = document.getElementById("btn-kwhub-next");
    if (btnKwNext) btnKwNext.onclick = () => { state.kwHubCardIdx++; state.kwHubCardFlipped = false; renderApp(); };
    const btnKwRev = document.getElementById("btn-kwhub-reverse");
    if (btnKwRev) btnKwRev.onclick = () => { state.kwHubCardReverse = !state.kwHubCardReverse; state.kwHubCardFlipped = false; renderApp(); };
    const btnKwShuffle = document.getElementById("btn-kwhub-shuffle");
    if (btnKwShuffle) {
      btnKwShuffle.onclick = () => {
        if (state.kwHubCardOrder) {
          state.kwHubCardOrder = null;
        } else {
          const len = getFilteredParaphraseEntries().length;
          const arr = Array.from({ length: len }, (_, i) => i);
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
          }
          state.kwHubCardOrder = arr;
        }
        state.kwHubCardIdx = 0;
        state.kwHubCardFlipped = false;
        renderApp();
      };
    }

    // Save Vocab
    document.querySelectorAll("[data-toggle-save-vocab]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const word = btn.getAttribute("data-toggle-save-vocab");
        const idx = stu.savedVocab.findIndex(v => v.word.toLowerCase() === word.toLowerCase());
        if (idx >= 0) stu.savedVocab.splice(idx, 1);
        else {
          stu.savedVocab.unshift({
            word,
            ipa: btn.getAttribute("data-vocab-ipa") || "",
            pos: btn.getAttribute("data-vocab-pos") || "",
            meaning: btn.getAttribute("data-vocab-meaning") || "",
            example: btn.getAttribute("data-vocab-example") || "",
            topic: btn.getAttribute("data-vocab-topic") || ""
          });
        }
        persist();
        renderApp();
      };
    });

    // Modals
    ["vocab-modal-backdrop", "btn-close-vocab-modal"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => { state.vocabModalOpen = false; renderApp(); };
    });
    ["profile-modal-backdrop", "btn-close-profile-modal"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => { state.profileModalOpen = false; renderApp(); };
    });
    ["lock-modal-backdrop", "btn-close-lock-modal", "btn-cancel-lock-modal"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => { state.lockModal = null; renderApp(); };
    });
    const btnLockCta = document.getElementById("btn-lock-modal-cta");
    if (btnLockCta && state.lockModal) {
      btnLockCta.onclick = () => {
        const lm = state.lockModal;
        state.lockModal = null;
        if (lm.ctaType === "qtype" && QT_BY_ID[lm.ctaId]) {
          stopAllListeningAudio();
          state.view = "question-types";
          state.prevDashboardView = "question-types";
          state.currentQuestionTypeId = lm.ctaId;
          renderApp(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (lm.ctaType === "test" && TEST_BY_ID[lm.ctaId]) {
          openTestPart(lm.ctaId, 1);
        } else if (lm.ctaType === "ls-qtype" && LS_QT_BY_ID[lm.ctaId]) {
          stopAllListeningAudio();
          state.view = "listening-qtypes";
          state.currentListeningQtId = lm.ctaId;
          renderApp(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (lm.ctaType === "ls-part" && LS_PART_BY_ID[lm.ctaId]) {
          stopAllListeningAudio();
          state.view = "listening-home";
          state.currentListeningPartId = lm.ctaId;
          renderApp(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (lm.ctaType === "nav" && lm.ctaId) {
          stopAllListeningAudio();
          state.view = lm.ctaId;
          state.prevDashboardView = lm.ctaId;
          if (lm.ctaId === "question-types") state.currentQuestionTypeId = "";
          if (lm.ctaId === "listening-qtypes") state.currentListeningQtId = "";
          if (lm.ctaId === "listening-home") state.currentListeningPartId = "";
          renderApp(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          renderApp();
        }
      };
    }
    document.querySelectorAll("[data-vocab-tab]").forEach(btn => {
      btn.onclick = () => { state.vocabModalTab = btn.getAttribute("data-vocab-tab"); state.flashcardFlipped = false; renderApp(); };
    });
    const vSearch = document.getElementById("vocab-search-input");
    if (vSearch) {
      vSearch.oninput = e => {
        state.vocabSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderApp();
        const el = document.getElementById("vocab-search-input");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      };
    }
    const addCustomForm = document.getElementById("add-custom-vocab-form");
    if (addCustomForm) {
      addCustomForm.onsubmit = e => {
        e.preventDefault();
        const w = (document.getElementById("custom-vocab-word").value || "").trim();
        const ipa = (document.getElementById("custom-vocab-ipa").value || "").trim();
        const meaning = (document.getElementById("custom-vocab-meaning").value || "").trim();
        if (!w || !meaning) return;
        stu.savedVocab = stu.savedVocab.filter(v => v.word.toLowerCase() !== w.toLowerCase());
        stu.savedVocab.unshift({ word: w, ipa, pos: "vocab", meaning, topic: "Tự thêm" });
        persist();
        renderApp();
      };
    }
    document.querySelectorAll("[data-remove-saved-vocab]").forEach(btn => {
      btn.onclick = () => {
        const w = btn.getAttribute("data-remove-saved-vocab");
        stu.savedVocab = stu.savedVocab.filter(v => v.word.toLowerCase() !== w.toLowerCase());
        persist();
        renderApp();
      };
    });
    const flipVocabFc = document.getElementById("btn-flip-vocab-fc");
    if (flipVocabFc) flipVocabFc.onclick = () => { state.flashcardFlipped = !state.flashcardFlipped; renderApp(); };
    const btnFcPrev = document.getElementById("btn-fc-prev");
    if (btnFcPrev) btnFcPrev.onclick = () => { state.flashcardIndex = Math.max(0, state.flashcardIndex - 1); state.flashcardFlipped = false; renderApp(); };
    const btnFcNext = document.getElementById("btn-fc-next");
    if (btnFcNext) btnFcNext.onclick = () => { state.flashcardIndex++; state.flashcardFlipped = false; renderApp(); };
  }

  // Global Listeners
  document.addEventListener("contextmenu", handleGlobalHighlightContextMenu);
  document.addEventListener("mousedown", e => { if (hlMenuEl && !hlMenuEl.contains(e.target)) closeHighlightContextMenu(); });
  window.addEventListener("scroll", e => { if (hlMenuEl && (!e.target || !hlMenuEl.contains(e.target))) closeHighlightContextMenu(); }, true);
  window.addEventListener("resize", () => { if (hlMenuEl) closeHighlightContextMenu(); });

  document.addEventListener("click", e => {
    let changed = false;
    if (state.notifOpen && !e.target.closest("#topbar-notif-wrap")) { state.notifOpen = false; changed = true; }
    if (state.accountMenuOpen && !e.target.closest("#topbar-account-menu-wrap")) { state.accountMenuOpen = false; changed = true; }
    if (state.searchOpen && !e.target.closest("#ej-topbar-search-wrap")) { state.searchOpen = false; changed = true; }
    if (changed) renderApp();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (hlMenuEl) closeHighlightContextMenu();
      if (state.notifOpen || state.accountMenuOpen || state.vocabModalOpen || state.profileModalOpen || state.searchOpen || state.lockModal) {
        state.notifOpen = false;
        state.accountMenuOpen = false;
        state.vocabModalOpen = false;
        state.profileModalOpen = false;
        state.searchOpen = false;
        state.lockModal = null;
        renderApp();
      }
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      const inp = document.getElementById("ej-quick-search-input");
      if (inp) {
        e.preventDefault();
        state.searchOpen = true;
        renderApp();
        const el = document.getElementById("ej-quick-search-input");
        if (el) el.focus();
      }
    }
  });

  // --------------------------------------------------------------------------
  // CLOUD ACCOUNT LOADER (MATCHING VSTEP WRITING AUTH + CLASS + TEACHER FLOW)
  // --------------------------------------------------------------------------
  let loadingUserId = null;

  async function loadCloudAccount(sessionUser) {
    const client = CLOUD ? CLOUD.getClient() : null;
    if (!client || !sessionUser) return;
    const uid = sessionUser.id;
    if (loadingUserId === uid) return;
    loadingUserId = uid;

    try {
      const email = String(sessionUser.email || "").trim().toLowerCase();
      const wantsPracticeMode = new URLSearchParams(window.location.search).get("mode") === "practice";
      const isPrimaryTeacherEmail = CLOUD.isAdminEmail(email);

      if (isPrimaryTeacherEmail && !wantsPracticeMode) {
        window.location.replace("./teacher.html");
        return;
      }

      const meta = sessionUser.user_metadata || {};
      const appMeta = sessionUser.app_metadata || {};
      const fallbackName =
        String(meta.full_name || meta.name || "").trim() ||
        email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());

      state.authLoading = true;
      renderApp();

      const [profRes, subsRes, teacherRes] = await Promise.all([
        client.from("profiles").select("*").eq("id", uid).maybeSingle(),
        client.from("reading_submissions").select("*").eq("user_id", uid),
        client.rpc("is_teacher")
      ]);

      const isTeacher = Boolean(teacherRes && !teacherRes.error && teacherRes.data === true) || isPrimaryTeacherEmail;
      if (isTeacher && !wantsPracticeMode) {
        window.location.replace("./teacher.html");
        return;
      }

      const rawStoredName = profRes && profRes.data && profRes.data.full_name ? profRes.data.full_name : fallbackName;
      const parsed = CLOUD.parseFullNameAndClass(rawStoredName);
      const metaClass = String(meta.class_name || "").trim().toUpperCase();
      const resolvedClass = isPrimaryTeacherEmail
        ? ""
        : parsed.className || (CLOUD.CLASS_LIST.includes(metaClass) ? metaClass : "");
      const resolvedName = isPrimaryTeacherEmail ? "admin" : parsed.fullName || fallbackName;
      const storedFullName = isPrimaryTeacherEmail ? "admin" : CLOUD.formatStoredFullName(resolvedName, resolvedClass);

      try {
        await client.from("profiles").upsert(
          {
            id: uid,
            email,
            full_name: storedFullName,
            avatar_url: meta.avatar_url || meta.picture || "",
            auth_provider: appMeta.provider || "email",
            last_active_at: new Date().toISOString()
          },
          { onConflict: "id" }
        );
      } catch (e) {}

      const subsMap = {};
      if (Array.isArray(subsRes && subsRes.data)) {
        subsRes.data.forEach(row => {
          if (row && row.test_id) {
            subsMap[`${row.test_id}__${row.part_id || "full"}`] = row;
          }
        });
      }

      currentAccount = { id: uid, name: resolvedName, className: resolvedClass, email };
      cloudState.isTeacher = isTeacher;
      cloudState.needsProfileSetup = !resolvedClass && !isTeacher;
      cloudState.profileFormName = resolvedName;
      cloudState.profileFormClass = resolvedClass || CLOUD.CLASS_LIST[0];
      cloudState.profileFormError = "";
      cloudState.submissionsByKey = subsMap;

      reloadStoreForAccount();

      // Hydrate cloud submissions into local store if local doesn't have them yet
      const stu = getActiveStudent();
      Object.values(subsMap).forEach(row => {
        if (row.part_id === "full") {
          stu.completedTestIds[row.test_id] = true;
          if (!stu.fullTests[row.test_id]) {
            stu.fullTests[row.test_id] = {
              submitted: true,
              score: row.score || 0,
              total: row.total || 40,
              score10: Number(row.score_10 || 0),
              bandCode: row.vstep_band || "",
              submittedAt: row.submitted_at || row.updated_at || "",
              partScores: row.part_scores_json || {}
            };
          }
        } else if (String(row.part_id || "").startsWith("ls-item-") && (String(row.test_id || "").startsWith("ls-qtype-") || String(row.test_id || "").startsWith("ls-part-"))) {
          const lsId = String(row.test_id).replace(/^ls-(?:qtype|part)-/, "");
          const lsUnit = LS_QT_BY_ID[lsId] || LS_PART_BY_ID[lsId];
          const exId = String(row.part_id).slice("ls-item-".length);
          if (lsUnit && exId) {
            if ((lsUnit.examples || []).some(e => e.id === exId)) {
              if (!state.lsExampleAnalysisOpen[exId]) {
                state.lsExampleAnalysisOpen[exId] = true;
                Object.assign(state.lsExampleSelections, row.answers_json || {});
              }
            } else if ((lsUnit.exercises || []).some(e => e.id === exId)) {
              const rec = ensureListeningPartState(lsId);
              if (!rec.checkedEx[exId]) {
                rec.checkedEx[exId] = true;
                Object.assign(rec.answers, row.answers_json || {});
              }
            }
          }
        } else if (row.part_id === "ls-practice" && (String(row.test_id || "").startsWith("ls-qtype-") || String(row.test_id || "").startsWith("ls-part-"))) {
          const lsId = String(row.test_id).replace(/^ls-(?:qtype|part)-/, "");
          const lsUnit = LS_QT_BY_ID[lsId] || LS_PART_BY_ID[lsId];
          if (lsUnit) {
            stu.completedListeningIds[lsId] = true;
            if (!stu.listeningPractice[lsId] || !stu.listeningPractice[lsId].submitted) {
              const checkedMap = {};
              (lsUnit.exercises || []).forEach(ex => { checkedMap[ex.id] = true; });
              stu.listeningPractice[lsId] = {
                answers: row.answers_json || {},
                checkedEx: checkedMap,
                submitted: true,
                submittedAt: row.submitted_at || row.updated_at || ""
              };
            }
          }
        } else if (row.part_id === "practice-4" && String(row.test_id || "").startsWith("qtype-")) {
          const qtId = String(row.test_id).replace(/^qtype-/, "");
          const qtObj = QT_BY_ID[qtId];
          if (qtObj && (!stu.questionTypePractice[qtId] || !stu.questionTypePractice[qtId].submitted)) {
            const checkedMap = {};
            (qtObj.exercises || []).forEach(ex => { checkedMap[ex.id] = true; });
            stu.questionTypePractice[qtId] = {
              answers: row.answers_json || {},
              checked: checkedMap,
              submitted: true,
              submittedAt: row.submitted_at || row.updated_at || "",
              score: row.score || 0,
              total: row.total || (qtObj.exercises || []).length
            };
          }
        } else if (row.part_id && row.part_id !== "full" && PASSAGE_BY_ID[row.part_id] && !stu.passages[row.part_id]) {
          stu.passages[row.part_id] = {
            answers: row.answers_json || {},
            submitted: true,
            score: row.score || 0,
            total: row.total || 10,
            submittedAt: row.submitted_at || row.updated_at || "",
            highlightedSentences: {},
            textHighlights: {}
          };
        }
      });
      persist();

      state.authLoading = false;
      state.authError = "";
      renderApp();
    } finally {
      if (loadingUserId === uid) loadingUserId = null;
    }
  }

  window.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const isLocalhost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    if (isLocalhost && params.get("preview") === "demo") {
      state.localPreviewMode = true;
      currentAccount = { id: "preview-local", name: "Nguyễn Văn An", className: "ONB204", email: "demo@local" };
      cloudState.isTeacher = true;
      const previewView = params.get("view");
      const previewPart = params.get("part");
      if (previewView === "listening-home") {
        state.view = "listening-home";
        if (previewPart && LS_PART_BY_ID[previewPart]) state.currentListeningPartId = previewPart;
      } else if (previewView === "listening-qtypes") {
        state.view = "listening-qtypes";
        const previewQt = params.get("qt");
        if (previewQt && LS_QT_BY_ID[previewQt]) state.currentListeningQtId = previewQt;
      }
      reloadStoreForAccount();
      renderApp();
      return;
    }

    if (!CLOUD) {
      state.authError = "Chưa tải được cấu hình Supabase.";
      renderApp();
      return;
    }
    const client = CLOUD.getClient();
    if (!client) {
      state.authError = "Chưa cấu hình kết nối Supabase.";
      renderApp();
      return;
    }

    const oauthErr = CLOUD.extractOAuthErrorFromUrl ? CLOUD.extractOAuthErrorFromUrl() : "";
    if (oauthErr) state.authError = "Đăng nhập Google không thành công: " + oauthErr;
    else if (CLOUD.hasAuthCallbackParams && CLOUD.hasAuthCallbackParams()) state.authLoading = true;

    renderApp();

    client.auth.onAuthStateChange((event, session) => {
      if ((event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "TOKEN_REFRESHED") && session && session.user) {
        if (!currentAccount || currentAccount.id !== session.user.id) {
          setTimeout(() => loadCloudAccount(session.user), 0);
        }
      } else if (event === "SIGNED_OUT") {
        currentAccount = null;
        cloudState.isTeacher = false;
        cloudState.needsProfileSetup = false;
        state.authLoading = false;
        renderApp();
      } else if (event === "INITIAL_SESSION" && !session && state.authLoading) {
        state.authLoading = false;
        renderApp();
      }
    });

    const { data, error: sessErr } = await client.auth.getSession();
    if (sessErr && !state.authError) {
      state.authError = "Lỗi phiên đăng nhập: " + sessErr.message;
      state.authLoading = false;
      renderApp();
    } else if (data && data.session && data.session.user) {
      await loadCloudAccount(data.session.user);
    } else if (state.authLoading && !(CLOUD.hasAuthCallbackParams && CLOUD.hasAuthCallbackParams())) {
      state.authLoading = false;
      renderApp();
    }
  });
})();
