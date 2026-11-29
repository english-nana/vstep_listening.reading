// ============================================================================
// VSTEP READING — SHARED SUPABASE AUTH, ACCOUNT & CLOUD SUBMISSIONS CLIENT
// Account, class management & teacher auth modeled after VSTEP Writing
// ============================================================================

(function () {
  const CLASS_LIST = ["ONB204", "CB221", "CB212", "ONB102", "ONB104", "B210", "C1"];
  const ADMIN_EMAIL = "mtung0208@gmail.com";

  let cachedClient = null;

  function getClient() {
    if (cachedClient) return cachedClient;
    const cfg = window.SUPABASE_CONFIG || {};
    const url = String(cfg.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.anonKey || "").trim();
    if (!url || !anonKey || !window.supabase || typeof window.supabase.createClient !== "function") {
      return null;
    }
    cachedClient = window.supabase.createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
    return cachedClient;
  }

  function getRedirectUrl() {
    return window.location.origin + window.location.pathname;
  }

  function isAdminEmail(email) {
    const lower = String(email || "").trim().toLowerCase();
    return lower === ADMIN_EMAIL || lower.startsWith("mtung0208@");
  }

  function extractOAuthErrorFromUrl() {
    try {
      const searchParams = new URLSearchParams(window.location.search || "");
      const hashStr = String(window.location.hash || "").replace(/^#/, "");
      const hashParams = new URLSearchParams(hashStr);
      const errCode = searchParams.get("error") || hashParams.get("error") || "";
      const errDesc =
        searchParams.get("error_description") ||
        hashParams.get("error_description") ||
        "";
      if (errCode || errDesc) {
        return (errDesc || errCode).replace(/\+/g, " ");
      }
    } catch (e) {}
    return "";
  }

  function hasAuthCallbackParams() {
    const search = String(window.location.search || "");
    const hash = String(window.location.hash || "");
    return (
      search.includes("code=") ||
      hash.includes("access_token=") ||
      hash.includes("refresh_token=")
    );
  }

  async function signInWithGoogle() {
    const client = getClient();
    if (!client) return { error: new Error("Chưa cấu hình Supabase.") };
    return client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getRedirectUrl(),
        queryParams: { prompt: "select_account" }
      }
    });
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(isoOrText) {
    if (!isoOrText) return "";
    const d = new Date(isoOrText);
    if (isNaN(d.getTime())) return String(isoOrText);
    const pad = n => (n < 10 ? "0" + n : "" + n);
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function parseFullNameAndClass(rawFullName) {
    const raw = String(rawFullName || "").trim();
    const match = raw.match(/^\[([A-Za-z0-9_-]+)\]\s*(.*)$/);
    if (match) {
      const candidateClass = match[1].toUpperCase();
      if (CLASS_LIST.includes(candidateClass)) {
        return {
          className: candidateClass,
          fullName: match[2].trim()
        };
      }
    }
    return {
      className: "",
      fullName: raw
    };
  }

  function formatStoredFullName(fullName, className) {
    const cleanName = String(fullName || "").trim();
    const upperClass = String(className || "").trim().toUpperCase();
    return upperClass && CLASS_LIST.includes(upperClass)
      ? `[${upperClass}] ${cleanName}`
      : cleanName;
  }

  function inferTargetLevelFromClass(rawClassOrFullName, fallbackLevel) {
    const raw = String(rawClassOrFullName || "").trim();
    const bracketMatch = raw.match(/^\[([A-Za-z0-9_-]+)\]/);
    const classToken = (bracketMatch ? bracketMatch[1] : raw).toUpperCase();
    if (classToken.startsWith("CB")) return "B1";
    if (classToken.includes("C1")) return "C1";
    if (classToken.includes("B2")) return "B2";
    if (classToken.includes("B1")) return "B1";
    const fb = String(fallbackLevel || "").trim().toUpperCase();
    if (fb === "C1" || fb === "B2" || fb === "B1") return fb;
    return "B1";
  }

  function getInitials(name) {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "HV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function computeVstepScore10(correct, total) {
    const t = Number(total) || 40;
    const c = Math.max(0, Math.min(t, Number(correct) || 0));
    const raw = (c / t) * 10;
    return Math.round(raw * 2) / 2;
  }

  function getVstepBandFromScore10(score10) {
    const s = Number(score10) || 0;
    if (s >= 8.5) return { code: "C1", label: "Đạt C1", tone: "c1" };
    if (s >= 6.0) return { code: "B2", label: "Đạt B2", tone: "b2" };
    if (s >= 4.0) return { code: "B1", label: "Đạt B1", tone: "b1" };
    return { code: "Chưa đạt B1", label: "Dưới B1", tone: "below" };
  }

  function renderGoogleIconSvg(size) {
    const s = size || 18;
    return `
      <svg width="${s}" height="${s}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    `;
  }

  async function fetchAllPages(buildQuery, pageSize) {
    const size = Math.max(100, Math.min(1000, pageSize || 1000));
    const maxPages = 20;
    const allRows = [];

    for (let page = 0; page < maxPages; page++) {
      const from = page * size;
      const to = from + size - 1;
      const { data, error } = await buildQuery().range(from, to);
      if (error) {
        return { data: allRows, error };
      }
      const chunk = Array.isArray(data) ? data : [];
      allRows.push(...chunk);
      if (chunk.length < size) {
        break;
      }
    }
    return { data: allRows, error: null };
  }

  window.VstepReadingCloud = {
    CLASS_LIST,
    ADMIN_EMAIL,
    getClient,
    getRedirectUrl,
    isAdminEmail,
    extractOAuthErrorFromUrl,
    hasAuthCallbackParams,
    signInWithGoogle,
    escapeHtml,
    formatDateTime,
    parseFullNameAndClass,
    formatStoredFullName,
    inferTargetLevelFromClass,
    getInitials,
    computeVstepScore10,
    getVstepBandFromScore10,
    renderGoogleIconSvg,
    fetchAllPages
  };
})();
