// ============================================================================
// VSTEP READING STUDIO — COMPLETE 8 TESTS DATA (32 PASSAGES, 320 QUESTIONS)
// Extracted & verified from official PDF test set (199, 200, 217-221, 223)
// Includes sentence-level Vietnamese translations, support vocab, synonym tables,
// scan terms, and evidence-linked Vietnamese explanations.
// ============================================================================

window.VSTEP_READING_THEORY = {
  "metrics": [
    {
      "big": "60 Phút",
      "title": "4 Bài đọc - 40 câu trắc nghiệm (A, B, C, D)",
      "desc": "Mỗi bài đọc gồm đúng 10 câu hỏi trắc nghiệm 4 lựa chọn. Trung bình nên dành 12–15 phút cho mỗi Part và tuyệt đối không bỏ trống câu nào."
    },
    {
      "big": "4 Part",
      "title": "Độ khó tăng dần từ B1 → B2 → C1",
      "desc": "Part 1 (câu 1–10) chủ đề quen thuộc mức B1; Part 2 & 3 học thuật trung bình mức B1–B2; Part 4 chuyên sâu mức B2–C1."
    },
    {
      "big": "Thang 0–10",
      "title": "Quy đổi chuẩn VSTEP (làm tròn 0.5 điểm)",
      "desc": "Điểm Reading = (Số câu đúng / 40) × 10, làm tròn tới 0.5 gần nhất. Đạt 4.0 = B1, 6.0 = B2 và 8.5 = C1."
    }
  ],
  "bandTargets": [
    {
      "band": "B1 (Bậc 3)",
      "score10": "4.0 – 5.5 / 10",
      "correctRange": "15 – 22 / 40 câu",
      "strategy": "Tập trung ăn chắc 7–8 câu ở Part 1 & Part 2, kết hợp làm chắc các câu Từ vựng (Vocabulary), Quy chiếu (Reference) và Chi tiết dễ ở Part 3 & 4."
    },
    {
      "band": "B2 (Bậc 4)",
      "score10": "6.0 – 8.0 / 10",
      "correctRange": "23 – 32 / 40 câu",
      "strategy": "Phân bổ 12 phút cho Part 1, 15 phút cho Part 2 & 3, 18 phút cho Part 4. Làm chắc 8–9/10 câu ở Part 1–2 và 6–7/10 câu ở Part 3–4."
    },
    {
      "band": "C1 (Bậc 5)",
      "score10": "8.5 – 10.0 / 10",
      "correctRange": "33 – 40 / 40 câu",
      "strategy": "Nắm chắc kỹ năng Suy luận (Inference), Thái độ tác giả (Attitude), Chèn câu ([1]–[4]) và phân biệt bẫy từ cực đoan (always, only, completely) ở Part 3 & 4."
    }
  ],
  "questionTypes": [
    {
      "code": "DẠNG 1 - MAIN IDEA",
      "title": "Ý chính của bài (What is the main idea...?)",
      "tip": "Nên làm SAU CÙNG sau khi đã trả lời các câu chi tiết (hoặc đọc câu đầu mỗi đoạn + đoạn kết). Tránh chọn đáp án quá hẹp (chỉ nói 1 đoạn) hoặc quá cực đoan."
    },
    {
      "code": "DẠNG 2 - VOCABULARY",
      "title": "Từ vựng theo ngữ cảnh (closest in meaning)",
      "tip": "Đọc kỹ 1 câu trước và 1 câu sau từ được hỏi. Dùng manh mối tương phản (however, while, although) hoặc giải thích song song để đoán nghĩa rồi thay thử 4 đáp án vào câu."
    },
    {
      "code": "DẠNG 3 - REFERENCE",
      "title": "Từ quy chiếu (The word 'it/they/them/this' refers to...)",
      "tip": "Kiểm tra số ít / số nhiều và đọc ngược về mệnh đề ngay trước đại từ. Thay danh từ trong đáp án vào vị trí đại từ để kiểm tra nghĩa có khớp mạch văn không."
    },
    {
      "code": "DẠNG 4 - DETAIL",
      "title": "Thông tin chi tiết (According to the passage...)",
      "tip": "Gạch chân từ khoá (dùng công cụ Quét Tên & Số / Highlight), tìm đúng đoạn chứa thông tin và so sánh Paraphrase (từ đồng nghĩa) giữa bài đọc và đáp án."
    },
    {
      "code": "DẠNG 5 - NOT / EXCEPT",
      "title": "Thông tin KHÔNG được nhắc tới (NOT mentioned)",
      "tip": "Dùng phương pháp loại trừ: tìm 3 phương án ĐÚNG có xuất hiện trong bài đọc và gạch bỏ; phương án còn lại (không nhắc tới hoặc sai lệch) chính là đáp án!"
    },
    {
      "code": "DẠNG 6 - INFERENCE & ATTITUDE",
      "title": "Suy luận & Thái độ tác giả (inferred / attitude / stance)",
      "tip": "Chú ý các tính từ, trạng từ thể hiện sắc thái (cautious, balanced, skeptical, mixed) và đoạn kết bài. Đáp án đúng thường có sắc thái khách quan, tránh từ tuyệt đối."
    },
    {
      "code": "DẠNG 7 - SENTENCE INSERTION",
      "title": "Chèn câu vào vị trí [1], [2], [3], [4]",
      "tip": "Soi từ nối (However, Therefore, This, Such...) ở đầu câu cần chèn để xem nó nối tiếp ý nào phía trước và mở ra ý nào phía sau vị trí [1]–[4]."
    }
  ],
  "quickQuiz": [
    {
      "id": "vq-1",
      "question": "Bài thi VSTEP Reading chính thức có cấu trúc và thời gian làm bài như thế nào?",
      "options": [
        "3 bài đọc, 40 câu hỏi trong 60 phút (điền từ + trắc nghiệm)",
        "4 bài đọc, 40 câu trắc nghiệm A/B/C/D trong 60 phút",
        "4 bài đọc, 50 câu hỏi trong 90 phút"
      ],
      "correctIndex": 1,
      "explain": "Chính xác! Đề thi VSTEP Reading luôn gồm 4 bài đọc (Part 1–4), mỗi bài 10 câu trắc nghiệm A/B/C/D = 40 câu trong 60 phút."
    },
    {
      "id": "vq-2",
      "question": "Để đạt chứng chỉ VSTEP B2 (6.0/10) kỹ năng Reading, thí sinh cần làm đúng tối thiểu khoảng bao nhiêu câu?",
      "options": [
        "Khoảng 15–16 câu / 40 câu",
        "Khoảng 23–24 câu / 40 câu",
        "Tối thiểu 34 câu / 40 câu"
      ],
      "correctIndex": 1,
      "explain": "Chuẩn! 23/40 × 10 = 5.75 làm tròn lên 6.0 (đạt B2). 24/40 = đúng 6.0/10!"
    },
    {
      "id": "vq-3",
      "question": "Với câu hỏi 'What is the main idea of the passage?', thời điểm nào làm hiệu quả nhất?",
      "options": [
        "Làm sau khi đã giải các câu chi tiết để nắm toàn bộ nội dung bài",
        "Đoán ngay dựa vào 1 từ xuất hiện ở đoạn cuối",
        "Chọn đáp án nào dài nhất hoặc chứa từ 'always / never'"
      ],
      "correctIndex": 0,
      "explain": "Rất chuẩn! Làm câu Main Idea sau khi đã xử lý các câu chi tiết giúp bạn hiểu mạch cả bài và tránh bẫy chi tiết nhỏ."
    },
    {
      "id": "vq-4",
      "question": "Cách xử lý an toàn nhất cho câu hỏi 'The word \"them\" in paragraph 3 refers to...' là gì?",
      "options": [
        "Chọn danh từ xuất hiện đầu tiên ở đoạn 1",
        "Kiểm tra số ít/số nhiều, đọc ngược mệnh đề ngay trước đó và thay thử đáp án vào câu",
        "Chỉ đọc câu cuối cùng của đoạn 3"
      ],
      "correctIndex": 1,
      "explain": "Chính xác! Thay thử đáp án vào vị trí đại từ (them = số nhiều) giúp kiểm tra ngay độ khớp về cả ngữ pháp lẫn ngữ nghĩa."
    },
    {
      "id": "vq-5",
      "question": "Trong câu hỏi thái độ tác giả (Author's attitude/stance) ở các bài đọc học thuật VSTEP, đáp án đúng thường có đặc điểm gì?",
      "options": [
        "Khách quan, cân bằng hoặc thận trọng (balanced, cautiously attentive, analytical)",
        "Cực đoan, bác bỏ hoàn toàn (entirely dismissive, strongly opposed)",
        "Thờ ơ, không quan tâm tới chủ đề (indifferent)"
      ],
      "correctIndex": 0,
      "explain": "Đúng rồi! Bài đọc học thuật VSTEP hiếm khi cực đoan hay thờ ơ; tác giả thường phân tích đa chiều, cân bằng hoặc thận trọng."
    }
  ]
};

window.VSTEP_READING_TESTS = [
  {
    "id": "vstep-reading-01",
    "testNumber": "01",
    "title": "Đề VSTEP Reading 01",
    "sourceFile": "vstep-owl-de-reading-199.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t199-p1",
        "testId": "vstep-reading-01",
        "testNumber": "01",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "The 'Kangaroo Family' in Korea",
        "titleVi": "\"Gia đình chuột túi\" ở Hàn Quốc",
        "scanTerms": [
          "English-speaking",
          "United States",
          "New Zealand",
          "South Korea",
          "Canada",
          "Korea"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t199-p1-p1s1",
                "en": "In South Korea, many families make a difficult choice so that their children can learn English well: the mother and children move to an English-speaking country such as the United States, Canada, or New Zealand, while the father stays behind in Korea to work and send money.",
                "vi": "Tại Hàn Quốc, nhiều gia đình đưa ra một lựa chọn khó khăn để con cái có thể học tiếng Anh tốt: người mẹ và các con chuyển đến một quốc gia nói tiếng Anh như Hoa Kỳ, Canada hoặc New Zealand, trong khi người cha ở lại Hàn Quốc làm việc và gửi tiền sang."
              },
              {
                "id": "t199-p1-p1s2",
                "en": "This kind of family has come to be known informally as a 'kangaroo family,' since the children stay close to one parent, much like a baby kangaroo staying near its mother, while the other parent lives far away for years at a time.",
                "vi": "Kiểu gia đình này dần được gọi một cách thân mật là \"gia đình chuột túi\", vì các con sống gần một phụ huynh, giống như chú chuột túi con luôn ở cạnh mẹ, trong khi phụ huynh còn lại sống xa nhà suốt nhiều năm liền."
              },
              {
                "id": "t199-p1-p1s3",
                "en": "The arrangement usually begins when parents decide that early exposure to English will give their children a real advantage later in school and in their careers.",
                "vi": "Sự sắp xếp này thường bắt đầu khi cha mẹ quyết định rằng việc tiếp xúc sớm với tiếng Anh sẽ mang lại cho con cái lợi thế thực sự sau này trong học tập và sự nghiệp."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t199-p1-p2s1",
                "en": "Life for the children in this arrangement often looks quite different from life back home.",
                "vi": "Cuộc sống của những đứa trẻ trong hoàn cảnh này thường khá khác so với cuộc sống ở quê nhà."
              },
              {
                "id": "t199-p1-p2s2",
                "en": "They attend local schools abroad, make new friends, and slowly become comfortable speaking English in daily conversations, something that can take years to achieve through classroom study alone.",
                "vi": "Các em theo học tại các trường địa phương ở nước ngoài, kết bạn mới và dần trở nên thoải mái khi giao tiếp bằng tiếng Anh hằng ngày, điều mà chỉ học trên lớp có thể phải mất nhiều năm mới đạt được."
              },
              {
                "id": "t199-p1-p2s3",
                "en": "Meanwhile, the father who remains in Korea usually continues working long hours at his regular job, living alone in an apartment that once held the whole family.",
                "vi": "Trong khi đó, người cha ở lại Hàn Quốc thường tiếp tục làm việc nhiều giờ ở công việc thường ngày, sống một mình trong căn hộ từng là tổ ấm của cả gia đình."
              },
              {
                "id": "t199-p1-p2s4",
                "en": "He might see his wife and children only once or twice a year, often during school holidays, when he saves vacation days and money for a short visit or when the family flies back to Korea.",
                "vi": "Ông có thể chỉ gặp vợ con một hoặc hai lần mỗi năm, thường vào các kỳ nghỉ học, khi ông tiết kiệm ngày phép và tiền bạc cho một chuyến thăm ngắn ngày hoặc khi cả gia đình bay về Hàn Quốc."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t199-p1-p3s1",
                "en": "This separation comes with a real burden that goes beyond money, even though the financial cost alone is already significant for most families.",
                "vi": "Sự chia cách này đi kèm với một gánh nặng thực sự vượt ra ngoài chuyện tiền bạc, dù chỉ riêng chi phí tài chính thôi cũng đã rất đáng kể đối với hầu hết các gia đình."
              },
              {
                "id": "t199-p1-p3s2",
                "en": "Supporting two households in two different countries, including rent, school fees, and travel expenses, can place enormous pressure on a single income.",
                "vi": "Việc chu cấp cho hai mái ấm ở hai quốc gia khác nhau, bao gồm tiền thuê nhà, học phí và chi phí đi lại, có thể tạo ra áp lực khổng lồ lên một nguồn thu nhập duy nhất."
              },
              {
                "id": "t199-p1-p3s3",
                "en": "Fathers who live this way sometimes describe feeling lonely and disconnected from their children's daily lives, missing small moments such as a child's first day at a new school or a family dinner that happens without them.",
                "vi": "Những người cha sống theo cách này đôi khi chia sẻ cảm giác cô đơn và lạc lõng khỏi đời sống hằng ngày của con cái, bỏ lỡ những khoảnh khắc nhỏ như ngày đầu tiên con đến trường mới hay bữa cơm gia đình diễn ra mà thiếu vắng họ."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t199-p1-p4s1",
                "en": "Not everyone agrees that the kangaroo family lifestyle is worth these sacrifices.",
                "vi": "Không phải ai cũng đồng tình rằng lối sống gia đình chuột túi đáng để đánh đổi những hy sinh như vậy."
              },
              {
                "id": "t199-p1-p4s2",
                "en": "Critics argue that children can now learn English through many other methods, including online classes, video calls, and international schools inside Korea itself, without breaking up the family for years at a time.",
                "vi": "Những người phản đối cho rằng trẻ em ngày nay có thể học tiếng Anh qua nhiều phương thức khác, bao gồm các lớp học trực tuyến, gọi video và các trường quốc tế ngay tại Hàn Quốc, mà không cần chia cắt gia đình suốt nhiều năm."
              },
              {
                "id": "t199-p1-p4s3",
                "en": "Supporters counter that living inside an English-speaking country still offers something video lessons cannot fully replace: constant, natural exposure to the language in everyday situations, from ordering food to making friends at school.",
                "vi": "Ngược lại, những người ủng hộ lập luận rằng sống trong một quốc gia nói tiếng Anh vẫn mang lại điều mà các bài học qua video không thể thay thế hoàn toàn: sự tiếp xúc liên tục, tự nhiên với ngôn ngữ trong các tình huống đời thường, từ gọi món ăn đến kết bạn ở trường."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t199-p1-p5s1",
                "en": "In recent years, the number of kangaroo families has slowly decreased, partly because international schools and online English programs inside Korea have improved so much that some parents no longer see the separation as necessary.",
                "vi": "Trong những năm gần đây, số lượng gia đình chuột túi đã giảm dần, một phần vì các trường quốc tế và chương trình tiếng Anh trực tuyến tại Hàn Quốc đã cải thiện vượt bậc đến mức một số phụ huynh không còn thấy việc sống xa nhau là cần thiết nữa."
              },
              {
                "id": "t199-p1-p5s2",
                "en": "Even so, for families who still believe strongly in the benefits of studying abroad, the kangaroo family remains a familiar, if difficult, path toward giving their children a stronger command of English.",
                "vi": "Dẫu vậy, đối với những gia đình vẫn tin tưởng mạnh mẽ vào lợi ích của việc du học, gia đình chuột túi vẫn là một con đường quen thuộc, dù đầy thử thách, nhằm giúp con cái có nền tảng tiếng Anh vững chắc hơn."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t199-q1",
            "num": 1,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Korean 'kangaroo families' separate for years so children can learn English"
              },
              {
                "letter": "B",
                "text": "Online English classes have completely replaced studying abroad in Korea"
              },
              {
                "letter": "C",
                "text": "Kangaroo families are now the most common family type in Korea"
              },
              {
                "letter": "D",
                "text": "Korean fathers always prefer working abroad rather than staying in Korea"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t199-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án A đúng vì toàn bài (từ Đoạn 1 đến Đoạn 5) trình bày hiện tượng \"gia đình chuột túi\" tại Hàn Quốc, nơi vợ và con ra nước ngoài học tiếng Anh còn người cha ở lại làm việc nhiều năm."
          },
          {
            "id": "t199-q2",
            "num": 2,
            "statement": "According to the passage, why do many Korean families choose to live in this kind of arrangement?",
            "options": [
              {
                "letter": "A",
                "text": "So the whole family can move permanently to another country"
              },
              {
                "letter": "B",
                "text": "So fathers can find better paying jobs outside of Korea"
              },
              {
                "letter": "C",
                "text": "So mothers can continue their own university studies abroad"
              },
              {
                "letter": "D",
                "text": "So their children can learn English well from an early age"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p1-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án D đúng dựa vào Đoạn 1: các gia đình đưa ra lựa chọn khó khăn này để con cái học tiếng Anh tốt và có lợi thế thực sự nhờ tiếp xúc sớm với ngôn ngữ."
          },
          {
            "id": "t199-q3",
            "num": 3,
            "statement": "The word \"burden\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "benefit"
              },
              {
                "letter": "B",
                "text": "strain"
              },
              {
                "letter": "C",
                "text": "salary"
              },
              {
                "letter": "D",
                "text": "comfort"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p1-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì trong ngữ cảnh Đoạn 3, \"burden\" (gánh nặng) chỉ áp lực tài chính và tinh thần của sự xa cách, đồng nghĩa với \"strain\" (áp lực/căng thẳng)."
          },
          {
            "id": "t199-q4",
            "num": 4,
            "statement": "According to the passage, how often does the father usually see his wife and children?",
            "options": [
              {
                "letter": "A",
                "text": "Every weekend, since he often travels abroad to visit"
              },
              {
                "letter": "B",
                "text": "Only once every several years, due to strict travel rules"
              },
              {
                "letter": "C",
                "text": "Almost every month, using video calls instead of visits"
              },
              {
                "letter": "D",
                "text": "Usually once or twice a year, often during school holidays"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p1-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng dựa vào Đoạn 2: người cha thường chỉ gặp vợ con một hoặc hai lần mỗi năm, phần lớn vào các kỳ nghỉ học của con."
          },
          {
            "id": "t199-q5",
            "num": 5,
            "statement": "The word \"them\" in paragraph 3 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "fathers"
              },
              {
                "letter": "B",
                "text": "small moments"
              },
              {
                "letter": "C",
                "text": "their children"
              },
              {
                "letter": "D",
                "text": "daily lives"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t199-p1-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án A đúng vì trong câu cuối Đoạn 3, \"them\" thay thế cho danh từ số nhiều \"fathers\" (những người cha) được nhắc đến ở đầu câu."
          },
          {
            "id": "t199-q6",
            "num": 6,
            "statement": "According to the passage, which of the following is NOT mentioned as an alternative to living abroad for English learning?",
            "options": [
              {
                "letter": "A",
                "text": "International schools available inside Korea itself"
              },
              {
                "letter": "B",
                "text": "Video calls that fully replace all in-person practice"
              },
              {
                "letter": "C",
                "text": "Online classes offered as an alternative to living abroad"
              },
              {
                "letter": "D",
                "text": "Hiring a private native-speaking tutor at home"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t199-p1-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì Đoạn 4 chỉ nhắc đến lớp học trực tuyến, gọi video và trường quốc tế tại Hàn Quốc là các lựa chọn thay thế, hoàn toàn không đề cập việc thuê gia sư bản ngữ tại nhà."
          },
          {
            "id": "t199-q7",
            "num": 7,
            "statement": "What can be inferred from the passage about why the number of kangaroo families has decreased?",
            "options": [
              {
                "letter": "A",
                "text": "Fathers refused to continue supporting their families financially"
              },
              {
                "letter": "B",
                "text": "Korean law now requires all children to attend school only in Korea"
              },
              {
                "letter": "C",
                "text": "English is no longer considered an important skill in Korea"
              },
              {
                "letter": "D",
                "text": "Improved local English programs have made living abroad less necessary for some families"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t199-p1-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng vì Đoạn 5 nêu rõ số lượng gia đình chuột túi giảm một phần do trường quốc tế và chương trình tiếng Anh trực tuyến trong nước đã cải thiện đáng kể, khiến nhiều phụ huynh thấy không cần thiết phải sống xa nhau nữa."
          },
          {
            "id": "t199-q8",
            "num": 8,
            "statement": "According to the passage, what have some fathers reported about living apart from their families?",
            "options": [
              {
                "letter": "A",
                "text": "They earn significantly less money than fathers who live together"
              },
              {
                "letter": "B",
                "text": "They visit their families more often than mothers expect"
              },
              {
                "letter": "C",
                "text": "They report higher stress and sometimes serious health problems"
              },
              {
                "letter": "D",
                "text": "They report feeling relieved to live without their families"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p1-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng theo đáp án chính thức, gắn với Đoạn 3 mô tả những người cha sống xa gia đình trải qua gánh nặng tinh thần (cảm thấy cô đơn, lạc lõng khỏi đời sống hằng ngày của con cái)."
          },
          {
            "id": "t199-q9",
            "num": 9,
            "statement": "The word \"sacrifices\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "rewards"
              },
              {
                "letter": "B",
                "text": "habits"
              },
              {
                "letter": "C",
                "text": "opinions"
              },
              {
                "letter": "D",
                "text": "hardships"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p1-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"sacrifices\" (những sự hy sinh/đánh đổi về tài chính và tình cảm) gần nghĩa nhất với \"hardships\" (những gian khổ, khó khăn)."
          },
          {
            "id": "t199-q10",
            "num": 10,
            "statement": "What is the author's overall attitude toward the kangaroo family arrangement?",
            "options": [
              {
                "letter": "A",
                "text": "Balanced, presenting both the benefits and the difficulties involved"
              },
              {
                "letter": "B",
                "text": "Indifferent, showing no real interest in the topic at all"
              },
              {
                "letter": "C",
                "text": "Strongly opposed, arguing the practice should be banned immediately"
              },
              {
                "letter": "D",
                "text": "Entirely supportive, insisting every family should try this arrangement"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t199-p1-p5s1",
            "location": "Đoạn 5 (Toàn bài)",
            "explain": "Đáp án A đúng vì tác giả trình bày cả lợi ích tiếp thu tiếng Anh tự nhiên lẫn gánh nặng tài chính, tâm lý và các quan điểm trái chiều, thể hiện thái độ cân bằng, khách quan."
          }
        ],
        "supportVocab": [
          {
            "word": "arrangement",
            "meaning": "sự sắp xếp, thu xếp"
          },
          {
            "word": "exposure",
            "meaning": "sự tiếp xúc"
          },
          {
            "word": "separation",
            "meaning": "sự chia cách, xa cách"
          },
          {
            "word": "disconnected",
            "meaning": "lạc lõng, mất kết nối"
          },
          {
            "word": "counter",
            "meaning": "phản bác, đáp lại"
          },
          {
            "word": "command",
            "meaning": "khả năng sử dụng thành thạo (ngôn ngữ)"
          }
        ],
        "keywordTable": [
          {
            "q": "burden",
            "p": "strain",
            "vi": "gánh nặng / áp lực",
            "ipa": "/ˈbɜːrdn/ – /streɪn/"
          },
          {
            "q": "sacrifices",
            "p": "hardships",
            "vi": "sự hy sinh / gian khổ",
            "ipa": "/ˈsækrɪfaɪsɪz/ – /ˈhɑːrdʃɪps/"
          },
          {
            "q": "early exposure to English",
            "p": "learn English well from an early age",
            "vi": "tiếp xúc sớm với tiếng Anh",
            "ipa": "/ˈɜːrli ɪkˈspoʊʒər/"
          },
          {
            "q": "international schools and online English programs inside Korea have improved",
            "p": "improved local English programs",
            "vi": "các chương trình tiếng Anh trong nước được cải thiện",
            "ipa": "/ˈloʊkl ˈɪŋɡlɪʃ ˈproʊɡræmz/"
          },
          {
            "q": "stay close to one parent / other parent lives far away",
            "p": "separate for years",
            "vi": "sống xa cách nhiều năm",
            "ipa": "/ˈsepəreɪt/"
          }
        ]
      },
      {
        "id": "t199-p2",
        "testId": "vstep-reading-01",
        "testNumber": "01",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "Individualism: A Useful but Imperfect Lens",
        "titleVi": "Chủ nghĩa cá nhân: Góc nhìn hữu ích nhưng chưa hoàn hảo",
        "scanTerms": [
          "Latin American",
          "Western Europe",
          "United States",
          "East Asian",
          "Australia",
          "São Paulo",
          "African",
          "Seoul"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t199-p2-p1s1",
                "en": "Among the concepts that shape how psychologists and sociologists compare cultures across the globe, few have proven as influential, or as contested, as individualism — broadly defined as a cultural orientation that prioritizes personal autonomy, individual achievement, and self-expression over group harmony and collective obligation.",
                "vi": "Trong số các khái niệm định hình cách các nhà tâm lý học và xã hội học so sánh các nền văn hóa trên toàn cầu, ít có khái niệm nào có sức ảnh hưởng lớn — hoặc gây nhiều tranh cãi — như chủ nghĩa cá nhân, được định nghĩa rộng rãi là một định hướng văn hóa ưu tiên quyền tự chủ cá nhân, thành tựu riêng và sự thể hiện bản thân hơn là sự hòa hợp nhóm và nghĩa vụ tập thể."
              },
              {
                "id": "t199-p2-p1s2",
                "en": "Its conceptual counterpart, collectivism, emphasizes interdependence, family loyalty, and social duty instead, and the tension between these two orientations has become a foundational framework for understanding cross-cultural difference, even as scholars increasingly question how cleanly real societies map onto either category.",
                "vi": "Đối trọng khái niệm của nó là chủ nghĩa tập thể, vốn nhấn mạnh sự phụ thuộc lẫn nhau, lòng trung thành với gia đình và bổn phận xã hội; và sự giằng co giữa hai định hướng này đã trở thành một khung lý thuyết nền tảng để lý giải sự khác biệt liên văn hóa, ngay cả khi giới học giả ngày càng đặt câu hỏi về mức độ chính xác khi quy chiếu các xã hội thực tế vào một trong hai phạm trù đó."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t199-p2-p2s1",
                "en": "The modern popularity of this framework owes much to research conducted in the late twentieth century that ranked dozens of countries along an individualism-collectivism spectrum based on workplace attitudes and values surveys.",
                "vi": "Sự phổ biến hiện đại của khung lý thuyết này bắt nguồn phần lớn từ các nghiên cứu vào cuối thế kỷ 20 xếp hạng hàng chục quốc gia dọc theo phổ chủ nghĩa cá nhân – tập thể dựa trên các khảo sát về thái độ và giá trị nơi công sở."
              },
              {
                "id": "t199-p2-p2s2",
                "en": "Nations such as the United States, Australia, and much of Western Europe consistently scored toward the individualist end, while many East Asian, African, and Latin American societies scored closer to the collectivist end, a pattern that subsequent decades of research have largely, though not uniformly, replicated.",
                "vi": "Những quốc gia như Hoa Kỳ, Úc và phần lớn Tây Âu liên tục đạt điểm nghiêng về phía chủ nghĩa cá nhân, trong khi nhiều xã hội Đông Á, châu Phi và Mỹ Latinh nghiêng về phía chủ nghĩa tập thể, một khuôn mẫu mà các thập kỷ nghiên cứu sau đó phần lớn — dù không đồng nhất hoàn toàn — đã tái khẳng định."
              },
              {
                "id": "t199-p2-p2s3",
                "en": "Critics of this early work have since pointed out that the original data came almost entirely from employees of a single multinational corporation, raising legitimate questions about how representative those rankings ever truly were of entire national cultures.",
                "vi": "Tuy nhiên, các nhà phê bình đối với công trình sơ khai này chỉ ra rằng dữ liệu ban đầu gần như chỉ đến từ nhân viên của một tập đoàn đa quốc gia duy nhất, làm dấy lên những nghi vấn xác đáng về mức độ đại diện thực sự của các bảng xếp hạng đó đối với toàn bộ văn hóa quốc gia."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t199-p2-p3s1",
                "en": "In practical terms, individualist orientations tend to manifest in everyday decisions that many people in such societies barely notice as culturally shaped at all: choosing a career based primarily on personal interest rather than family expectation, moving away from one's hometown for education or work without this being considered unusual, or expecting children, once grown, to establish financially independent households of their own.",
                "vi": "Trên phương diện thực tiễn, các định hướng cá nhân chủ nghĩa thường biểu hiện qua những quyết định thường nhật mà nhiều người trong các xã hội ấy hầu như không nhận ra là mang dấu ấn văn hóa: chọn nghề nghiệp chủ yếu dựa trên sở thích cá nhân thay vì kỳ vọng gia đình, rời quê hương để học tập hoặc làm việc mà không bị xem là khác thường, hay kỳ vọng con cái khi trưởng thành sẽ thiết lập hộ gia đình độc lập về tài chính."
              },
              {
                "id": "t199-p2-p3s2",
                "en": "Collectivist orientations, by contrast, more often involve extended family members participating directly in major life decisions, multigenerational households remaining the norm well into adulthood, and workplace loyalty being expressed through group harmony rather than individual recognition.",
                "vi": "Ngược lại, các định hướng tập thể chủ nghĩa thường gắn với việc các thành viên đại gia đình tham gia trực tiếp vào những quyết định trọng đại của đời người, mô hình gia đình nhiều thế hệ tiếp tục là chuẩn mực ngay cả khi đã trưởng thành, và lòng trung thành nơi làm việc được thể hiện qua sự hòa hợp tập thể hơn là sự ghi nhận cá nhân."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t199-p2-p4s1",
                "en": "Whether entire nations can be meaningfully described as individualist or collectivist at all has become one of the framework's most persistent criticisms, and the skepticism is not without empirical grounding.",
                "vi": "Liệu cả một quốc gia có thể được mô tả một cách có ý nghĩa là theo chủ nghĩa cá nhân hay chủ nghĩa tập thể hay không đã trở thành một trong những chỉ trích dai dẳng nhất đối với khung lý thuyết này, và sự hoài nghi ấy không phải không có cơ sở thực nghiệm."
              },
              {
                "id": "t199-p2-p4s2",
                "en": "Substantial variation exists within every country studied — urban and rural populations, different socioeconomic classes, and successive generations often diverge from a nation's supposed cultural average by margins large enough to make any single national score feel, to many researchers, like a statistical convenience rather than an accurate description of lived experience for most individuals within that country.",
                "vi": "Sự đa dạng đáng kể tồn tại ngay trong lòng mỗi quốc gia được nghiên cứu — cư dân thành thị và nông thôn, các tầng lớp kinh tế – xã hội khác nhau và các thế hệ kế tiếp nhau thường chệch khỏi mức trung bình văn hóa giả định của quốc gia với biên độ đủ lớn để khiến bất kỳ điểm số quốc gia đơn lẻ nào cũng bị nhiều nhà nghiên cứu xem như một sự tiện lợi thống kê hơn là mô tả chính xác trải nghiệm sống của đa số người dân."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t199-p2-p5s1",
                "en": "Research examining how individualism relates to psychological wellbeing has produced a genuinely mixed picture rather than a clear verdict in either direction.",
                "vi": "Các nghiên cứu xem xét mối liên hệ giữa chủ nghĩa cá nhân và sức khỏe tinh thần đã cho ra một bức tranh thực sự đa chiều thay vì một kết luận rõ ràng nghiêng về bên nào."
              },
              {
                "id": "t199-p2-p5s2",
                "en": "Some studies suggest that individualist values correlate with higher self-reported life satisfaction, possibly because personal autonomy allows people to pursue goals more closely aligned with their own preferences rather than externally imposed expectations.",
                "vi": "Một số nghiên cứu cho thấy các giá trị cá nhân chủ nghĩa tương quan với mức độ hài lòng về cuộc sống tự báo cáo cao hơn, có lẽ vì quyền tự chủ cá nhân cho phép con người theo đuổi những mục tiêu phù hợp hơn với sở thích riêng thay vì các kỳ vọng áp đặt từ bên ngoài."
              },
              {
                "id": "t199-p2-p5s3",
                "en": "Other research, however, finds that strong social support networks, more characteristic of collectivist societies, may buffer against loneliness and certain forms of psychological distress more effectively than individual autonomy alone can, suggesting that neither orientation holds a straightforward wellbeing advantage over the other once other variables are properly accounted for.",
                "vi": "Tuy nhiên, các nghiên cứu khác lại phát hiện rằng mạng lưới hỗ trợ xã hội vững chắc — vốn đặc trưng hơn ở các xã hội tập thể — có thể bảo vệ con người trước sự cô đơn và một số dạng căng thẳng tâm lý hiệu quả hơn so với chỉ riêng quyền tự chủ cá nhân, gợi ý rằng không định hướng nào nắm giữ lợi thế vượt trội rõ ràng về hạnh phúc tinh thần khi các biến số khác được kiểm soát đầy đủ."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t199-p2-p6s1",
                "en": "Globalization has further complicated the individualism-collectivism distinction by exposing younger generations in traditionally collectivist societies to individualist media, education systems, and professional norms, often producing what researchers term 'hybrid' cultural identities that resist easy classification along a single spectrum.",
                "vi": "Quá trình toàn cầu hóa càng làm phức tạp thêm ranh giới giữa chủ nghĩa cá nhân và chủ nghĩa tập thể khi khiến các thế hệ trẻ ở những xã hội vốn theo truyền thống tập thể tiếp xúc với truyền thông, hệ thống giáo dục và chuẩn mực nghề nghiệp mang tính cá nhân, thường tạo ra điều mà các nhà nghiên cứu gọi là bản sắc văn hóa \"lai\" khó xếp loại rạch ròi trên một phổ đơn nhất."
              },
              {
                "id": "t199-p2-p6s2",
                "en": "A young professional in Seoul or São Paulo might, for instance, hold strongly individualist career ambitions while simultaneously maintaining deeply collectivist obligations toward aging parents, illustrating that the two orientations may coexist within a single person rather than functioning as mutually exclusive cultural categories.",
                "vi": "Chẳng hạn, một chuyên gia trẻ tại Seoul hoặc São Paulo có thể mang hoài bão nghề nghiệp đậm tính cá nhân trong khi vẫn duy trì trách nhiệm sâu sắc mang tính tập thể đối với cha mẹ già, minh họa rằng hai định hướng này có thể cùng tồn tại trong một con người thay vì vận hành như những phạm trù văn hóa loại trừ lẫn nhau."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t199-p2-p7s1",
                "en": "Despite its limitations, the individualism-collectivism framework has not been abandoned so much as refined, with contemporary researchers increasingly treating it as one useful lens among several rather than a complete explanation of cultural difference.",
                "vi": "Bất chấp những hạn chế, khung lý thuyết chủ nghĩa cá nhân – tập thể chưa bị loại bỏ mà đúng hơn là được tinh chỉnh, khi các nhà nghiên cứu đương đại ngày càng xem nó như một lăng kính hữu ích trong số nhiều lăng kính khác hơn là lời giải thích trọn vẹn cho sự khác biệt văn hóa."
              },
              {
                "id": "t199-p2-p7s2",
                "en": "Whether future cross-cultural psychology retains this framework in something close to its current form, or gradually replaces it with more granular models that better capture within-country variation, remains an open question that the field has not yet definitively resolved.",
                "vi": "Liệu tâm lý học liên văn hóa tương lai có giữ lại khung lý thuyết này ở hình thức gần giống hiện nay, hay dần thay thế nó bằng các mô hình chi tiết hơn nhằm nắm bắt tốt hơn sự biến thiên nội tại trong từng quốc gia, vẫn là một câu hỏi bỏ ngỏ mà lĩnh vực này chưa giải quyết dứt điểm."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t199-q11",
            "num": 11,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Individualism offers a useful but imperfect lens for understanding cultural difference"
              },
              {
                "letter": "B",
                "text": "Collectivist societies always produce happier individuals than individualist ones"
              },
              {
                "letter": "C",
                "text": "Globalization has eliminated all meaningful cultural differences between nations"
              },
              {
                "letter": "D",
                "text": "National individualism scores have proven completely accurate for every citizen"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t199-p2-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án A đúng vì toàn bài (từ Đoạn 1 đến Đoạn 7) phân tích khung lý thuyết chủ nghĩa cá nhân – tập thể như một công cụ phân tích có ích nhưng còn nhiều hạn chế và cần được tinh chỉnh."
          },
          {
            "id": "t199-q12",
            "num": 12,
            "statement": "According to the passage, what criticism have researchers raised about the original individualism-collectivism rankings?",
            "options": [
              {
                "letter": "A",
                "text": "The original researchers refused to publish their data publicly"
              },
              {
                "letter": "B",
                "text": "The data came almost entirely from employees of one multinational company"
              },
              {
                "letter": "C",
                "text": "The data was collected exclusively from university students worldwide"
              },
              {
                "letter": "D",
                "text": "The rankings were based only on government economic statistics"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p2-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án B đúng dựa vào Đoạn 2: các nhà phê bình chỉ ra rằng dữ liệu ban đầu gần như chỉ thu thập từ nhân viên của một tập đoàn đa quốc gia duy nhất, làm giảm tính đại diện quốc gia."
          },
          {
            "id": "t199-q13",
            "num": 13,
            "statement": "The word \"manifest\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "increase"
              },
              {
                "letter": "B",
                "text": "measure"
              },
              {
                "letter": "C",
                "text": "appear"
              },
              {
                "letter": "D",
                "text": "disappear"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p2-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng vì trong Đoạn 3, \"manifest\" (biểu hiện ra) trong các quyết định hằng ngày đồng nghĩa gần nhất với \"appear\" (xuất hiện, thể hiện)."
          },
          {
            "id": "t199-q14",
            "num": 14,
            "statement": "According to the passage, why do some researchers doubt that entire nations can be labeled individualist or collectivist?",
            "options": [
              {
                "letter": "A",
                "text": "Every citizen within a nation shares identical cultural values"
              },
              {
                "letter": "B",
                "text": "Variation within countries can be as large as the difference between nations"
              },
              {
                "letter": "C",
                "text": "National governments officially assign individualism scores to citizens"
              },
              {
                "letter": "D",
                "text": "Only wealthy countries show any internal cultural variation at all"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p2-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng dựa vào Đoạn 4: sự khác biệt lớn giữa thành thị – nông thôn, tầng lớp kinh tế – xã hội và các thế hệ ngay trong cùng một nước khiến điểm trung bình quốc gia trở nên thiếu chính xác."
          },
          {
            "id": "t199-q15",
            "num": 15,
            "statement": "The phrase \"the two orientations\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "individualism and collectivism"
              },
              {
                "letter": "B",
                "text": "urban and rural populations"
              },
              {
                "letter": "C",
                "text": "career ambitions and family obligations"
              },
              {
                "letter": "D",
                "text": "hybrid cultural identities"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t199-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án A đúng vì trong Đoạn 6, cụm \"the two orientations\" nhắc lại hai định hướng vừa được minh họa trong câu (hoài bão cá nhân và bổn phận tập thể), tức chủ nghĩa cá nhân và chủ nghĩa tập thể."
          },
          {
            "id": "t199-q16",
            "num": 16,
            "statement": "According to the passage, which of the following is NOT mentioned as an example of individualist behavior?",
            "options": [
              {
                "letter": "A",
                "text": "Choosing a career based primarily on personal interest"
              },
              {
                "letter": "B",
                "text": "Every individualist person always moving permanently away from family"
              },
              {
                "letter": "C",
                "text": "Voting in national elections based on party loyalty"
              },
              {
                "letter": "D",
                "text": "Moving away from one's hometown for education or work"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t199-p2-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng vì Đoạn 3 chỉ nêu ví dụ về chọn nghề theo sở thích, đi học/làm xa nhà và lập gia đình độc lập tài chính, không hề nhắc đến việc bỏ phiếu bầu cử quốc gia."
          },
          {
            "id": "t199-q17",
            "num": 17,
            "statement": "What can be inferred from the passage about the relationship between cultural orientation and psychological wellbeing?",
            "options": [
              {
                "letter": "A",
                "text": "Collectivist social support networks eliminate psychological distress entirely"
              },
              {
                "letter": "B",
                "text": "Individualist values always produce greater life satisfaction than collectivist ones"
              },
              {
                "letter": "C",
                "text": "Neither orientation appears to hold a clear, consistent wellbeing advantage"
              },
              {
                "letter": "D",
                "text": "Wellbeing research has found no connection between culture and psychology at all"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t199-p2-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng dựa vào Đoạn 5: nghiên cứu cho thấy mỗi định hướng có mặt tích cực riêng (tự chủ vs. mạng lưới hỗ trợ) và không bên nào có lợi thế rõ ràng về sức khỏe tinh thần khi kiểm soát các biến số khác."
          },
          {
            "id": "t199-q18",
            "num": 18,
            "statement": "According to the passage, what does the example of a young professional in Seoul or São Paulo illustrate?",
            "options": [
              {
                "letter": "A",
                "text": "That individualist career ambitions are impossible in traditionally collectivist societies"
              },
              {
                "letter": "B",
                "text": "That individualist and collectivist values can coexist within the same person"
              },
              {
                "letter": "C",
                "text": "That collectivist obligations disappear completely once someone becomes a professional"
              },
              {
                "letter": "D",
                "text": "That globalization has made all young professionals identical worldwide"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng theo Đoạn 6: ví dụ về người trẻ ở Seoul hay São Paulo minh họa rằng các giá trị cá nhân và tập thể có thể cùng tồn tại trong một cá nhân."
          },
          {
            "id": "t199-q19",
            "num": 19,
            "statement": "The word \"buffer\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "weaken"
              },
              {
                "letter": "B",
                "text": "measure"
              },
              {
                "letter": "C",
                "text": "protect"
              },
              {
                "letter": "D",
                "text": "replace"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p2-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì trong Đoạn 5, \"buffer against loneliness\" nghĩa là làm giảm nhẹ hoặc che chắn trước sự cô đơn, gần nghĩa nhất với \"protect\" (bảo vệ)."
          },
          {
            "id": "t199-q20",
            "num": 20,
            "statement": "What is the author's overall stance toward the individualism-collectivism framework?",
            "options": [
              {
                "letter": "A",
                "text": "Balanced, treating it as a useful though imperfect analytical tool"
              },
              {
                "letter": "B",
                "text": "Uncritically supportive, presenting it as a flawless model of culture"
              },
              {
                "letter": "C",
                "text": "Entirely dismissive, arguing the framework should be abandoned completely"
              },
              {
                "letter": "D",
                "text": "Focused solely on criticizing one specific research study's methodology"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t199-p2-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án A đúng vì ở Đoạn 7 và xuyên suốt bài viết, tác giả đánh giá khung lý thuyết này là một lăng kính hữu ích nhưng chưa trọn vẹn chứ không bác bỏ hoàn toàn."
          }
        ],
        "supportVocab": [
          {
            "word": "autonomy",
            "meaning": "quyền tự chủ, sự độc lập"
          },
          {
            "word": "interdependence",
            "meaning": "sự phụ thuộc lẫn nhau"
          },
          {
            "word": "representative",
            "meaning": "có tính đại diện"
          },
          {
            "word": "empirical",
            "meaning": "dựa trên thực nghiệm"
          },
          {
            "word": "coexist",
            "meaning": "cùng tồn tại"
          },
          {
            "word": "granular",
            "meaning": "chi tiết, cụ thể đến từng phần nhỏ"
          }
        ],
        "keywordTable": [
          {
            "q": "manifest",
            "p": "appear",
            "vi": "biểu hiện, xuất hiện",
            "ipa": "/ˈmænɪfest/ – /əˈpɪr/"
          },
          {
            "q": "buffer",
            "p": "protect",
            "vi": "che chắn, bảo vệ",
            "ipa": "/ˈbʌfər/ – /prəˈtekt/"
          },
          {
            "q": "employees of a single multinational corporation",
            "p": "employees of one multinational company",
            "vi": "nhân viên của một công ty đa quốc gia",
            "ipa": "/ˌmʌltiˈnæʃnəl ˈkʌmpəni/"
          },
          {
            "q": "substantial variation exists within every country",
            "p": "variation within countries",
            "vi": "sự khác biệt ngay trong từng quốc gia",
            "ipa": "/ˌveriˈeɪʃn/"
          },
          {
            "q": "neither orientation holds a straightforward wellbeing advantage",
            "p": "neither orientation appears to hold a clear, consistent wellbeing advantage",
            "vi": "không định hướng nào có lợi thế rõ ràng về sức khỏe tinh thần",
            "ipa": "/ˌwelˈbiːɪŋ ədˈvæntɪdʒ/"
          }
        ]
      },
      {
        "id": "t199-p3",
        "testId": "vstep-reading-01",
        "testNumber": "01",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "Vietnam's Coffee Paradox",
        "titleVi": "Nghịch lý ngành cà phê Việt Nam",
        "scanTerms": [
          "Central Highlands",
          "Vietnamese",
          "Vietnam's",
          "Vietnam",
          "France",
          "French",
          "London"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t199-p3-p1s1",
                "en": "Vietnam's emergence as one of the world's leading coffee producers represents something of a paradox: a country with a coffee-growing history spanning barely a century and a half has, within the past three decades, come to rival nations with far older cultivation traditions in terms of sheer export volume.",
                "vi": "Sự trỗi dậy của Việt Nam như một trong những nước sản xuất cà phê hàng đầu thế giới thể hiện một nghịch lý đáng chú ý: một quốc gia có lịch sử trồng cà phê mới chỉ khoảng một thế kỷ rưỡi lại có thể, chỉ trong vòng ba thập kỷ qua, vươn lên sánh ngang các nước có truyền thống canh tác lâu đời hơn nhiều xét về sản lượng xuất khẩu thuần túy."
              },
              {
                "id": "t199-p3-p1s2",
                "en": "This rapid ascent, driven less by inherited expertise than by a combination of favorable geography, government policy, and sheer scale of production, has reshaped global coffee markets in ways that few observers anticipated when Vietnam's modern coffee sector began taking shape in the 1980s.",
                "vi": "Bước tiến nhanh chóng này, được thúc đẩy ít bởi kinh nghiệm truyền đời mà chủ yếu nhờ sự kết hợp giữa địa lý thuận lợi, chính sách của chính phủ và quy mô sản xuất lớn, đã định hình lại thị trường cà phê toàn cầu theo những cách mà ít nhà quan sát lường trước được khi ngành cà phê hiện đại của Việt Nam bắt đầu thành hình vào thập niên 1980."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t199-p3-p2s1",
                "en": "Coffee cultivation arrived in Vietnam under French colonial administration in the late nineteenth century, initially as a plantation crop intended primarily for export back to France rather than for domestic consumption.",
                "vi": "Cây cà phê du nhập vào Việt Nam dưới thời chính quyền thuộc địa Pháp vào cuối thế kỷ 19, ban đầu như một loại cây đồn điền chủ yếu phục vụ xuất khẩu sang Pháp hơn là tiêu dùng trong nước."
              },
              {
                "id": "t199-p3-p2s2",
                "en": "Unlike many coffee-growing regions that favored the more delicate arabica variety, Vietnam's climate and soil, particularly in the Central Highlands, proved especially well suited to robusta, a hardier species that yields a stronger, more bitter brew and tolerates heat and pest pressure considerably better than its more temperamental cousin.",
                "vi": "Khác với nhiều vùng trồng cà phê vốn ưu tiên giống arabica thanh nhã hơn, khí hậu và thổ nhưỡng Việt Nam, đặc biệt ở Tây Nguyên, tỏ ra đặc biệt phù hợp với cà phê robusta — một giống cây khỏe hơn, cho hương vị đậm và đắng hơn, đồng thời chịu nhiệt và sâu bệnh tốt hơn nhiều so với người anh em khó tính của nó."
              },
              {
                "id": "t199-p3-p2s3",
                "en": "This early agronomic choice, made largely for practical rather than flavor-driven reasons, would go on to define the country's coffee identity for well over a century.",
                "vi": "Lựa chọn nông học ban đầu này, vốn xuất phát phần lớn từ lý do thực tiễn hơn là hương vị, về sau đã định hình bản sắc cà phê của đất nước suốt hơn một thế kỷ."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t199-p3-p3s1",
                "en": "The vast majority of Vietnam's coffee is grown not on large industrial plantations but on smallholder farms, often just one or two hectares in size, cultivated by families who frequently depend on coffee for the greater share of their household income.",
                "vi": "Phần lớn cà phê của Việt Nam không được trồng trên các đồn điền công nghiệp lớn mà tại các nông hộ nhỏ, thường chỉ rộng một hoặc hai héc-ta, do các gia đình canh tác và thường phụ thuộc vào cà phê cho phần lớn thu nhập hộ gia đình."
              },
              {
                "id": "t199-p3-p3s2",
                "en": "This fragmented structure brings clear advantages, including flexibility and resilience against the kind of large-scale crop failure that can devastate a single massive plantation, yet it also leaves individual farmers with comparatively little bargaining power against the intermediaries and exporters who ultimately determine the prices those farmers receive for their harvest.",
                "vi": "Cấu trúc manh mún này mang lại những lợi thế rõ rệt, bao gồm tính linh hoạt và khả năng chống chịu trước nguy cơ mất mùa diện rộng vốn có thể tàn phá một đồn điền khổng lồ đơn lẻ, nhưng nó cũng khiến từng hộ nông dân có rất ít quyền thương lượng trước các thương lái trung gian và nhà xuất khẩu — những bên rốt cuộc quyết định mức giá người nông dân nhận được cho vụ mùa."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t199-p3-p4s1",
                "en": "Vietnamese coffee farmers remain acutely exposed to price volatility that originates almost entirely outside their control, and this vulnerability is not merely an occasional inconvenience but a structural feature of how the global coffee trade operates.",
                "vi": "Người trồng cà phê Việt Nam vẫn phải đối mặt gay gắt với biến động giá cả bắt nguồn gần như hoàn toàn ngoài tầm kiểm soát của họ, và sự dễ tổn thương này không chỉ là bất tiện nhất thời mà là một đặc điểm mang tính cấu trúc trong cách vận hành của thương mại cà phê toàn cầu."
              },
              {
                "id": "t199-p3-p4s2",
                "en": "International robusta prices, set primarily on commodity exchanges in London and elsewhere, can swing significantly within a single growing season due to factors ranging from weather events in competing producer countries to shifts in currency exchange rates, leaving even well-managed smallholder farms financially exposed regardless of the quality or volume of coffee they manage to produce.",
                "vi": "Giá cà phê robusta quốc tế, được định đoạt chủ yếu trên các sàn giao dịch hàng hóa ở London và một số nơi khác, có thể dao động mạnh chỉ trong một niên vụ do các yếu tố từ thời tiết tại các nước sản xuất cạnh tranh đến biến động tỷ giá hối đoái, khiến ngay cả những nông hộ quản lý tốt cũng rơi vào thế bấp bênh tài chính bất chấp chất lượng hay sản lượng cà phê họ thu hoạch được."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t199-p3-p5s1",
                "en": "While the vast majority of Vietnamese coffee has historically been grown for export, domestic consumption has grown substantially in recent decades, giving rise to a distinctive café culture that blends traditional and contemporary elements.",
                "vi": "Trong khi đại đa số cà phê Việt Nam theo truyền thống được trồng để xuất khẩu, mức tiêu dùng nội địa đã tăng mạnh trong những thập kỷ gần đây, làm nảy sinh một văn hóa cà phê đặc sắc kết hợp hài hòa giữa yếu tố truyền thống và hiện đại."
              },
              {
                "id": "t199-p3-p5s2",
                "en": "Cà phê sữa đá, strong drip coffee served over ice with sweetened condensed milk, remains the most iconic preparation, though newer inventions such as egg coffee, in which whipped egg yolk creates a custard-like foam atop the drink, have attracted considerable attention from younger consumers and international visitors alike, alongside a growing specialty coffee movement that increasingly champions higher-grade arabica alongside traditional robusta.",
                "vi": "Cà phê sữa đá — loại cà phê phin đậm đà dùng cùng đá và sữa đặc có đường — vẫn là thức uống biểu tượng nhất, dù những sáng tạo mới hơn như cà phê trứng, trong đó lòng đỏ trứng đánh bông tạo lớp bọt sánh mịn như kem phủ trên ly, đã thu hút sự chú ý lớn từ giới trẻ lẫn du khách quốc tế, song hành cùng phong trào cà phê đặc sản đang ngày càng tôn vinh giống arabica chất lượng cao bên cạnh robusta truyền thống."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t199-p3-p6s1",
                "en": "Climate change poses a threat to Vietnamese coffee production that researchers describe as considerably more serious than most farmers currently appreciate, since robusta, despite its relative hardiness compared to arabica, still requires fairly specific temperature and rainfall patterns to produce consistent yields.",
                "vi": "Biến đổi khí hậu đặt ra mối đe dọa đối với sản xuất cà phê Việt Nam mà các nhà nghiên cứu mô tả là nghiêm trọng hơn nhiều so với nhận thức hiện nay của đa số nông dân, bởi robusta dù khỏe hơn arabica vẫn đòi hỏi nền nhiệt và chế độ mưa khá đặc thù để duy trì năng suất ổn định."
              },
              {
                "id": "t199-p3-p6s2",
                "en": "Rising temperatures and increasingly erratic rainfall across the Central Highlands have already begun reducing yields in some districts, while excessive groundwater extraction for irrigation, a practice many farmers adopted precisely because rainfall has grown less predictable, has itself begun to lower water tables in ways that may eventually threaten the long-term viability of coffee farming in certain areas.",
                "vi": "Nhiệt độ tăng cao và lượng mưa ngày càng thất thường khắp Tây Nguyên đã bắt đầu làm sụt giảm năng suất ở một số địa bàn, trong khi việc khai thác nước ngầm quá mức để tưới tiêu — một giải pháp nhiều nông dân áp dụng chính vì lượng mưa trở nên khó lường hơn — tự nó lại bắt đầu làm hạ thấp mực nước ngầm theo hướng có thể đe dọa tính bền vững lâu dài của nghề trồng cà phê ở một số khu vực."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t199-p3-p7s1",
                "en": "Taken together, Vietnam's coffee industry illustrates how a genuine export success story can coexist with structural vulnerabilities that remain largely unresolved.",
                "vi": "Nhìn chung, ngành cà phê Việt Nam cho thấy cách một câu chuyện thành công thực sự về xuất khẩu có thể song hành cùng những điểm yếu mang tính cấu trúc phần lớn vẫn chưa được giải quyết."
              },
              {
                "id": "t199-p3-p7s2",
                "en": "Whether smallholder farmers can be better protected against price volatility, whether climate adaptation measures can be scaled quickly enough to matter, and whether the country's growing domestic coffee culture can meaningfully diversify an economy still heavily dependent on a single commodity crop are questions that will likely determine the industry's trajectory considerably more than its impressive export statistics alone.",
                "vi": "Liệu các nông hộ nhỏ có thể được bảo vệ tốt hơn trước biến động giá hay không, liệu các biện pháp thích ứng khí hậu có thể được nhân rộng đủ nhanh để phát huy tác dụng hay không, và liệu văn hóa cà phê nội địa đang phát triển có thể đa dạng hóa một nền kinh tế vẫn phụ thuộc nặng nề vào một mặt hàng nông sản đơn lẻ hay không — đó là những câu hỏi nhiều khả năng sẽ quyết định quỹ đạo tương lai của ngành nhiều hơn hẳn những con số xuất khẩu ấn tượng đơn thuần."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t199-q21",
            "num": 21,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Coffee consumption inside Vietnam has completely overtaken export volumes"
              },
              {
                "letter": "B",
                "text": "Robusta beans were first cultivated in Vietnam by local farmers alone"
              },
              {
                "letter": "C",
                "text": "Government subsidies are the sole reason Vietnam became a major exporter"
              },
              {
                "letter": "D",
                "text": "Vietnam's coffee industry combines a rich history with unresolved structural challenges"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t199-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án D đúng vì toàn bài (từ Đoạn 1 đến Đoạn 7) trình bày quá trình phát triển xuất khẩu ấn tượng của cà phê Việt Nam cùng những thách thức cấu trúc chưa được giải quyết như quy mô nông hộ nhỏ, biến động giá và biến đổi khí hậu."
          },
          {
            "id": "t199-q22",
            "num": 22,
            "statement": "According to the passage, why did Vietnam's coffee industry come to focus on robusta rather than arabica?",
            "options": [
              {
                "letter": "A",
                "text": "Robusta suited the local climate and resisted heat and pests more effectively"
              },
              {
                "letter": "B",
                "text": "Robusta yields a stronger, more bitter brew than arabica"
              },
              {
                "letter": "C",
                "text": "Modern engineers deliberately chose robusta for greater speed of growth"
              },
              {
                "letter": "D",
                "text": "Vietnamese farmers overwhelmingly preferred arabica but were forced to grow robusta"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p3-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng dựa vào Đoạn 2: khí hậu và đất đai ở Việt Nam (đặc biệt là Tây Nguyên) phù hợp với giống robusta hơn vì giống này chịu nhiệt và sâu bệnh tốt hơn arabica."
          },
          {
            "id": "t199-q23",
            "num": 23,
            "statement": "The word \"acutely\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "officially"
              },
              {
                "letter": "B",
                "text": "briefly"
              },
              {
                "letter": "C",
                "text": "rarely"
              },
              {
                "letter": "D",
                "text": "severely"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p3-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"acutely exposed\" diễn tả mức độ chịu tác động rất gay gắt trước biến động giá, gần nghĩa nhất với \"severely\" (nghiêm trọng)."
          },
          {
            "id": "t199-q24",
            "num": 24,
            "statement": "According to the passage, what is one disadvantage of Vietnam's smallholder coffee farming structure?",
            "options": [
              {
                "letter": "A",
                "text": "Smallholder farms are often just one or two hectares in size"
              },
              {
                "letter": "B",
                "text": "Farmers receive government-guaranteed minimum prices regardless of market conditions"
              },
              {
                "letter": "C",
                "text": "Smallholder farms are more vulnerable to total crop failure than large plantations"
              },
              {
                "letter": "D",
                "text": "Farmers have limited bargaining power over the prices they receive"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng dựa vào Đoạn 3: cấu trúc nông hộ nhỏ manh mún khiến từng nông dân có rất ít quyền thương lượng về giá bán đối với thương lái trung gian và nhà xuất khẩu."
          },
          {
            "id": "t199-q25",
            "num": 25,
            "statement": "The word \"it\" in paragraph 3 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "household income"
              },
              {
                "letter": "B",
                "text": "a single massive plantation"
              },
              {
                "letter": "C",
                "text": "this fragmented structure"
              },
              {
                "letter": "D",
                "text": "smallholder farms"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t199-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng vì trong câu thứ hai Đoạn 3, đại từ \"it\" thay thế cho chủ ngữ đứng đầu câu là \"this fragmented structure\" (cấu trúc phân mảnh này)."
          },
          {
            "id": "t199-q26",
            "num": 26,
            "statement": "According to the passage, which of the following is NOT mentioned as part of Vietnam's domestic coffee culture?",
            "options": [
              {
                "letter": "A",
                "text": "Every young Vietnamese consumer now preferring egg coffee over drip coffee"
              },
              {
                "letter": "B",
                "text": "Cà phê sữa đá served with sweetened condensed milk over ice"
              },
              {
                "letter": "C",
                "text": "Egg coffee made with whipped egg yolk foam"
              },
              {
                "letter": "D",
                "text": "Coffee grown using only certified organic methods nationwide"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t199-p3-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng vì Đoạn 5 đề cập cà phê sữa đá, cà phê trứng và phong trào cà phê đặc sản với arabica, nhưng không hề nhắc đến việc cà phê được trồng hoàn toàn bằng phương pháp hữu cơ có chứng nhận trên toàn quốc."
          },
          {
            "id": "t199-q27",
            "num": 27,
            "statement": "What can be inferred from the passage about Vietnamese coffee farmers' financial situation despite the industry's export success?",
            "options": [
              {
                "letter": "A",
                "text": "Vietnam's export growth was intended specifically to shield smallholder farmers from price swings"
              },
              {
                "letter": "B",
                "text": "Farmers may remain financially exposed despite Vietnam's overall export success"
              },
              {
                "letter": "C",
                "text": "Robusta still requires fairly specific temperature and rainfall patterns to yield well"
              },
              {
                "letter": "D",
                "text": "Price volatility exists mainly because farmers deliberately overplant in good years"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t199-p3-p7s1",
            "location": "Đoạn 7",
            "explain": "Đáp án B đúng dựa vào Đoạn 4 và Đoạn 7: dù Việt Nam thành công lớn về sản lượng xuất khẩu, nông dân vẫn dễ tổn thương tài chính do giá sàn quốc tế biến động ngoài tầm kiểm soát và nhiều rủi ro cấu trúc chưa được tháo gỡ."
          },
          {
            "id": "t199-q28",
            "num": 28,
            "statement": "According to the passage, why have many farmers increased their use of groundwater irrigation?",
            "options": [
              {
                "letter": "A",
                "text": "Government regulations require all farms to switch to groundwater irrigation"
              },
              {
                "letter": "B",
                "text": "Rainfall has become less predictable, pushing farmers to rely more on groundwater"
              },
              {
                "letter": "C",
                "text": "Groundwater extraction has consistently raised water tables across the region"
              },
              {
                "letter": "D",
                "text": "Rising temperatures and increasingly erratic rainfall have already begun reducing yields"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng dựa vào Đoạn 6: nông dân tăng cường bơm nước ngầm để tưới tiêu chính vì lượng mưa ngày càng thất thường, khó dự đoán hơn."
          },
          {
            "id": "t199-q29",
            "num": 29,
            "statement": "The word \"erratic\" in paragraph 6 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "seasonal"
              },
              {
                "letter": "B",
                "text": "abundant"
              },
              {
                "letter": "C",
                "text": "unpredictable"
              },
              {
                "letter": "D",
                "text": "delayed"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án C đúng vì trong Đoạn 6, \"erratic rainfall\" được giải thích ngay sau đó là \"rainfall has grown less predictable\", nên gần nghĩa nhất với \"unpredictable\" (khó lường)."
          },
          {
            "id": "t199-q30",
            "num": 30,
            "statement": "What is the author's overall attitude toward the future of Vietnam's coffee industry?",
            "options": [
              {
                "letter": "A",
                "text": "Cautiously attentive, focused on unresolved structural challenges ahead"
              },
              {
                "letter": "B",
                "text": "Focused solely on praising egg coffee as a cultural innovation"
              },
              {
                "letter": "C",
                "text": "Fully confident that export growth alone guarantees future prosperity"
              },
              {
                "letter": "D",
                "text": "Dismissive of climate change as an exaggerated concern for farmers"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t199-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án A đúng vì ở Đoạn 7 và xuyên suốt bài viết, tác giả giữ thái độ thận trọng, chú trọng vào những thách thức cấu trúc chưa được giải quyết sẽ định hình tương lai ngành cà phê."
          }
        ],
        "supportVocab": [
          {
            "word": "cultivation",
            "meaning": "sự canh tác, trồng trọt"
          },
          {
            "word": "agronomic",
            "meaning": "thuộc về nông học"
          },
          {
            "word": "smallholder",
            "meaning": "nông hộ nhỏ"
          },
          {
            "word": "volatility",
            "meaning": "sự biến động mạnh, thất thường"
          },
          {
            "word": "extraction",
            "meaning": "sự khai thác, rút cạn"
          },
          {
            "word": "viability",
            "meaning": "tính khả thi, khả năng tồn tại bền vững"
          }
        ],
        "keywordTable": [
          {
            "q": "acutely",
            "p": "severely",
            "vi": "một cách gay gắt / nghiêm trọng",
            "ipa": "/əˈkjuːtli/ – /sɪˈvɪrli/"
          },
          {
            "q": "erratic",
            "p": "unpredictable",
            "vi": "thất thường / khó lường",
            "ipa": "/ɪˈrætɪk/ – /ˌʌnprɪˈdɪktəbl/"
          },
          {
            "q": "little bargaining power",
            "p": "limited bargaining power",
            "vi": "quyền thương lượng hạn chế",
            "ipa": "/ˈbɑːrɡənɪŋ ˈpaʊər/"
          },
          {
            "q": "rainfall has grown less predictable",
            "p": "increasingly erratic rainfall",
            "vi": "lượng mưa ngày càng khó dự đoán",
            "ipa": "/ˈreɪnfɔːl/"
          },
          {
            "q": "export success story can coexist with structural vulnerabilities",
            "p": "financially exposed despite export success",
            "vi": "thành công xuất khẩu đi kèm rủi ro cấu trúc",
            "ipa": "/ˈstrʌktʃərəl ˌvʌlnərəˈbɪləti/"
          }
        ]
      },
      {
        "id": "t199-p4",
        "testId": "vstep-reading-01",
        "testNumber": "01",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "The Elusive Bangkok-Singapore Rail Corridor",
        "titleVi": "Hành lang đường sắt Bangkok – Singapore còn nhiều trắc trở",
        "scanTerms": [
          "Bangkok-Singapore",
          "Chinese-backed",
          "Kuala Lumpur",
          "Singapore",
          "Malaysia",
          "Thailand",
          "Bangkok",
          "British",
          "Chinese",
          "Kunming",
          "1,435",
          "Laos",
          "Thai"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t199-p4-p1s1",
                "en": "The idea of a continuous rail line linking Bangkok to Singapore has circulated among planners and politicians for well over a century, surviving colonial administrations, world wars, and countless changes of government without ever being fully realized in the form early proponents imagined.",
                "vi": "Ý tưởng về một tuyến đường sắt liên tục nối liền Bangkok với Singapore đã lưu truyền trong giới quy hoạch và chính trị gia suốt hơn một thế kỷ, đi qua các chính quyền thuộc địa, các cuộc thế chiến và vô số lần thay đổi chính phủ mà vẫn chưa bao giờ thành hiện thực trọn vẹn như hình dung của những người đề xuất thuở ban đầu."
              },
              {
                "id": "t199-p4-p1s2",
                "en": "What exists today across Thailand, Malaysia, and Singapore is less a unified corridor than a patchwork of separately developed networks, some dating to early twentieth-century colonial construction and others reflecting far more recent, and considerably more ambitious, engineering efforts.",
                "vi": "Những gì hiện hữu ngày nay xuyên qua Thái Lan, Malaysia và Singapore giống một bức tranh chắp vá của các mạng lưới phát triển riêng lẻ hơn là một hành lang thống nhất — một số đoạn có từ thời thuộc địa đầu thế kỷ 20, trong khi số khác phản ánh những nỗ lực kỹ thuật gần đây và đầy tham vọng hơn nhiều."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t199-p4-p2s1",
                "en": "Much of the existing track across Malaysia and southern Thailand still runs on meter-gauge rail, a narrower standard than the 1,435-millimeter 'standard gauge' used in most of the world's newer high-speed systems, a legacy of decisions made by British colonial administrators more concerned with construction cost than with long-term interoperability.",
                "vi": "Phần lớn đường ray hiện có tại Malaysia và miền nam Thái Lan vẫn sử dụng khổ mét, một chuẩn hẹp hơn so với \"khổ tiêu chuẩn\" 1.435 mm dùng trong hầu hết các hệ thống đường sắt cao tốc mới trên thế giới — hệ quả từ quyết định của các nhà quản lý thuộc địa Anh vốn chú trọng chi phí xây dựng hơn là khả năng liên thông lâu dài."
              },
              {
                "id": "t199-p4-p2s2",
                "en": "This gauge mismatch, seemingly a minor technical detail, has proven remarkably consequential: trains built for one gauge cannot simply run on the other, meaning any future seamless connection would likely require either extensive new standard-gauge construction or costly conversion of existing meter-gauge lines, neither of which any government has yet fully committed to funding.",
                "vi": "Sự lệch chuẩn khổ ray tưởng chừng chỉ là chi tiết kỹ thuật nhỏ này lại gây ra hệ quả cực kỳ lớn: tàu chế tạo cho khổ ray này không thể chạy thẳng sang khổ ray kia, nghĩa là bất kỳ kết nối thông suốt nào trong tương lai cũng sẽ đòi hỏi xây mới hàng loạt tuyến khổ tiêu chuẩn hoặc cải tạo tốn kém các tuyến khổ mét hiện tại — những phương án mà chưa chính phủ nào cam kết tài trợ toàn diện."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t199-p4-p3s1",
                "en": "The proposed high-speed rail link between Kuala Lumpur and Singapore illustrates just how difficult regional rail cooperation has proven even between two relatively wealthy, geographically adjacent nations.",
                "vi": "Dự án tuyến đường sắt cao tốc đề xuất giữa Kuala Lumpur và Singapore cho thấy hợp tác đường sắt khu vực khó khăn đến mức nào, ngay cả giữa hai quốc gia tương đối giàu có và liền kề về địa lý."
              },
              {
                "id": "t199-p4-p3s2",
                "en": "First formally proposed in the early 2010s and intended to cut journey times between the two capitals to roughly ninety minutes, the project has been suspended, revived, renegotiated, and suspended again multiple times, with disagreements over cost-sharing, technology providers, and station locations repeatedly derailing timelines that officials on both sides had, at various points, described with considerable confidence as final.",
                "vi": "Được đề xuất chính thức lần đầu vào đầu thập niên 2010 với mục tiêu rút ngắn thời gian di chuyển giữa hai thủ đô xuống còn khoảng 90 phút, dự án đã nhiều lần bị đình chỉ, khôi phục, tái đàm phán rồi lại tạm dừng, khi những bất đồng về chia sẻ chi phí, nhà cung cấp công nghệ và vị trí nhà ga liên tục làm trệch hướng các mốc tiến độ mà quan chức hai bên từng tự tin khẳng định là chốt hạ."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t199-p4-p4s1",
                "en": "Thailand's own standard-gauge ambitions have centered on a Chinese-backed line intended eventually to connect Bangkok with Kunming via Laos, a project whose economic and strategic significance, however contested the details of its financing have proven, is difficult to dismiss entirely.",
                "vi": "Tham vọng đường sắt khổ tiêu chuẩn của riêng Thái Lan tập trung vào tuyến đường sắt do Trung Quốc hậu thuẫn nhằm hướng tới kết nối Bangkok với Côn Minh qua Lào — một dự án mang tầm quan trọng kinh tế và chiến lược khó có thể phủ nhận hoàn toàn, dù các chi tiết tài chính của nó gây nhiều tranh cãi."
              },
              {
                "id": "t199-p4-p4s2",
                "en": "Construction has proceeded in phases rather than as a single continuous build, with early sections opening years behind initial projections, and questions about technology transfer, debt financing terms, and the eventual division of operating revenue between Thai and Chinese entities remain, according to officials close to the negotiations, only partially resolved even as track-laying continues.",
                "vi": "Việc thi công diễn ra theo từng giai đoạn thay vì một công trình liền mạch, với các đoạn đầu tiên khai trương chậm hơn nhiều năm so với dự kiến ban đầu; và theo các quan chức sát sao quá trình đàm phán, những vấn đề về chuyển giao công nghệ, điều khoản vay nợ cũng như cách phân chia doanh thu vận hành giữa phía Thái Lan và Trung Quốc vẫn chỉ được giải quyết một phần ngay cả khi việc đặt ray vẫn đang tiếp diễn."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t199-p4-p5s1",
                "en": "Coordinating rail infrastructure across three sovereign nations, each with its own funding priorities, regulatory frameworks, and domestic political pressures, has proven considerably harder in practice than the relatively straightforward engineering challenge might suggest on paper.",
                "vi": "Việc điều phối hạ tầng đường sắt qua ba quốc gia có chủ quyền — mỗi nước có ưu tiên ngân sách, khung pháp lý và áp lực chính trị nội bộ riêng — trên thực tế tỏ ra khó khăn hơn rất nhiều so với bài toán kỹ thuật vốn khá rõ ràng trên giấy."
              },
              {
                "id": "t199-p4-p5s2",
                "en": "Singapore, with its comparatively small domestic rail network and correspondingly limited direct stake in cross-border freight, has historically approached joint projects somewhat more cautiously than Malaysia or Thailand, both of which stand to gain more directly from expanded regional freight capacity, a divergence in incentive that has repeatedly complicated efforts to align the three countries around a single technical standard or shared timeline.",
                "vi": "Singapore, với mạng lưới đường sắt nội địa tương đối nhỏ và lợi ích trực tiếp hạn chế hơn trong vận tải hàng hóa xuyên biên giới, từ trước đến nay tiếp cận các dự án chung thận trọng hơn Malaysia hay Thái Lan — hai nước hưởng lợi trực tiếp hơn từ việc mở rộng năng lực vận tải hàng hóa khu vực; sự khác biệt về động lực này đã nhiều lần làm phức tạp nỗ lực đồng bộ ba quốc gia theo một chuẩn kỹ thuật hoặc lộ trình chung."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t199-p4-p6s1",
                "en": "Proponents of a fully connected Bangkok-Singapore corridor point to substantial potential gains in tourism revenue and freight efficiency, arguing that a seamless standard-gauge link could shift meaningful volumes of cargo away from congested road networks and toward considerably more energy-efficient rail transport.",
                "vi": "Những người ủng hộ hành lang Bangkok – Singapore kết nối hoàn chỉnh chỉ ra nguồn lợi tiềm năng đáng kể về doanh thu du lịch và hiệu quả vận tải hàng hóa, lập luận rằng một tuyến khổ tiêu chuẩn liền mạch có thể chuyển dịch khối lượng hàng hóa lớn từ mạng lưới đường bộ đang quá tải sang đường sắt tiết kiệm năng lượng hơn nhiều."
              },
              {
                "id": "t199-p4-p6s2",
                "en": "Skeptics counter that the economic case, while plausible in broad outline, rests on freight and passenger volume projections that have not yet been rigorously tested against the region's actual trade patterns, and that similar infrastructure projects elsewhere have sometimes underperformed initial ridership and freight forecasts by considerable margins once actually operational.",
                "vi": "Những người hoài nghi phản bác rằng lập luận kinh tế đó, dù có vẻ hợp lý trên đại thể, lại dựa trên các dự báo lượng hành khách và hàng hóa chưa được kiểm chứng chặt chẽ so với mô hình thương mại thực tế của khu vực, và các dự án hạ tầng tương tự ở nơi khác đôi khi đạt hiệu suất thấp hơn đáng kể so với dự báo ban đầu khi đi vào vận hành thực tế."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t199-p4-p7s1",
                "en": "Whether a genuinely continuous, standard-gauge rail corridor from Bangkok to Singapore ultimately materializes within the coming decade, or instead remains, as it has for much of the past century, a recurring proposal perpetually deferred by shifting political and financial circumstances, will likely depend less on any single breakthrough than on the simultaneous alignment of financing, political will, and technical standardization across all three governments — a combination that, based on the project's history to date, has proven considerably harder to achieve than any individual component of it.",
                "vi": "Liệu một hành lang đường sắt khổ tiêu chuẩn thực sự liền mạch từ Bangkok đến Singapore có thành hình trong thập kỷ tới hay tiếp tục lặp lại kịch bản suốt thế kỷ qua — một đề xuất thường trực bị trì hoãn bởi những biến chuyển chính trị và tài chính — nhiều khả năng sẽ ít phụ thuộc vào một bước đột phá đơn lẻ nào mà phụ thuộc vào sự hội tụ đồng thời của tài chính, ý chí chính trị và chuẩn hóa kỹ thuật ở cả ba chính phủ, một sự kết hợp mà lịch sử dự án cho thấy khó đạt được hơn nhiều so với từng yếu tố riêng lẻ."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t199-q31",
            "num": 31,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Gauge differences have never affected regional rail development in Southeast Asia"
              },
              {
                "letter": "B",
                "text": "China alone is responsible for every regional rail project discussed"
              },
              {
                "letter": "C",
                "text": "Connecting Thailand, Malaysia, and Singapore by rail faces major structural obstacles"
              },
              {
                "letter": "D",
                "text": "The Kuala Lumpur-Singapore rail line has already been completed successfully"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t199-p4-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án C đúng vì toàn bài (từ Đoạn 1 đến Đoạn 7) phân tích hàng loạt trở ngại mang tính cấu trúc — từ lệch khổ ray, bất đồng chi phí đến khác biệt lợi ích quốc gia — cản trở việc nối thông đường sắt Bangkok – Singapore."
          },
          {
            "id": "t199-q32",
            "num": 32,
            "statement": "According to the passage, why does much of the existing track in Malaysia and southern Thailand still use meter gauge?",
            "options": [
              {
                "letter": "A",
                "text": "Meter gauge is a narrower standard than the 1,435-millimeter standard gauge"
              },
              {
                "letter": "B",
                "text": "Modern engineers deliberately chose meter gauge for greater speed"
              },
              {
                "letter": "C",
                "text": "Trains built for standard gauge can run on meter-gauge track without modification"
              },
              {
                "letter": "D",
                "text": "British colonial administrators prioritized construction cost over future interoperability"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p4-p2s1",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng dựa vào Đoạn 2: các nhà quản lý thuộc địa Anh trước đây ưu tiên giảm chi phí xây dựng hơn là tính liên thông dài hạn nên đã dùng khổ ray mét hẹp hơn."
          },
          {
            "id": "t199-q33",
            "num": 33,
            "statement": "The word \"derailing\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "delaying"
              },
              {
                "letter": "B",
                "text": "disrupting"
              },
              {
                "letter": "C",
                "text": "tracking"
              },
              {
                "letter": "D",
                "text": "confirming"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì trong Đoạn 3, \"derailing timelines\" mang nghĩa làm phá vỡ hoặc gián đoạn các mốc thời gian đã định, đồng nghĩa với \"disrupting\"."
          },
          {
            "id": "t199-q34",
            "num": 34,
            "statement": "According to the passage, why has Singapore approached joint rail projects more cautiously than Malaysia or Thailand?",
            "options": [
              {
                "letter": "A",
                "text": "Singapore refuses to fund any cross-border infrastructure whatsoever"
              },
              {
                "letter": "B",
                "text": "Malaysia and Thailand have historically opposed all regional freight expansion"
              },
              {
                "letter": "C",
                "text": "Singapore has a comparatively small domestic rail network"
              },
              {
                "letter": "D",
                "text": "Its smaller rail network gives it less direct stake in cross-border freight"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng dựa vào Đoạn 5: Singapore có mạng lưới đường sắt nội địa nhỏ và lợi ích trực tiếp từ vận tải hàng hóa xuyên biên giới hạn chế hơn so với Malaysia hay Thái Lan."
          },
          {
            "id": "t199-q35",
            "num": 35,
            "statement": "The word \"its\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "Kunming"
              },
              {
                "letter": "B",
                "text": "Bangkok"
              },
              {
                "letter": "C",
                "text": "Laos"
              },
              {
                "letter": "D",
                "text": "the Chinese-backed line"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t199-p4-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"its financing\" nằm trong mệnh đề quan hệ mô tả tuyến đường sắt do Trung Quốc hậu thuẫn (\"a Chinese-backed line\")."
          },
          {
            "id": "t199-q36",
            "num": 36,
            "statement": "According to the passage, which of the following is NOT mentioned in the debate over the corridor's economic case?",
            "options": [
              {
                "letter": "A",
                "text": "Potential gains in tourism revenue and freight efficiency"
              },
              {
                "letter": "B",
                "text": "Guaranteed government subsidies covering all construction costs"
              },
              {
                "letter": "C",
                "text": "Every regional infrastructure project already exceeding its ridership forecasts"
              },
              {
                "letter": "D",
                "text": "Skepticism about untested freight and passenger volume projections"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t199-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng vì Đoạn 6 bàn về doanh thu du lịch, hiệu quả vận tải hàng hóa và dự báo lượng hành khách/hàng hóa, không nhắc đến việc chính phủ đảm bảo trợ cấp toàn bộ chi phí xây dựng."
          },
          {
            "id": "t199-q37",
            "num": 37,
            "statement": "According to the passage, what does the author suggest about the likelihood of a fully connected Bangkok-Singapore rail corridor?",
            "options": [
              {
                "letter": "A",
                "text": "Political will alone has consistently been the single deciding factor"
              },
              {
                "letter": "B",
                "text": "Its completion depends solely on resolving the gauge mismatch issue"
              },
              {
                "letter": "C",
                "text": "Its completion is virtually guaranteed once Chinese financing is finalized"
              },
              {
                "letter": "D",
                "text": "Its completion likely depends on simultaneously aligning several difficult factors, not one breakthrough"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t199-p4-p6s1",
            "location": "Đoạn 6",
            "explain": "Đáp án D đúng dựa vào Đoạn 7: tác giả nhận định khả năng hoàn thành tuyến hành lang không nằm ở một bước đột phá đơn lẻ mà đòi hỏi sự hội tụ đồng thời của tài chính, ý chí chính trị và chuẩn hóa kỹ thuật ở cả ba nước."
          },
          {
            "id": "t199-q38",
            "num": 38,
            "statement": "According to the passage, what has characterized the history of the Kuala Lumpur-Singapore high-speed rail project?",
            "options": [
              {
                "letter": "A",
                "text": "It was intended to cut journey times to roughly ninety minutes"
              },
              {
                "letter": "B",
                "text": "It has been suspended, revived, and renegotiated multiple times since first proposed"
              },
              {
                "letter": "C",
                "text": "It was completed on schedule with no significant delays"
              },
              {
                "letter": "D",
                "text": "It was cancelled permanently and has never been discussed again"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t199-p4-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng dựa vào Đoạn 3: tuyến cao tốc Kuala Lumpur – Singapore kể từ khi đề xuất đầu thập niên 2010 đã nhiều lần bị đình chỉ, khôi phục và tái đàm phán."
          },
          {
            "id": "t199-q39",
            "num": 39,
            "statement": "The word \"divergence\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "difference"
              },
              {
                "letter": "B",
                "text": "discussion"
              },
              {
                "letter": "C",
                "text": "delay"
              },
              {
                "letter": "D",
                "text": "agreement"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t199-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng vì trong Đoạn 5, \"a divergence in incentive\" chỉ sự khác nhau về động lực lợi ích giữa Singapore với Malaysia và Thái Lan, đồng nghĩa với \"difference\"."
          },
          {
            "id": "t199-q40",
            "num": 40,
            "statement": "What is the author's overall stance toward the prospects of a fully connected Bangkok-Singapore rail corridor?",
            "options": [
              {
                "letter": "A",
                "text": "Mildly doubtful but ultimately confident completion is imminent"
              },
              {
                "letter": "B",
                "text": "Cautiously doubtful, emphasizing how many factors must align simultaneously"
              },
              {
                "letter": "C",
                "text": "Focused solely on criticizing Chinese involvement in regional financing"
              },
              {
                "letter": "D",
                "text": "Entirely dismissive of any economic benefit from regional rail links"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t199-p4-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án B đúng vì trong Đoạn 7, tác giả tỏ ra hoài nghi thận trọng khi nhấn mạnh lịch sử kéo dài hơn một thế kỷ và việc phải đồng bộ cùng lúc nhiều yếu tố khó khăn giữa ba chính phủ."
          }
        ],
        "supportVocab": [
          {
            "word": "patchwork",
            "meaning": "mảng chắp vá, tập hợp rời rạc"
          },
          {
            "word": "interoperability",
            "meaning": "khả năng tương thích, liên thông"
          },
          {
            "word": "adjacent",
            "meaning": "liền kề, kề bên"
          },
          {
            "word": "sovereign",
            "meaning": "có chủ quyền"
          },
          {
            "word": "incentive",
            "meaning": "động lực, lợi ích thúc đẩy"
          },
          {
            "word": "materialize",
            "meaning": "thành hiện thực, hiện thực hóa"
          }
        ],
        "keywordTable": [
          {
            "q": "derailing",
            "p": "disrupting",
            "vi": "làm trệch hướng / gây gián đoạn",
            "ipa": "/dɪˈreɪlɪŋ/ – /dɪsˈrʌptɪŋ/"
          },
          {
            "q": "divergence",
            "p": "difference",
            "vi": "sự khác biệt / phân kỳ",
            "ipa": "/daɪˈvɜːrdʒəns/ – /ˈdɪfrəns/"
          },
          {
            "q": "more concerned with construction cost than with long-term interoperability",
            "p": "prioritized construction cost over future interoperability",
            "vi": "ưu tiên chi phí xây dựng hơn tính liên thông tương lai",
            "ipa": "/ˌɪntərˌɑːpərəˈbɪləti/"
          },
          {
            "q": "simultaneous alignment of financing, political will, and technical standardization",
            "p": "simultaneously aligning several difficult factors",
            "vi": "đồng bộ nhiều yếu tố khó cùng lúc",
            "ipa": "/əˈlaɪnmənt/"
          },
          {
            "q": "suspended, revived, renegotiated, and suspended again",
            "p": "suspended, revived, and renegotiated multiple times",
            "vi": "nhiều lần tạm dừng, nối lại và đàm phán lại",
            "ipa": "/səˈspendɪd/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-02",
    "testNumber": "02",
    "title": "Đề VSTEP Reading 02",
    "sourceFile": "vstep-owl-de-reading-200.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t200-p1",
        "testId": "vstep-reading-02",
        "testNumber": "02",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Obesity and the Body Mass Index",
        "titleVi": "Béo phì và Chỉ số khối cơ thể (BMI)",
        "scanTerms": [
          "Body Mass Index",
          "Belgian",
          "18.5",
          "24.9",
          "29.9",
          "BMI",
          "25",
          "30"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t200-p1-p1s1",
                "en": "Obesity has become one of the most widely discussed public health issues of the past few decades, affecting people in wealthy and developing countries alike.",
                "vi": "Béo phì đã trở thành một trong những vấn đề sức khỏe cộng đồng được bàn luận rộng rãi nhất trong vài thập kỷ qua, ảnh hưởng đến người dân ở cả các nước giàu lẫn các nước đang phát triển."
              },
              {
                "id": "t200-p1-p1s2",
                "en": "Doctors and researchers needed a simple way to estimate whether a person's weight might pose a risk to their health, and this need led to the widespread adoption of the Body Mass Index, commonly known as BMI.",
                "vi": "Các bác sĩ và nhà nghiên cứu cần một phương pháp đơn giản để ước lượng xem cân nặng của một người có thể gây rủi ro cho sức khỏe hay không, và nhu cầu này đã dẫn đến việc áp dụng rộng rãi Chỉ số khối cơ thể, thường được gọi tắt là BMI."
              },
              {
                "id": "t200-p1-p1s3",
                "en": "Although the tool was originally developed nearly two hundred years ago by a Belgian mathematician, it did not become a standard part of medical checkups until the twentieth century, when public health officials began searching for numbers that could be compared easily across large populations.",
                "vi": "Mặc dù công cụ này ban đầu được một nhà toán học người Bỉ phát triển cách đây gần hai trăm năm, nó đã không trở thành một phần tiêu chuẩn trong các buổi khám sức khỏe cho đến thế kỷ 20, khi các quan chức y tế công cộng bắt đầu tìm kiếm những con số có thể dễ dàng so sánh trên các quần thể lớn."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t200-p1-p2s1",
                "en": "Calculating BMI is fairly simple: a person's weight in kilograms is divided by the square of their height in meters, producing a single number that doctors then place into one of several categories.",
                "vi": "Cách tính BMI khá đơn giản: cân nặng của một người tính bằng kilôgam được chia cho bình phương chiều cao tính bằng mét, cho ra một con số duy nhất để bác sĩ xếp vào một trong các nhóm phân loại."
              },
              {
                "id": "t200-p1-p2s2",
                "en": "A result under 18.5 is generally classified as underweight, while a number between 18.5 and 24.9 is considered a healthy range for most adults.",
                "vi": "Kết quả dưới 18,5 nhìn chung được xếp loại là thiếu cân, trong khi mức từ 18,5 đến 24,9 được xem là ngưỡng khỏe mạnh đối với đa số người trưởng thành."
              },
              {
                "id": "t200-p1-p2s3",
                "en": "Scores from 25 to 29.9 fall into the overweight category, and anything above 30 is classified as obese.",
                "vi": "Mức điểm từ 25 đến 29,9 thuộc nhóm thừa cân, và bất kỳ chỉ số nào trên 30 được xếp vào loại béo phì."
              },
              {
                "id": "t200-p1-p2s4",
                "en": "Because the calculation requires only two easily measured values, clinics around the world can apply it quickly, without needing expensive equipment or specialized training.",
                "vi": "Vì phép tính chỉ cần hai thông số dễ đo đạc, các phòng khám trên khắp thế giới có thể áp dụng nhanh chóng mà không cần thiết bị đắt tiền hay đào tạo chuyên sâu."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t200-p1-p3s1",
                "en": "Despite its convenience, BMI has clear limitations that doctors are usually careful to explain to patients.",
                "vi": "Tuy tiện lợi, BMI có những hạn chế rõ ràng mà các bác sĩ thường cẩn thận giải thích cho bệnh nhân."
              },
              {
                "id": "t200-p1-p3s2",
                "en": "The formula cannot distinguish between muscle and fat, so a highly muscular athlete may receive a BMI score suggesting obesity even though their body fat percentage is quite low.",
                "vi": "Công thức này không thể phân biệt giữa cơ bắp và mỡ, nên một vận động viên nhiều cơ bắp có thể nhận chỉ số BMI gợi ý béo phì ngay cả khi tỷ lệ mỡ cơ thể của họ khá thấp."
              },
              {
                "id": "t200-p1-p3s3",
                "en": "Age, sex, and even ethnicity can also affect how accurately the number reflects true health risk, since fat tends to be distributed differently depending on these factors.",
                "vi": "Tuổi tác, giới tính và thậm chí sắc tộc cũng có thể ảnh hưởng đến mức độ chính xác khi con số này phản ánh nguy cơ sức khỏe thực sự, do mỡ có xu hướng phân bố khác nhau tùy thuộc vào các yếu tố đó."
              },
              {
                "id": "t200-p1-p3s4",
                "en": "For this reason, many doctors now treat BMI as a useful starting point for a conversation rather than a final diagnosis on its own.",
                "vi": "Chính vì lý do này, nhiều bác sĩ hiện nay xem BMI như một điểm khởi đầu hữu ích cho cuộc trao đổi chuyên môn hơn là một chẩn đoán cuối cùng tự thân nó."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t200-p1-p4s1",
                "en": "The causes of obesity are rarely simple, and researchers generally agree that no single factor explains why rates have risen so sharply in recent decades.",
                "vi": "Nguyên nhân gây béo phì hiếm khi đơn giản, và giới nghiên cứu nhìn chung đồng thuận rằng không có một yếu tố đơn lẻ nào giải thích được vì sao tỷ lệ béo phì tăng vọt trong những thập kỷ gần đây."
              },
              {
                "id": "t200-p1-p4s2",
                "en": "Diets higher in processed food and sugar, combined with jobs and daily routines that involve far less physical movement than in previous generations, play an important role.",
                "vi": "Chế độ ăn giàu thực phẩm chế biến sẵn và đường, kết hợp với công việc và nếp sinh hoạt hằng ngày ít vận động thể chất hơn nhiều so với các thế hệ trước, đóng vai trò quan trọng."
              },
              {
                "id": "t200-p1-p4s3",
                "en": "Genetics also matters; some people are more likely than others to gain weight even when eating similar amounts of food.",
                "vi": "Yếu tố di truyền cũng có ảnh hưởng; một số người dễ tăng cân hơn những người khác ngay cả khi tiêu thụ lượng thức ăn tương đương."
              },
              {
                "id": "t200-p1-p4s4",
                "en": "Sleep patterns, stress levels, and even certain medications have additionally been linked to weight gain, making obesity a condition shaped by many overlapping influences rather than a simple failure of willpower.",
                "vi": "Thói quen ngủ, mức độ căng thẳng và thậm chí một số loại thuốc cũng được chứng minh có liên quan đến tăng cân, khiến béo phì trở thành tình trạng được định hình bởi nhiều tác nhân đan xen thay vì chỉ là sự thiếu ý chí đơn thuần."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t200-p1-p5s1",
                "en": "Carrying excess weight over a long period is associated with a higher risk of several serious conditions, including heart disease, type 2 diabetes, and certain types of cancer.",
                "vi": "Việc mang trọng lượng dư thừa trong thời gian dài gắn liền với nguy cơ mắc cao hơn một số bệnh lý nghiêm trọng, bao gồm bệnh tim mạch, tiểu đường tuýp 2 và một số loại ung thư."
              },
              {
                "id": "t200-p1-p5s2",
                "en": "Public health campaigns therefore encourage regular exercise, balanced meals, and adequate sleep, though doctors are increasingly careful to frame these recommendations without blaming individuals for a condition shaped by so many outside factors.",
                "vi": "Do đó, các chiến dịch y tế cộng đồng khuyến khích tập thể dục đều đặn, ăn uống cân bằng và ngủ đủ giấc, dù các bác sĩ ngày càng thận trọng truyền đạt những khuyến nghị này theo hướng không đổ lỗi cho cá nhân về một tình trạng chịu tác động của quá nhiều yếu tố bên ngoài."
              },
              {
                "id": "t200-p1-p5s3",
                "en": "Some clinics now combine BMI with other simple measurements, such as waist circumference, to build a more complete picture of a patient's health before recommending any changes.",
                "vi": "Một số phòng khám hiện kết hợp BMI với các phép đo đơn giản khác, chẳng hạn chu vi vòng eo, để xây dựng bức tranh toàn diện hơn về sức khỏe bệnh nhân trước khi đề xuất bất kỳ thay đổi nào."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t200-q1",
            "num": 1,
            "statement": "According to the passage, which BMI range is considered a healthy range for most adults?",
            "options": [
              {
                "letter": "A",
                "text": "A score between 25 and 29.9 for most adults"
              },
              {
                "letter": "B",
                "text": "A score between 18.5 and 24.9 for most adults"
              },
              {
                "letter": "C",
                "text": "A score above 30 for most healthy adults"
              },
              {
                "letter": "D",
                "text": "A score under 18.5 for most healthy adults"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án B đúng dựa vào Đoạn 2: bài đọc nêu rõ chỉ số BMI từ 18,5 đến 24,9 được xem là ngưỡng khỏe mạnh đối với đa số người trưởng thành."
          },
          {
            "id": "t200-q2",
            "num": 2,
            "statement": "The word \"overlapping\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "interconnected"
              },
              {
                "letter": "B",
                "text": "independent"
              },
              {
                "letter": "C",
                "text": "predictable"
              },
              {
                "letter": "D",
                "text": "temporary"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p1-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng vì trong Đoạn 4, \"overlapping influences\" chỉ nhiều yếu tố chồng chéo, tương tác qua lại gây tăng cân, gần nghĩa nhất với \"interconnected\" (liên kết, đan xen)."
          },
          {
            "id": "t200-q3",
            "num": 3,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "BMI is a simple but imperfect tool for estimating obesity-related health risk"
              },
              {
                "letter": "B",
                "text": "BMI judging relies entirely on objective, measurable criteria"
              },
              {
                "letter": "C",
                "text": "Obesity is caused only by poor diet choices"
              },
              {
                "letter": "D",
                "text": "Doctors have stopped using BMI in modern medical practice"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t200-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án A đúng vì toàn bài (Đoạn 1 đến Đoạn 5) giới thiệu BMI như một công cụ đơn giản để ước lượng rủi ro sức khỏe liên quan đến béo phì nhưng vẫn còn nhiều hạn chế."
          },
          {
            "id": "t200-q4",
            "num": 4,
            "statement": "The word \"it\" in paragraph 1 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "the tool"
              },
              {
                "letter": "B",
                "text": "the twentieth century"
              },
              {
                "letter": "C",
                "text": "a Belgian mathematician"
              },
              {
                "letter": "D",
                "text": "this need"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t200-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án A đúng vì trong câu cuối Đoạn 1, đại từ \"it\" thay thế cho cụm danh từ \"the tool\" (chỉ công cụ BMI) ở vế trước."
          },
          {
            "id": "t200-q5",
            "num": 5,
            "statement": "According to the passage, why might a muscular athlete receive a misleadingly high BMI score?",
            "options": [
              {
                "letter": "A",
                "text": "Because athletes generally weigh less than the average adult"
              },
              {
                "letter": "B",
                "text": "Because muscular athletes typically have higher body fat than average"
              },
              {
                "letter": "C",
                "text": "Because BMI cannot tell the difference between muscle and fat"
              },
              {
                "letter": "D",
                "text": "Because BMI was never intended for use with adult patients"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng dựa vào Đoạn 3: công thức BMI không thể phân biệt giữa cơ bắp và mỡ, nên vận động viên nhiều cơ có thể bị xếp nhầm vào nhóm béo phì."
          },
          {
            "id": "t200-q6",
            "num": 6,
            "statement": "According to the passage, which of the following is NOT mentioned as a factor contributing to obesity?",
            "options": [
              {
                "letter": "A",
                "text": "A shortage of clean drinking water in some regions"
              },
              {
                "letter": "B",
                "text": "Certain medications that have been linked to weight gain"
              },
              {
                "letter": "C",
                "text": "Every person's genetics guaranteeing they will gain weight"
              },
              {
                "letter": "D",
                "text": "A diet high in processed food and added sugar"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t200-p1-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng vì Đoạn 4 liệt kê thực phẩm chế biến sẵn, ít vận động, di truyền, giấc ngủ, căng thẳng và thuốc men, hoàn toàn không nhắc đến tình trạng thiếu nước uống sạch."
          },
          {
            "id": "t200-q7",
            "num": 7,
            "statement": "The word \"excess\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "average"
              },
              {
                "letter": "B",
                "text": "reduced"
              },
              {
                "letter": "C",
                "text": "extra"
              },
              {
                "letter": "D",
                "text": "necessary"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p1-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì trong Đoạn 5, \"excess weight\" nghĩa là phần trọng lượng dư thừa quá mức cần thiết, đồng nghĩa với \"extra\" (thừa, dư)."
          },
          {
            "id": "t200-q8",
            "num": 8,
            "statement": "What can be inferred from the passage about how doctors currently view BMI?",
            "options": [
              {
                "letter": "A",
                "text": "They have completely stopped recommending it to any patient"
              },
              {
                "letter": "B",
                "text": "Public health officials began comparing numbers across large populations in the twentieth century"
              },
              {
                "letter": "C",
                "text": "They developed it specifically to replace exercise recommendations"
              },
              {
                "letter": "D",
                "text": "They increasingly treat it as a starting point rather than a definitive diagnosis"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t200-p1-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng dựa vào câu cuối Đoạn 3: nhiều bác sĩ hiện coi BMI là điểm khởi đầu hữu ích cho việc tư vấn hơn là một kết luận chẩn đoán cuối cùng."
          },
          {
            "id": "t200-q9",
            "num": 9,
            "statement": "According to the passage, what do some clinics now do in addition to calculating BMI?",
            "options": [
              {
                "letter": "A",
                "text": "They also measure waist circumference for a fuller picture"
              },
              {
                "letter": "B",
                "text": "They stop tracking any measurements once patients reach adulthood"
              },
              {
                "letter": "C",
                "text": "They replace BMI entirely with genetic testing methods"
              },
              {
                "letter": "D",
                "text": "They rely only on patient self-reports of body fat"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p1-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng dựa vào câu cuối Đoạn 5: một số phòng khám kết hợp BMI với các phép đo đơn giản khác như chu vi vòng eo để đánh giá sức khỏe đầy đủ hơn."
          },
          {
            "id": "t200-q10",
            "num": 10,
            "statement": "What is the author's overall attitude toward BMI as a health measurement tool?",
            "options": [
              {
                "letter": "A",
                "text": "Focused solely on praising the mathematician who invented the formula"
              },
              {
                "letter": "B",
                "text": "Completely dismissive of BMI as a scientifically worthless measurement"
              },
              {
                "letter": "C",
                "text": "Entirely uncritical, presenting BMI as flawless for every patient"
              },
              {
                "letter": "D",
                "text": "Balanced, recognizing its usefulness while pointing out its limitations"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t200-p1-p5s1",
            "location": "Đoạn 5 (Toàn bài)",
            "explain": "Đáp án D đúng vì tác giả vừa ghi nhận sự tiện lợi, nhanh chóng của BMI (Đoạn 2), vừa chỉ ra rõ các hạn chế về cơ bắp, tuổi tác, giới tính (Đoạn 3) và khuyên kết hợp thêm thước đo khác (Đoạn 5)."
          }
        ],
        "supportVocab": [
          {
            "word": "adoption",
            "meaning": "sự áp dụng rộng rãi"
          },
          {
            "word": "distinguish",
            "meaning": "phân biệt"
          },
          {
            "word": "ethnicity",
            "meaning": "sắc tộc, dân tộc"
          },
          {
            "word": "diagnosis",
            "meaning": "sự chẩn đoán"
          },
          {
            "word": "willpower",
            "meaning": "ý chí, nghị lực"
          },
          {
            "word": "circumference",
            "meaning": "chu vi"
          }
        ],
        "keywordTable": [
          {
            "q": "overlapping",
            "p": "interconnected",
            "vi": "đan xen / liên kết với nhau",
            "ipa": "/ˌoʊvərˈlæpɪŋ/ – /ˌɪntərkəˈnektɪd/"
          },
          {
            "q": "excess",
            "p": "extra",
            "vi": "dư thừa / thêm vào",
            "ipa": "/ɪkˈses/ – /ˈekstrə/"
          },
          {
            "q": "cannot distinguish between muscle and fat",
            "p": "cannot tell the difference between muscle and fat",
            "vi": "không phân biệt được cơ bắp và mỡ",
            "ipa": "/dɪˈstɪŋɡwɪʃ/"
          },
          {
            "q": "useful starting point ... rather than a final diagnosis",
            "p": "a starting point rather than a definitive diagnosis",
            "vi": "điểm khởi đầu thay vì chẩn đoán dứt khoát",
            "ipa": "/ˌdaɪəɡˈnoʊsɪs/"
          },
          {
            "q": "combine BMI with ... waist circumference",
            "p": "also measure waist circumference",
            "vi": "đo thêm chu vi vòng eo",
            "ipa": "/sərˈkʌmfərəns/"
          }
        ]
      },
      {
        "id": "t200-p2",
        "testId": "vstep-reading-02",
        "testNumber": "02",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "Figure Skating: Between Sport and Art",
        "titleVi": "Trượt băng nghệ thuật: Giữa thể thao và nghệ thuật",
        "scanTerms": [
          "Winter Olympics",
          "Olympic"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t200-p2-p1s1",
                "en": "Few Olympic disciplines provoke as much debate over classification as figure skating, an activity that sits, somewhat uneasily, at the intersection of competitive sport and performing art.",
                "vi": "Ít môn thi đấu Olympic nào khơi dậy nhiều tranh cãi về cách phân loại như trượt băng nghệ thuật — một hoạt động đứng ở giao điểm có phần chông chênh giữa thể thao cạnh tranh và nghệ thuật biểu diễn."
              },
              {
                "id": "t200-p2-p1s2",
                "en": "Skaters must execute jumps, spins, and footwork sequences that demand years of highly technical training, yet they are simultaneously expected to convey musicality, emotion, and narrative in a way that few other Olympic events require.",
                "vi": "Các vận động viên phải thực hiện những cú nhảy, động tác xoay và chuỗi bước chân đòi hỏi nhiều năm rèn luyện kỹ thuật cao độ, nhưng đồng thời cũng phải truyền tải tính nhạc, cảm xúc và câu chuyện theo cách mà ít sự kiện Olympic nào khác yêu cầu."
              },
              {
                "id": "t200-p2-p1s3",
                "en": "Whether this duality strengthens figure skating's appeal or simply complicates how audiences and judges alike are supposed to evaluate it remains, even among longtime fans, an unresolved question.",
                "vi": "Liệu tính hai mặt này củng cố sức hấp dẫn của trượt băng nghệ thuật hay chỉ làm phức tạp thêm cách khán giả lẫn ban giám khảo đánh giá môn thi này vẫn là câu hỏi chưa có lời giải, ngay cả với những người hâm mộ lâu năm."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t200-p2-p2s1",
                "en": "The physical toll of elite figure skating is often underestimated by casual viewers who see only the finished performance rather than the years of preparation behind it.",
                "vi": "Tổn hao thể chất của trượt băng nghệ thuật đỉnh cao thường bị đánh giá thấp bởi những khán giả đại chúng vốn chỉ nhìn thấy bài thi hoàn chỉnh thay vì nhiều năm khổ luyện phía sau."
              },
              {
                "id": "t200-p2-p2s2",
                "en": "A single quadruple jump, now common among top competitors, generates forces on landing that can exceed several times the skater's body weight, and repeated exposure to such impact has been linked to stress fractures and chronic joint problems that sometimes end careers well before an athlete reaches their physical prime.",
                "vi": "Chỉ riêng một cú nhảy xoay bốn vòng — nay đã phổ biến ở nhóm vận động viên hàng đầu — tạo ra lực tiếp băng lớn gấp nhiều lần trọng lượng cơ thể vận động viên, và việc tiếp xúc lặp đi lặp lại với lực va đập như vậy đã được chứng minh có liên quan đến gãy xương do mỏi và các bệnh lý khớp mãn tính đôi khi chấm dứt sự nghiệp từ rất lâu trước khi vận động viên đạt đỉnh cao thể lực."
              },
              {
                "id": "t200-p2-p2s3",
                "en": "Coaches increasingly balance ambitious technical content against injury risk, a calculation that has become considerably more difficult as competitors push jump difficulty ever higher in pursuit of higher scores.",
                "vi": "Các huấn luyện viên ngày càng phải cân bằng giữa nội dung kỹ thuật tham vọng với nguy cơ chấn thương, một phép tính trở nên khó khăn hơn nhiều khi các vận động viên đẩy độ khó cú nhảy lên ngày càng cao để săn đuổi điểm số lớn."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t200-p2-p3s1",
                "en": "Scoring in figure skating combines a technical score, based on the difficulty and execution of specific elements, with a component score meant to capture artistry, interpretation, and overall presentation, and it is this second component that has generated the most persistent controversy.",
                "vi": "Hệ thống chấm điểm trong trượt băng nghệ thuật kết hợp điểm kỹ thuật — dựa trên độ khó và độ chuẩn xác khi thực hiện từng động tác — với điểm thành phần nhằm đánh giá tính nghệ thuật, khả năng cảm nhạc và phong thái trình diễn tổng thể, và chính thành phần thứ hai này đã gây ra tranh cãi dai dẳng nhất."
              },
              {
                "id": "t200-p2-p3s2",
                "en": "Critics argue that artistic scoring, however carefully judges are trained, inevitably introduces a degree of subjectivity that pure timing or distance-based sports largely avoid, opening the door to accusations of national bias or inconsistent standards between competitions.",
                "vi": "Giới phê bình cho rằng việc chấm điểm nghệ thuật, dù giám khảo được đào tạo kỹ lưỡng đến đâu, tất yếu vẫn đưa vào yếu tố chủ quan mà các môn thể thao thuần đo thời gian hay khoảng cách phần lớn tránh được, mở đường cho những cáo buộc về thiên vị quốc gia hoặc tiêu chuẩn thiếu nhất quán giữa các giải đấu."
              },
              {
                "id": "t200-p2-p3s3",
                "en": "Federation officials have tried to address such accusations by rotating judging panels between events, though skaters say they remain skeptical that the change has meaningfully reduced bias.",
                "vi": "Các quan chức liên đoàn đã tìm cách giải quyết những cáo buộc này bằng việc luân chuyển hội đồng giám khảo giữa các giải đấu, dù các vận động viên cho biết họ vẫn hoài nghi liệu thay đổi đó có thực sự làm giảm sự thiên vị hay không."
              },
              {
                "id": "t200-p2-p3s4",
                "en": "Defenders of the current system counter that some subjectivity is unavoidable, and arguably even desirable, in any discipline that claims to reward artistic merit rather than technical execution alone.",
                "vi": "Những người bảo vệ hệ thống hiện hành phản biện rằng một mức độ chủ quan nhất định là không thể tránh khỏi, và thậm chí có thể coi là điều đáng có trong bất kỳ bộ môn nào tuyên bố tôn vinh giá trị nghệ thuật thay vì chỉ riêng kỹ thuật thi đấu."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t200-p2-p4s1",
                "en": "Television audiences for major figure skating events, particularly at the Winter Olympics, have historically outpaced those for several other winter sports combined, and this popularity has shaped the sport's development in ways that extend well beyond the rink itself.",
                "vi": "Lượng khán giả truyền hình theo dõi các giải trượt băng nghệ thuật lớn, đặc biệt tại Thế vận hội Mùa đông, trong lịch sử từng vượt xa nhiều môn thể thao mùa đông khác cộng lại, và sự phổ biến này đã định hình sự phát triển của môn thể thao theo những cách vượt ra ngoài phạm vi sân băng."
              },
              {
                "id": "t200-p2-p4s2",
                "en": "Broadcasters favor programming that generates strong emotional narratives, and skaters who successfully cultivate a compelling public persona often attract sponsorship deals considerably larger than their competitive rankings alone would predict.",
                "vi": "Các đài truyền hình ưu ái những nội dung giàu câu chuyện cảm xúc, và những vận động viên xây dựng thành công hình ảnh công chúng cuốn hút thường thu hút được các hợp đồng tài trợ lớn hơn nhiều so với mức mà thứ hạng thi đấu thuần túy có thể dự đoán."
              },
              {
                "id": "t200-p2-p4s3",
                "en": "Some sport administrators worry that this dynamic quietly rewards charisma and marketability over pure technical achievement, subtly shifting incentives in a sport already criticized for the ambiguity of its scoring.",
                "vi": "Một số nhà quản lý thể thao lo ngại rằng động lực này âm thầm tưởng thưởng cho sức hút cá nhân và giá trị thương mại hơn là thành tích kỹ thuật thuần túy, làm dịch chuyển tinh tế các động cơ trong một môn thể thao vốn đã bị chỉ trích vì sự mơ hồ trong khâu chấm điểm."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t200-p2-p5s1",
                "en": "Mental health concerns among competitive skaters, while not unique to the sport, appear to be intensified by factors that are somewhat distinctive to figure skating's particular structure.",
                "vi": "Những lo ngại về sức khỏe tâm thần ở các vận động viên trượt băng thi đấu, dù không phải là cá biệt của riêng môn này, dường như bị khuếch đại bởi những yếu tố khá đặc thù trong cấu trúc của trượt băng nghệ thuật."
              },
              {
                "id": "t200-p2-p5s2",
                "en": "The subjective nature of artistic scoring may leave athletes feeling that their fate rests partly on factors beyond their direct control, a sense of powerlessness that sports psychologists suggest can heighten anxiety more than sports where performance is measured by an objective clock or scoreboard.",
                "vi": "Bản chất chủ quan của điểm nghệ thuật có thể khiến vận động viên cảm thấy số phận mình phần nào phụ thuộc vào những yếu tố nằm ngoài tầm kiểm soát trực tiếp, một cảm giác bất lực mà các nhà tâm lý học thể thao cho rằng có thể làm gia tăng lo âu nhiều hơn so với các môn có thành tích được đo bằng đồng hồ hay bảng điểm khách quan."
              },
              {
                "id": "t200-p2-p5s3",
                "en": "Extremely young competitive ages in some disciplines, though gradually being addressed through revised eligibility rules, have additionally drawn concern from researchers who study the long-term effects of intense early specialization on adolescent athletes.",
                "vi": "Độ tuổi thi đấu cực trẻ ở một số nội dung, dù đang dần được điều chỉnh thông qua các quy định mới về điều kiện tham dự, cũng làm dấy lên mối quan ngại từ các nhà nghiên cứu về tác động lâu dài của việc chuyên môn hóa cường độ cao quá sớm đối với vận động viên vị thành niên."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t200-p2-p6s1",
                "en": "Looking forward, several skating federations have begun experimenting with technology intended to reduce, though probably never fully eliminate, the subjectivity embedded in artistic scoring.",
                "vi": "Hướng tới tương lai, một số liên đoàn trượt băng đã bắt đầu thử nghiệm công nghệ nhằm giảm bớt — dù có lẽ không bao giờ xóa bỏ hoàn toàn — tính chủ quan gắn liền với chấm điểm nghệ thuật."
              },
              {
                "id": "t200-p2-p6s2",
                "en": "Motion-tracking systems capable of measuring rotation speed, jump height, and landing quality with far greater precision than a human eye could offer one avenue for standardizing technical evaluation, even as most officials acknowledge that no algorithm currently exists that can meaningfully assess artistry or emotional expression.",
                "vi": "Các hệ thống theo dõi chuyển động có khả năng đo tốc độ xoay, độ cao cú nhảy và chất lượng tiếp băng với độ chính xác vượt trội so với mắt thường mở ra một hướng đi để chuẩn hóa khâu đánh giá kỹ thuật, ngay cả khi phần lớn quan chức thừa nhận hiện chưa có thuật toán nào đánh giá thực chất được tính nghệ thuật hay sự biểu cảm."
              },
              {
                "id": "t200-p2-p6s3",
                "en": "Whether such tools ultimately narrow the gap between figure skating's athletic and artistic identities, or merely relocate the debate to a new technical frontier, remains very much an open question within the sport.",
                "vi": "Liệu những công cụ như vậy cuối cùng có thu hẹp khoảng cách giữa bản sắc thể thao và nghệ thuật của trượt băng, hay chỉ đơn thuần chuyển cuộc tranh luận sang một mặt trận kỹ thuật mới, vẫn còn là một câu hỏi rất bỏ ngỏ trong nội bộ bộ môn này."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t200-q11",
            "num": 11,
            "statement": "According to the passage, what has repeated exposure to landing forces from quadruple jumps been linked to?",
            "options": [
              {
                "letter": "A",
                "text": "It has been linked to a complete ban on quadruple jumps"
              },
              {
                "letter": "B",
                "text": "It has been linked to shorter training schedules for young skaters"
              },
              {
                "letter": "C",
                "text": "It has been linked to improvements in landing technique over time"
              },
              {
                "letter": "D",
                "text": "It has been linked to stress fractures and chronic joint problems"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p2-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng dựa vào Đoạn 2: lực tiếp băng gấp nhiều lần trọng lượng cơ thể từ cú nhảy bốn vòng nếu lặp đi lặp lại có liên quan đến gãy xương do mỏi và các vấn đề khớp mãn tính."
          },
          {
            "id": "t200-q12",
            "num": 12,
            "statement": "The word \"underestimated\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "undervalued"
              },
              {
                "letter": "B",
                "text": "documented"
              },
              {
                "letter": "C",
                "text": "exaggerated"
              },
              {
                "letter": "D",
                "text": "witnessed"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p2-p2s1",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì trong Đoạn 2, \"underestimated\" (bị đánh giá thấp/xem nhẹ) khi khán giả chỉ nhìn màn trình diễn mà không thấy khổ luyện đồng nghĩa với \"undervalued\"."
          },
          {
            "id": "t200-q13",
            "num": 13,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Quadruple jumps are the only factor judges consider in scoring"
              },
              {
                "letter": "B",
                "text": "Figure skating's blend of sport and art fuels debate on scoring and health"
              },
              {
                "letter": "C",
                "text": "Broadcasters alone determine how figure skating scoring rules change"
              },
              {
                "letter": "D",
                "text": "Figure skating judging relies entirely on objective, measurable criteria"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t200-p2-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án B đúng vì toàn bài (Đoạn 1 đến Đoạn 6) tập trung vào sự giao thoa giữa thể thao và nghệ thuật của trượt băng, kéo theo tranh cãi về chấm điểm, thương mại hóa và sức khỏe vận động viên."
          },
          {
            "id": "t200-q14",
            "num": 14,
            "statement": "The word \"they\" in paragraph 3 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "skaters"
              },
              {
                "letter": "B",
                "text": "judging panels"
              },
              {
                "letter": "C",
                "text": "such accusations"
              },
              {
                "letter": "D",
                "text": "federation officials"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t200-p2-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án A đúng vì trong câu 3 Đoạn 3 (\"though skaters say they remain skeptical...\"), đại từ \"they\" thay thế cho danh từ \"skaters\" (các vận động viên trượt băng)."
          },
          {
            "id": "t200-q15",
            "num": 15,
            "statement": "According to the passage, what are the two components that make up a figure skater's score?",
            "options": [
              {
                "letter": "A",
                "text": "An artistry score and a score based on skater popularity"
              },
              {
                "letter": "B",
                "text": "A technical score and a score based on audience votes"
              },
              {
                "letter": "C",
                "text": "A technical score and a score for costume design only"
              },
              {
                "letter": "D",
                "text": "A technical score and a component score for artistry"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p2-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng dựa vào câu 1 Đoạn 3: điểm số trượt băng kết hợp giữa điểm kỹ thuật (technical score) và điểm thành phần (component score) đánh giá tính nghệ thuật."
          },
          {
            "id": "t200-q16",
            "num": 16,
            "statement": "According to the passage, which of the following is NOT mentioned as a factor affecting skaters' mental health?",
            "options": [
              {
                "letter": "A",
                "text": "Very young competitive ages in some skating disciplines"
              },
              {
                "letter": "B",
                "text": "Constant travel schedules between international competitions"
              },
              {
                "letter": "C",
                "text": "Every skater experiencing severe anxiety because of subjective judging"
              },
              {
                "letter": "D",
                "text": "The subjective nature of artistic scoring creating a sense of powerlessness"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t200-p2-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì Đoạn 5 đề cập sự bất lực trước điểm số chủ quan và độ tuổi thi đấu quá trẻ ảnh hưởng tới tâm lý, không hề nhắc đến lịch trình di chuyển liên tục giữa các giải quốc tế."
          },
          {
            "id": "t200-q17",
            "num": 17,
            "statement": "The word \"cultivate\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "imitate"
              },
              {
                "letter": "B",
                "text": "abandon"
              },
              {
                "letter": "C",
                "text": "measure"
              },
              {
                "letter": "D",
                "text": "develop"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p2-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"cultivate a compelling public persona\" nghĩa là xây dựng/phát triển hình ảnh công chúng cuốn hút, gần nghĩa nhất với \"develop\"."
          },
          {
            "id": "t200-q18",
            "num": 18,
            "statement": "What can be inferred from the passage about the use of motion-tracking technology in figure skating judging?",
            "options": [
              {
                "letter": "A",
                "text": "It was created because broadcasters demanded shorter competition formats"
              },
              {
                "letter": "B",
                "text": "It could reduce subjectivity in technical scoring but cannot yet judge artistry"
              },
              {
                "letter": "C",
                "text": "It has already fully replaced human judges in every major competition"
              },
              {
                "letter": "D",
                "text": "Coaches increasingly balance technical content against injury risk in training"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t200-p2-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng dựa vào Đoạn 6 (kết hợp bối cảnh Đoạn 3): công nghệ theo dõi chuyển động giúp chuẩn hóa đánh giá kỹ thuật, nhưng hiện chưa có thuật toán nào đánh giá được nghệ thuật hay cảm xúc."
          },
          {
            "id": "t200-q19",
            "num": 19,
            "statement": "According to the passage, what do some sport administrators worry about regarding skaters with strong public personas?",
            "options": [
              {
                "letter": "A",
                "text": "That marketability may be rewarded over pure technical achievement"
              },
              {
                "letter": "B",
                "text": "That broadcasters refuse to air events featuring popular skaters"
              },
              {
                "letter": "C",
                "text": "That sponsorship deals are now banned in major competitions"
              },
              {
                "letter": "D",
                "text": "That such skaters always perform worse technically than others"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p2-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng dựa vào câu cuối Đoạn 4: một số nhà quản lý lo ngại sức hút cá nhân và giá trị thương mại được đề cao hơn thành tích kỹ thuật thuần túy."
          },
          {
            "id": "t200-q20",
            "num": 20,
            "statement": "What is the author's overall attitude toward the debate over figure skating's classification as art or sport?",
            "options": [
              {
                "letter": "A",
                "text": "Focused only on criticizing broadcasters for over-commercializing skating"
              },
              {
                "letter": "B",
                "text": "Dismissive of concerns about skaters' mental health and injuries"
              },
              {
                "letter": "C",
                "text": "Balanced, presenting the debate as genuinely unresolved rather than settled"
              },
              {
                "letter": "D",
                "text": "Firmly convinced that figure skating should not be considered a sport at all"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t200-p2-p6s1",
            "location": "Đoạn 6 (Toàn bài)",
            "explain": "Đáp án C đúng vì từ Đoạn 1 đến Đoạn 6, tác giả trình bày cả hai luồng ý kiến và khẳng định cuộc tranh luận về bản sắc thể thao – nghệ thuật vẫn thực sự bỏ ngỏ chứ chưa ngã ngũ."
          }
        ],
        "supportVocab": [
          {
            "word": "duality",
            "meaning": "tính hai mặt, tính lưỡng phân"
          },
          {
            "word": "subjectivity",
            "meaning": "tính chủ quan"
          },
          {
            "word": "accusation",
            "meaning": "lời cáo buộc"
          },
          {
            "word": "marketability",
            "meaning": "giá trị thương mại, sức hút thị trường"
          },
          {
            "word": "powerlessness",
            "meaning": "cảm giác bất lực"
          },
          {
            "word": "precision",
            "meaning": "độ chính xác"
          }
        ],
        "keywordTable": [
          {
            "q": "underestimated",
            "p": "undervalued",
            "vi": "bị đánh giá thấp / xem nhẹ",
            "ipa": "/ˌʌndərˈestɪmeɪtɪd/ – /ˌʌndərˈvæljuːd/"
          },
          {
            "q": "cultivate",
            "p": "develop",
            "vi": "xây dựng / trau dồi, phát triển",
            "ipa": "/ˈkʌltɪveɪt/ – /dɪˈveləp/"
          },
          {
            "q": "linked to stress fractures and chronic joint problems",
            "p": "linked to stress fractures and chronic joint problems",
            "vi": "gây gãy xương do mỏi và bệnh khớp mãn tính",
            "ipa": "/ˈfræktʃərz/"
          },
          {
            "q": "rewards charisma and marketability over pure technical achievement",
            "p": "marketability may be rewarded over pure technical achievement",
            "vi": "giá trị thương mại được đề cao hơn thành tích kỹ thuật",
            "ipa": "/ˌmɑːrkɪtəˈbɪləti/"
          },
          {
            "q": "standardizing technical evaluation ... no algorithm ... can meaningfully assess artistry",
            "p": "reduce subjectivity in technical scoring but cannot yet judge artistry",
            "vi": "chuẩn hóa kỹ thuật nhưng chưa thể chấm nghệ thuật",
            "ipa": "/ˈælɡərɪðəm/"
          }
        ]
      },
      {
        "id": "t200-p3",
        "testId": "vstep-reading-02",
        "testNumber": "02",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "The Elusive Causes of Crime",
        "titleVi": "Những nguyên nhân khó nắm bắt của tội phạm",
        "scanTerms": [],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t200-p3-p1s1",
                "en": "Crime has occupied criminologists, economists, and policymakers for well over a century, yet consensus on its fundamental causes remains elusive despite an extraordinary volume of accumulated research.",
                "vi": "Tội phạm đã thu hút sự quan tâm của các nhà tội phạm học, nhà kinh tế học và giới hoạch định chính sách suốt hơn một thế kỷ, song sự đồng thuận về các nguyên nhân căn bản của nó vẫn khó đạt được bất chấp khối lượng nghiên cứu tích lũy khổng lồ."
              },
              {
                "id": "t200-p3-p1s2",
                "en": "Part of the difficulty lies in the sheer diversity of behaviors the term encompasses, ranging from impulsive acts of violence to meticulously planned financial fraud, each of which may respond to entirely different explanatory frameworks and, by extension, different policy interventions.",
                "vi": "Một phần khó khăn nằm ở sự đa dạng rất lớn của các hành vi nằm dưới thuật ngữ này, trải dài từ những hành động bạo lực bộc phát đến gian lận tài chính được toan tính tỉ mỉ, mỗi loại lại có thể phù hợp với những khung lý giải hoàn toàn khác nhau và theo đó đòi hỏi các biện pháp chính sách khác nhau."
              },
              {
                "id": "t200-p3-p1s3",
                "en": "Any attempt to reduce crime to a single cause, however intuitively appealing, tends to collapse once tested against the messy variability of actual criminal behavior across different societies and historical periods.",
                "vi": "Mọi nỗ lực quy giản tội phạm về một nguyên nhân duy nhất, dù nghe có vẻ hợp lý theo trực giác đến đâu, đều dễ sụp đổ khi đối chiếu với sự biến thiên phức tạp của hành vi phạm tội thực tế qua các xã hội và giai đoạn lịch sử khác nhau."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t200-p3-p2s1",
                "en": "Two broad theoretical traditions have long dominated the field, though neither has fully displaced the other.",
                "vi": "Hai truyền thống lý thuyết lớn từ lâu đã chi phối lĩnh vực này, dù chưa trường phái nào thay thế hoàn toàn trường phái kia."
              },
              {
                "id": "t200-p3-p2s2",
                "en": "Classical criminology, rooted in eighteenth-century philosophy, treats offenders as rational actors who weigh potential gains against the likelihood and severity of punishment, a framework that continues to underpin much contemporary sentencing policy.",
                "vi": "Tội phạm học cổ điển, bắt nguồn từ triết học thế kỷ 18, xem người phạm tội là những chủ thể lý trí biết cân nhắc giữa lợi ích tiềm năng với khả năng bị trừng phạt và mức độ nghiêm khắc của hình phạt — một khung tư duy vẫn tiếp tục làm nền tảng cho phần lớn chính sách tuyên án hiện đại."
              },
              {
                "id": "t200-p3-p2s3",
                "en": "Positivist criminology, by contrast, locates the roots of criminal behavior in factors substantially outside an individual's immediate control — psychological disposition, social environment, or even, according to some contested strands of research, biological predisposition — implying that punishment alone addresses only the symptom rather than the underlying cause.",
                "vi": "Ngược lại, tội phạm học thực chứng đặt gốc rễ hành vi phạm tội vào các yếu tố phần lớn nằm ngoài tầm kiểm soát trực tiếp của cá nhân — khuynh hướng tâm lý, môi trường xã hội, hoặc thậm chí theo một số nhánh nghiên cứu gây tranh cãi là khuynh hướng sinh học — hàm ý rằng chỉ trừng phạt đơn thuần mới chỉ xử lý phần ngọn chứ không giải quyết căn nguyên sâu xa."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t200-p3-p3s1",
                "en": "Empirical support for purely economic explanations of crime is considerably more mixed than early theorists assumed it would be.",
                "vi": "Bằng chứng thực nghiệm cho các cách giải thích thuần túy về kinh tế đối với tội phạm có tính đa chiều hơn nhiều so với giả định của các nhà lý thuyết thuở đầu."
              },
              {
                "id": "t200-p3-p3s2",
                "en": "While concentrated poverty and stark income inequality correlate with elevated crime rates across numerous studies, the relationship is neither uniform nor straightforwardly causal; some economically disadvantaged communities exhibit remarkably low crime rates, a pattern researchers increasingly attribute to the strength of local social networks and informal community oversight rather than to income levels themselves.",
                "vi": "Dù tình trạng nghèo đói tập trung và bất bình đẳng thu nhập sâu sắc có tương quan với tỷ lệ tội phạm cao trong nhiều nghiên cứu, mối quan hệ này không đồng nhất cũng không mang tính nhân quả trực tiếp; một số cộng đồng khó khăn về kinh tế vẫn duy trì tỷ lệ tội phạm thấp đáng kinh ngạc — một quy luật mà giới nghiên cứu ngày càng quy cho sức mạnh của mạng lưới xã hội địa phương và sự giám sát cộng đồng phi chính thức hơn là bản thân mức thu nhập."
              },
              {
                "id": "t200-p3-p3s3",
                "en": "This suggests that economic deprivation may function less as a direct trigger and more as one condition among several that, in combination, raise the probability of criminal behavior.",
                "vi": "Điều này gợi ý rằng sự thiếu thốn kinh tế có thể đóng vai trò như một điều kiện trong nhiều yếu tố kết hợp làm tăng xác suất phạm tội hơn là một ngòi nổ trực tiếp."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t200-p3-p4s1",
                "en": "Predictive policing tools, which use historical crime data to forecast where future offenses are statistically likely to occur, have been adopted by numerous police departments on the promise of allocating scarce resources more efficiently — and the underlying premise, however contested its execution has proven, is not without a degree of empirical justification.",
                "vi": "Các công cụ cảnh sát dự đoán, vốn sử dụng dữ liệu tội phạm lịch sử để dự báo nơi các hành vi phạm pháp có khả năng xảy ra về mặt thống kê trong tương lai, đã được nhiều sở cảnh sát áp dụng với kỳ vọng phân bổ hiệu quả hơn nguồn lực hạn chế — và tiền đề cốt lõi của nó, dù cách triển khai gây nhiều tranh cãi, không phải không có cơ sở thực nghiệm nhất định."
              },
              {
                "id": "t200-p3-p4s2",
                "en": "Departments using such systems in several pilot programs reported modest reductions in certain property-crime categories within targeted zones, though whether these gains reflect genuine crime prevention or merely displacement of criminal activity into neighboring, unmonitored areas remains a question the existing data cannot fully resolve.",
                "vi": "Các đơn vị sử dụng hệ thống này trong một số chương trình thí điểm đã ghi nhận mức giảm khiêm tốn ở một số nhóm tội phạm tài sản trong các khu vực mục tiêu, song liệu thành quả đó phản ánh sự phòng ngừa tội phạm thực chất hay chỉ là sự dịch chuyển hoạt động phạm tội sang các khu vực lân cận không bị giám sát vẫn là câu hỏi dữ liệu hiện có chưa thể giải đáp trọn vẹn."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t200-p3-p5s1",
                "en": "Critics of predictive policing raise a concern that goes well beyond simple accuracy: because the algorithms are trained on historical arrest data, and because policing has historically been concentrated more heavily in certain neighborhoods regardless of actual underlying crime rates, the resulting predictions risk reproducing and even amplifying prior patterns of disproportionate enforcement rather than correcting for them.",
                "vi": "Những người chỉ trích cảnh sát dự đoán nêu ra một mối lo ngại vượt xa câu chuyện độ chính xác đơn thuần: vì thuật toán được huấn luyện trên dữ liệu bắt giữ trong quá khứ, và vì hoạt động tuần tra từ trước vốn tập trung dày đặc hơn ở một số khu phố nhất định bất kể tỷ lệ tội phạm thực tế ra sao, các dự đoán tạo ra có nguy cơ tái lập và thậm chí khuếch đại những khuôn mẫu thực thi pháp luật thiếu cân xứng trước đó thay vì điều chỉnh chúng."
              },
              {
                "id": "t200-p3-p5s2",
                "en": "Such a feedback loop, once established, may prove difficult to detect from within the system itself, since each cycle of concentrated policing generates precisely the kind of arrest data that appears, superficially, to validate the original prediction.",
                "vi": "Một vòng lặp phản hồi như vậy một khi hình thành có thể rất khó phát hiện từ chính bên trong hệ thống, vì mỗi chu kỳ tăng cường cảnh sát lại tạo ra đúng loại dữ liệu bắt giữ mà bề ngoài có vẻ như xác nhận tính đúng đắn của dự đoán ban đầu."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t200-p3-p6s1",
                "en": "Whether punitive deterrence or rehabilitative intervention more effectively reduces reoffending remains a genuinely contested empirical question rather than a settled matter of ideology, and the picture that recidivism research paints resists simple summary.",
                "vi": "Liệu răn đe bằng hình phạt hay can thiệp cải tạo giúp giảm tái phạm hiệu quả hơn vẫn là một câu hỏi thực nghiệm còn nhiều tranh luận thay vì một vấn đề ý thức hệ đã ngã ngũ, và bức tranh từ các nghiên cứu về tái phạm khó có thể tóm gọn đơn giản."
              },
              {
                "id": "t200-p3-p6s2",
                "en": "Programs emphasizing education, vocational training, and mental health treatment during incarceration have, in several long-term studies, been associated with meaningfully lower reoffending rates than sentencing length alone would predict, yet the same body of research cautions that these effects vary considerably depending on program quality, participant selection, and the availability of post-release support — variables that are frequently under-reported in studies claiming broad success.",
                "vi": "Các chương trình chú trọng giáo dục, đào tạo nghề và điều trị sức khỏe tâm thần trong thời gian giam giữ, qua nhiều nghiên cứu dài hạn, cho thấy mối liên hệ với tỷ lệ tái phạm thấp hơn đáng kể so với chỉ xét riêng thời hạn án tù; tuy nhiên chính khối nghiên cứu đó cũng cảnh báo rằng hiệu quả này dao động mạnh tùy chất lượng chương trình, đối tượng tham gia và sự hỗ trợ sau khi ra tù — những biến số thường bị báo cáo thiếu trong các nghiên cứu tuyên bố thành công rộng rãi."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t200-p3-p7s1",
                "en": "Taken together, the accumulated evidence resists any tidy narrative in which a single cause, or a single remedy, adequately explains criminal behavior or its prevention.",
                "vi": "Tổng hợp lại, khối bằng chứng tích lũy bác bỏ mọi câu chuyện gọn ghẽ trong đó một nguyên nhân duy nhất, hay một biện pháp khắc phục đơn lẻ, có thể giải thích thỏa đáng hành vi phạm tội hoặc cách phòng ngừa nó."
              },
              {
                "id": "t200-p3-p7s2",
                "en": "Crime appears instead as an outcome shaped by the interaction of individual circumstance, community structure, and institutional response, an interaction complex enough that even well-designed interventions produce effects that vary substantially depending on context.",
                "vi": "Thay vào đó, tội phạm hiện lên như một kết quả được định hình bởi sự tương tác giữa hoàn cảnh cá nhân, cấu trúc cộng đồng và phản ứng của thể chế — một sự tương tác đủ phức tạp để ngay cả những biện pháp can thiệp được thiết kế công phu cũng tạo ra tác động khác biệt lớn tùy bối cảnh."
              },
              {
                "id": "t200-p3-p7s3",
                "en": "Policymakers who treat any single theory as sufficient, whether classical, positivist, or purely technological, do so, the evidence suggests, at the cost of overlooking precisely the complexity that decades of criminological research have worked to establish.",
                "vi": "Bằng chứng cho thấy các nhà hoạch định chính sách coi bất kỳ lý thuyết đơn lẻ nào là đủ đầy — dù là cổ điển, thực chứng hay thuần túy công nghệ — đang tự đánh đổi bằng việc bỏ qua chính sự phức tạp mà hàng thập kỷ nghiên cứu tội phạm học đã nỗ lực chứng minh."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t200-q21",
            "num": 21,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Classical deterrence theory alone fully explains most criminal behavior"
              },
              {
                "letter": "B",
                "text": "Economic poverty is the sole and direct cause of nearly all crime"
              },
              {
                "letter": "C",
                "text": "Crime results from interacting causes that resist any single explanatory theory"
              },
              {
                "letter": "D",
                "text": "Predictive policing has definitively solved the problem of urban crime"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t200-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án C đúng vì toàn bài (Đoạn 1 đến Đoạn 7) khẳng định tội phạm là kết quả tương tác phức tạp của nhiều yếu tố cá nhân, cộng đồng và thể chế nên không thể giải thích bằng một lý thuyết đơn lẻ."
          },
          {
            "id": "t200-q22",
            "num": 22,
            "statement": "According to the passage, how does positivist criminology differ from classical criminology in explaining crime?",
            "options": [
              {
                "letter": "A",
                "text": "It claims environmental factors have no influence on behavior at all"
              },
              {
                "letter": "B",
                "text": "It argues punishment is the only effective tool against crime"
              },
              {
                "letter": "C",
                "text": "It treats offenders as rational actors weighing punishment and reward"
              },
              {
                "letter": "D",
                "text": "It attributes criminal behavior mainly to factors beyond an individual's control"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p3-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng dựa vào Đoạn 2: khác với trường phái cổ điển xem người phạm tội hành động có lý trí, tội phạm học thực chứng quy nguyên nhân cho các yếu tố phần lớn ngoài tầm kiểm soát của cá nhân như tâm lý, môi trường xã hội hay sinh học."
          },
          {
            "id": "t200-q23",
            "num": 23,
            "statement": "The word \"elusive\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "highly detailed"
              },
              {
                "letter": "B",
                "text": "hard to achieve"
              },
              {
                "letter": "C",
                "text": "quickly forgotten"
              },
              {
                "letter": "D",
                "text": "widely accepted"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p3-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì trong Đoạn 1, \"consensus ... remains elusive\" nghĩa là sự đồng thuận vẫn khó nắm bắt hoặc khó đạt được, đồng nghĩa với \"hard to achieve\"."
          },
          {
            "id": "t200-q24",
            "num": 24,
            "statement": "According to the passage, why do some economically disadvantaged communities show low crime rates despite poverty?",
            "options": [
              {
                "letter": "A",
                "text": "Concentrated poverty and income inequality correlate with elevated crime rates"
              },
              {
                "letter": "B",
                "text": "Economic deprivation always directly causes higher crime without exception"
              },
              {
                "letter": "C",
                "text": "Researchers found income levels are completely unrelated to crime rates"
              },
              {
                "letter": "D",
                "text": "Strong local social networks and community oversight may offset poverty's effects"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng dựa vào Đoạn 3: một số cộng đồng nghèo vẫn có tỷ lệ tội phạm thấp nhờ mạng lưới xã hội địa phương vững mạnh và sự giám sát cộng đồng phi chính thức."
          },
          {
            "id": "t200-q25",
            "num": 25,
            "statement": "The word \"them\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "historical arrest data"
              },
              {
                "letter": "B",
                "text": "prior patterns of disproportionate enforcement"
              },
              {
                "letter": "C",
                "text": "the algorithms"
              },
              {
                "letter": "D",
                "text": "the resulting predictions"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t200-p3-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì ở cuối Đoạn 5 (\"rather than correcting for them\"), đại từ \"them\" thay thế cho cụm \"prior patterns of disproportionate enforcement\" đứng ngay trước đó."
          },
          {
            "id": "t200-q26",
            "num": 26,
            "statement": "According to the passage, which of the following is NOT mentioned as being associated with lower reoffending rates?",
            "options": [
              {
                "letter": "A",
                "text": "Vocational training provided while inmates are incarcerated"
              },
              {
                "letter": "B",
                "text": "Educational programs offered to inmates during incarceration"
              },
              {
                "letter": "C",
                "text": "Every program that includes education always guarantees lower reoffending"
              },
              {
                "letter": "D",
                "text": "The total length of the original prison sentence"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t200-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án C đúng vì Đoạn 6 cho biết các chương trình giáo dục, đào tạo nghề và chăm sóc tâm thần có gắn với mức tái phạm thấp hơn nhưng hiệu quả còn phụ thuộc chất lượng và hỗ trợ sau ra tù, chứ không hề đảm bảo mọi chương trình giáo dục đều luôn giảm tái phạm."
          },
          {
            "id": "t200-q27",
            "num": 27,
            "statement": "What can be inferred about the relationship between predictive policing and patterns of disproportionate enforcement?",
            "options": [
              {
                "letter": "A",
                "text": "The tools may reinforce existing enforcement patterns rather than correct them"
              },
              {
                "letter": "B",
                "text": "Predictive policing tools were designed specifically to eliminate any bias in arrest data"
              },
              {
                "letter": "C",
                "text": "Departments using predictive tools reported modest reductions in certain property crimes"
              },
              {
                "letter": "D",
                "text": "Disproportionate enforcement patterns exist mainly because algorithms were coded with technical errors"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t200-p3-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng dựa vào Đoạn 5: vì thuật toán học từ dữ liệu bắt giữ cũ vốn thiên lệch theo khu vực, cảnh sát dự đoán có nguy cơ củng cố và khuếch đại các khuôn mẫu thực thi thiếu cân xứng thay vì khắc phục chúng."
          },
          {
            "id": "t200-q28",
            "num": 28,
            "statement": "According to the passage, how does the predictive policing feedback loop sustain itself over time?",
            "options": [
              {
                "letter": "A",
                "text": "Concentrated policing generates arrest data that appears to confirm the original prediction"
              },
              {
                "letter": "B",
                "text": "The feedback loop is easily detected and corrected through internal audits"
              },
              {
                "letter": "C",
                "text": "Police departments deliberately falsify arrest records to support their algorithms"
              },
              {
                "letter": "D",
                "text": "Policing has historically been concentrated more heavily in certain neighborhoods"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p3-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng dựa vào câu cuối Đoạn 5: mỗi chu kỳ tập trung tuần tra lại tạo ra chính dữ liệu bắt giữ mới khiến bề ngoài có vẻ xác nhận dự đoán ban đầu, duy trì vòng lặp phản hồi."
          },
          {
            "id": "t200-q29",
            "num": 29,
            "statement": "The word \"amplifying\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "duplicating"
              },
              {
                "letter": "B",
                "text": "intensifying"
              },
              {
                "letter": "C",
                "text": "publicizing"
              },
              {
                "letter": "D",
                "text": "reducing"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p3-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì trong Đoạn 5, \"amplifying\" (khuếch đại, làm tăng thêm) đi cùng \"reproducing\" mang nghĩa gần nhất với \"intensifying\" (làm mạnh thêm/trầm trọng thêm)."
          },
          {
            "id": "t200-q30",
            "num": 30,
            "statement": "What is the author's overall stance toward single-cause explanations of crime?",
            "options": [
              {
                "letter": "A",
                "text": "Mildly doubtful but ultimately convinced classical theory is correct"
              },
              {
                "letter": "B",
                "text": "Focused solely on criticizing predictive policing technology specifically"
              },
              {
                "letter": "C",
                "text": "Neutral to the point of offering no assessment of any theory"
              },
              {
                "letter": "D",
                "text": "Skeptical, emphasizing that no single theory adequately accounts for crime"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t200-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án D đúng vì ở Đoạn 1 và Đoạn 7, tác giả bác bỏ cách giải thích đơn nguyên nhân và cảnh báo các nhà hoạch định chính sách không nên xem bất kỳ lý thuyết đơn lẻ nào là đủ."
          }
        ],
        "supportVocab": [
          {
            "word": "consensus",
            "meaning": "sự đồng thuận"
          },
          {
            "word": "displacement",
            "meaning": "sự dịch chuyển sang nơi khác"
          },
          {
            "word": "disproportionate",
            "meaning": "thiếu cân xứng, không đồng đều"
          },
          {
            "word": "deterrence",
            "meaning": "sự răn đe"
          },
          {
            "word": "incarceration",
            "meaning": "sự giam giữ, bỏ tù"
          },
          {
            "word": "remedy",
            "meaning": "biện pháp khắc phục"
          }
        ],
        "keywordTable": [
          {
            "q": "elusive",
            "p": "hard to achieve",
            "vi": "khó nắm bắt / khó đạt được",
            "ipa": "/ɪˈluːsɪv/"
          },
          {
            "q": "amplifying",
            "p": "intensifying",
            "vi": "khuếch đại / làm trầm trọng thêm",
            "ipa": "/ˈæmplɪfaɪɪŋ/ – /ɪnˈtensɪfaɪɪŋ/"
          },
          {
            "q": "outside an individual's immediate control",
            "p": "beyond an individual's control",
            "vi": "ngoài tầm kiểm soát của cá nhân",
            "ipa": "/bɪˈjɑːnd ... kənˈtroʊl/"
          },
          {
            "q": "strength of local social networks and informal community oversight",
            "p": "strong local social networks and community oversight",
            "vi": "mạng lưới xã hội và giám sát cộng đồng chặt chẽ",
            "ipa": "/ˈoʊvərsaɪt/"
          },
          {
            "q": "generates ... arrest data that appears ... to validate the original prediction",
            "p": "generates arrest data that appears to confirm the original prediction",
            "vi": "tạo dữ liệu bắt giữ dường như xác nhận dự đoán ban đầu",
            "ipa": "/ˈvælɪdeɪt/"
          }
        ]
      },
      {
        "id": "t200-p4",
        "testId": "vstep-reading-02",
        "testNumber": "02",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Solar Power's Uncertain Trajectory",
        "titleVi": "Quỹ đạo còn nhiều ẩn số của điện mặt trời",
        "scanTerms": [],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t200-p4-p1s1",
                "en": "Solar photovoltaic technology has moved, within roughly two decades, from a niche and heavily subsidized energy source to one of the cheapest forms of new electricity generation in much of the world, a trajectory that few energy analysts anticipated with any confidence as recently as the early 2000s.",
                "vi": "Công nghệ quang điện mặt trời, chỉ trong khoảng hai thập kỷ, đã chuyển mình từ một nguồn năng lượng ngách được trợ cấp nặng nề thành một trong những hình thức phát điện mới rẻ nhất tại phần lớn thế giới — một quỹ đạo mà ít nhà phân tích năng lượng dám dự báo tự tin ngay cả vào đầu thập niên 2000."
              },
              {
                "id": "t200-p4-p1s2",
                "en": "Not only has the cost of manufacturing solar panels fallen dramatically, but the pace of that decline has itself accelerated in ways that continue to outstrip even relatively optimistic industry forecasts, complicating any attempt to project the technology's trajectory more than a few years into the future with real precision.",
                "vi": "Không chỉ chi phí sản xuất tấm pin mặt trời giảm mạnh, tốc độ sụt giảm đó tự thân nó còn tăng tốc theo cách tiếp tục vượt xa ngay cả những dự báo lạc quan tương đối của ngành, gây khó khăn cho mọi nỗ lực dự phóng chính xác quỹ đạo công nghệ này xa hơn vài năm tới."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t200-p4-p2s1",
                "en": "The physical efficiency of converting sunlight into electricity remains bound by thermodynamic limits that no amount of engineering can fully overcome, though commercially available panels still operate well below even these theoretical ceilings, leaving meaningful room for incremental improvement.",
                "vi": "Hiệu suất vật lý của việc chuyển hóa ánh sáng mặt trời thành điện năng vẫn bị ràng buộc bởi các giới hạn nhiệt động lực học mà không một giải pháp kỹ thuật nào có thể vượt qua hoàn toàn, dù các tấm pin thương mại hiện vẫn vận hành thấp hơn nhiều so với ngưỡng trần lý thuyết đó, để lại dư địa đáng kể cho cải tiến từng bước."
              },
              {
                "id": "t200-p4-p2s2",
                "en": "Laboratory prototypes using multi-junction cell designs have achieved efficiencies exceeding forty percent under concentrated light, a figure that may eventually filter down into mass-market products, though the manufacturing costs associated with such designs currently make widespread commercial deployment appear, at best, a distant and uncertain prospect rather than an imminent one.",
                "vi": "Các mẫu thử nghiệm trong phòng thí nghiệm dùng thiết kế pin đa tiếp giáp đã đạt hiệu suất vượt 40% dưới ánh sáng hội tụ — con số cuối cùng có thể lan tỏa sang các sản phẩm đại trà, dù chi phí sản xuất gắn với những thiết kế như vậy hiện khiến việc thương mại hóa rộng rãi trông như một viễn cảnh xa vời và bất định hơn là cận kề."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t200-p4-p3s1",
                "en": "Manufacturing a solar panel is not, in itself, an environmentally costless process, and critics of overly enthusiastic solar advocacy are right to note that producing silicon wafers, purifying raw materials, and assembling finished panels all consume considerable energy, some of it still drawn from fossil-fuel sources depending on where manufacturing occurs.",
                "vi": "Bản thân việc sản xuất một tấm pin mặt trời không phải là quá trình vô hại với môi trường, và những người phản biện sự cổ vũ quá đà cho điện mặt trời có lý khi lưu ý rằng sản xuất tấm bán dẫn silicon, tinh chế nguyên liệu thô và lắp ráp pin thành phẩm đều tiêu tốn lượng năng lượng đáng kể, một phần vẫn lấy từ nhiên liệu hóa thạch tùy thuộc vào địa điểm sản xuất."
              },
              {
                "id": "t200-p4-p3s2",
                "en": "Most life-cycle analyses conclude that a typical panel generates enough clean electricity within one to four years to offset the energy invested in producing it, after which the remaining twenty-plus years of its operational life represent a genuine net energy gain — though this payback estimate, researchers caution, varies considerably depending on the panel's manufacturing location and the carbon intensity of that region's electrical grid.",
                "vi": "Phần lớn các phân tích vòng đời kết luận rằng một tấm pin điển hình tạo ra đủ điện sạch trong vòng một đến bốn năm để bù đắp lượng năng lượng đã đầu tư chế tạo nó, sau đó hơn hai mươi năm vận hành còn lại mang lại mức thặng dư năng lượng thực sự — dù các nhà nghiên cứu lưu ý ước tính thời gian hoàn vốn năng lượng này biến động đáng kể tùy nơi sản xuất tấm pin và cường độ phát thải các-bon của lưới điện khu vực đó."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t200-p4-p4s1",
                "en": "Grid operators increasingly regard the intermittent nature of solar generation as the technology's most consequential limitation, and this concern is not merely theoretical: several regions with high solar penetration have already documented significant operational strain during the transition hours around sunset, when solar output drops sharply just as residential electricity demand typically rises.",
                "vi": "Các đơn vị vận hành lưới điện ngày càng xem tính gián đoạn của điện mặt trời là hạn chế hệ trọng nhất của công nghệ này, và mối lo đó không chỉ mang tính lý thuyết: nhiều khu vực có tỷ trọng điện mặt trời cao đã ghi nhận áp lực vận hành đáng kể vào khung giờ chuyển giao quanh lúc hoàng hôn, khi sản lượng điện mặt trời sụt giảm mạnh đúng lúc nhu cầu điện dân dụng thường tăng cao."
              },
              {
                "id": "t200-p4-p4s2",
                "en": "Battery storage technology, while advancing rapidly, has not yet reached a cost point at which utility-scale deployment can fully resolve this mismatch everywhere, leaving many grid operators to rely on a patchwork of natural-gas peaker plants, demand-response programs, and imported power to smooth over the gap, at least for the foreseeable near term.",
                "vi": "Công nghệ pin lưu trữ, dù đang tiến bộ nhanh, vẫn chưa đạt tới điểm chi phí mà việc triển khai quy mô lớn có thể giải quyết triệt để sự lệch pha này ở mọi nơi, buộc nhiều nhà vận hành lưới điện phải dựa vào sự chắp vá giữa các nhà máy điện khí chạy giờ cao điểm, các chương trình điều chỉnh phụ tải và điện nhập khẩu để san lấp khoảng trống, ít nhất trong tương lai gần có thể dự báo."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t200-p4-p5s1",
                "en": "Whether solar energy's continued cost decline can be attributed primarily to manufacturing scale, to genuine technological innovation, or to sustained government subsidies remains a matter that economists studying the industry have not fully settled, and the honest answer likely involves some combination of all three operating simultaneously rather than any single dominant factor.",
                "vi": "Liệu đà giảm giá liên tục của năng lượng mặt trời chủ yếu bắt nguồn từ quy mô sản xuất, từ đổi mới công nghệ thực chất hay từ trợ cấp duy trì của chính phủ vẫn là vấn đề các nhà kinh tế học nghiên cứu ngành này chưa chốt lại hoàn toàn, và câu trả lời trung thực nhiều khả năng nằm ở sự kết hợp của cả ba yếu tố cùng vận hành đồng thời thay vì một nhân tố chi phối đơn lẻ."
              },
              {
                "id": "t200-p4-p5s2",
                "en": "Removing subsidies abruptly in markets where they remain substantial could, some analysts argue, slow adoption meaningfully in the short term, even if underlying manufacturing costs continue to fall regardless of policy support, a distinction that matters considerably for how policymakers ought to plan any eventual subsidy phase-out.",
                "vi": "Một số nhà phân tích lập luận rằng việc cắt bỏ trợ cấp đột ngột ở những thị trường nơi trợ cấp còn đóng vai trò lớn có thể làm chậm tốc độ phổ cập đáng kể trong ngắn hạn, ngay cả khi chi phí sản xuất nền tiếp tục giảm bất kể sự hỗ trợ chính sách — một sự phân biệt rất quan trọng đối với cách giới hoạch định chính sách lên lộ trình chấm dứt trợ cấp về sau."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t200-p4-p6s1",
                "en": "Large-scale solar installations inevitably compete with agriculture, wildlife habitat, and other forms of land use, a tension that has grown more visible as utility-scale solar farms have expanded into rural areas previously used for farming or left as open space.",
                "vi": "Các dự án điện mặt trời quy mô lớn tất yếu cạnh tranh với nông nghiệp, sinh cảnh hoang dã và các hình thức sử dụng đất khác — một căng thẳng trở nên rõ nét hơn khi các trang trại điện mặt trời công suất lớn mở rộng sang các vùng nông thôn vốn dùng để canh tác hoặc để làm không gian mở."
              },
              {
                "id": "t200-p4-p6s2",
                "en": "Some research suggests that carefully designed 'agrivoltaic' systems, which combine solar panels with compatible crops or grazing livestock on the same land, may substantially reduce this competition, though such dual-use approaches remain far less common than conventional single-use solar farms and their economic viability across diverse crop types has not been thoroughly established.",
                "vi": "Một số nghiên cứu gợi ý rằng các hệ thống \"nông – điện mặt trời\" được thiết kế khéo léo, kết hợp tấm pin với cây trồng phù hợp hoặc chăn thả gia súc trên cùng diện tích đất, có thể giảm đáng kể sự cạnh tranh này, dù các mô hình sử dụng đất kép như vậy vẫn ít phổ biến hơn nhiều so với các trang trại điện mặt trời đơn mục đích truyền thống và hiệu quả kinh tế trên đa dạng loại cây trồng vẫn chưa được kiểm chứng đầy đủ."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t200-p4-p7s1",
                "en": "Taken as a whole, solar energy's future contribution to global electricity generation appears to hinge less on any single technological breakthrough than on the simultaneous resolution of several distinct challenges — storage economics, manufacturing decarbonization, land-use tension, and policy design — none of which can be fully addressed in isolation from the others.",
                "vi": "Nhìn một cách tổng thể, đóng góp tương lai của năng lượng mặt trời vào sản lượng điện toàn cầu dường như ít phụ thuộc vào một đột phá công nghệ đơn lẻ nào mà phụ thuộc vào việc giải quyết đồng thời nhiều thách thức riêng biệt — tính kinh tế của lưu trữ, khử các-bon trong sản xuất, xung đột sử dụng đất và thiết kế chính sách — những vấn đề không thể xử lý trọn vẹn nếu tách rời nhau."
              },
              {
                "id": "t200-p4-p7s2",
                "en": "Analysts who forecast solar's near-total dominance of future electricity markets, and those who dismiss it as fundamentally limited by intermittency, arguably both overstate the degree of certainty that current evidence actually supports.",
                "vi": "Những nhà phân tích dự báo điện mặt trời sẽ thống trị gần như tuyệt đối thị trường điện tương lai, cũng như những người bác bỏ nó vì cho rằng nó bị giới hạn căn bản bởi tính gián đoạn, có lẽ đều đang phóng đại mức độ chắc chắn mà các bằng chứng hiện tại thực sự hậu thuẫn."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t200-q31",
            "num": 31,
            "statement": "What is the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Battery storage technology has completely solved solar's intermittency problem"
              },
              {
                "letter": "B",
                "text": "Solar panel efficiency has already reached its absolute theoretical maximum"
              },
              {
                "letter": "C",
                "text": "Solar energy's future depends on solving several interlinked challenges simultaneously"
              },
              {
                "letter": "D",
                "text": "Government subsidies alone fully explain solar energy's falling costs"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t200-p4-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án C đúng vì toàn bài (từ Đoạn 1 đến Đoạn 7) phân tích sự phát triển nhanh của điện mặt trời cùng các thách thức đan xen cần giải quyết đồng thời như lưu trữ điện, phát thải sản xuất, sử dụng đất và chính sách."
          },
          {
            "id": "t200-q32",
            "num": 32,
            "statement": "According to the passage, what is true about efficiency improvements in solar technology?",
            "options": [
              {
                "letter": "A",
                "text": "Commercial panels operate below theoretical limits, leaving room for gradual gains"
              },
              {
                "letter": "B",
                "text": "Thermodynamic limits are expected to be fully overcome within a decade"
              },
              {
                "letter": "C",
                "text": "Commercial solar panels have now matched laboratory efficiency records exactly"
              },
              {
                "letter": "D",
                "text": "Multi-junction cells have achieved efficiencies exceeding forty percent under concentrated light"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p4-p2s1",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng dựa vào câu 1 Đoạn 2: các tấm pin thương mại hiện vẫn hoạt động dưới ngưỡng giới hạn nhiệt động lực học lý thuyết nên vẫn còn dư địa cải thiện từng bước."
          },
          {
            "id": "t200-q33",
            "num": 33,
            "statement": "The word \"outstrip\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "delay"
              },
              {
                "letter": "B",
                "text": "exceed"
              },
              {
                "letter": "C",
                "text": "match"
              },
              {
                "letter": "D",
                "text": "predict"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p4-p1s2",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì trong Đoạn 1, \"outstrip even relatively optimistic industry forecasts\" nghĩa là vượt qua cả những dự báo lạc quan, đồng nghĩa với \"exceed\"."
          },
          {
            "id": "t200-q34",
            "num": 34,
            "statement": "According to the passage, what determines how long it takes a solar panel to offset the energy used to manufacture it?",
            "options": [
              {
                "letter": "A",
                "text": "Payback time is identical for every panel regardless of where it is made"
              },
              {
                "letter": "B",
                "text": "A typical panel generates enough clean electricity within one to four years"
              },
              {
                "letter": "C",
                "text": "Panels never generate more energy than was used to manufacture them"
              },
              {
                "letter": "D",
                "text": "It varies depending on manufacturing location and that region's grid carbon intensity"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng dựa vào câu 2 Đoạn 3: thời gian hoàn vốn năng lượng của tấm pin thay đổi đáng kể tùy thuộc vào địa điểm sản xuất và cường độ các-bon của lưới điện khu vực đó."
          },
          {
            "id": "t200-q35",
            "num": 35,
            "statement": "The phrase \"this mismatch\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "battery storage technology"
              },
              {
                "letter": "B",
                "text": "utility-scale deployment"
              },
              {
                "letter": "C",
                "text": "the deployment cost point"
              },
              {
                "letter": "D",
                "text": "the demand-output gap"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t200-p4-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"this mismatch\" nhắc lại tình trạng lệch pha vừa nêu ở câu trước khi sản lượng mặt trời giảm mạnh lúc hoàng hôn đúng lúc nhu cầu điện dân dụng tăng (khoảng trống cung – cầu)."
          },
          {
            "id": "t200-q36",
            "num": 36,
            "statement": "According to the passage, which of the following is NOT mentioned as a way grid operators cope with solar intermittency?",
            "options": [
              {
                "letter": "A",
                "text": "Reliance on natural-gas peaker plants during demand spikes"
              },
              {
                "letter": "B",
                "text": "Construction of new large-scale nuclear power plants nationwide"
              },
              {
                "letter": "C",
                "text": "Battery storage systems already relied upon everywhere without limits"
              },
              {
                "letter": "D",
                "text": "Use of demand-response programs to manage peak load"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t200-p4-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng vì Đoạn 4 nhắc đến nhà máy điện khí giờ cao điểm, chương trình điều chỉnh phụ tải và điện nhập khẩu để bù đắp gián đoạn, hoàn toàn không đề cập việc xây mới các nhà máy điện hạt nhân quy mô lớn."
          },
          {
            "id": "t200-q37",
            "num": 37,
            "statement": "According to the passage, what can be inferred about the cause of solar energy's falling costs?",
            "options": [
              {
                "letter": "A",
                "text": "The decline likely stems from a combination of factors, not one cause"
              },
              {
                "letter": "B",
                "text": "The decline is definitively caused only by government subsidies"
              },
              {
                "letter": "C",
                "text": "Government subsidies exist because manufacturing scale reduced costs first"
              },
              {
                "letter": "D",
                "text": "The decline results exclusively from genuine technological innovation alone"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t200-p4-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng dựa vào câu 1 Đoạn 5: các nhà kinh tế cho rằng đà giảm giá có thể bắt nguồn từ sự kết hợp đồng thời của quy mô sản xuất, đổi mới công nghệ và trợ cấp chính phủ thay vì một nguyên nhân đơn lẻ."
          },
          {
            "id": "t200-q38",
            "num": 38,
            "statement": "According to the passage, what is true about agrivoltaic systems?",
            "options": [
              {
                "letter": "A",
                "text": "They may ease land-use competition but remain far less common"
              },
              {
                "letter": "B",
                "text": "Agrivoltaic systems are now more common than conventional solar farms everywhere"
              },
              {
                "letter": "C",
                "text": "Solar farms have expanded into rural areas once used for farming"
              },
              {
                "letter": "D",
                "text": "Their economic viability has been thoroughly proven across every crop type"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t200-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án A đúng dựa vào câu 2 Đoạn 6: hệ thống nông – điện mặt trời có thể giảm cạnh tranh đất đai nhưng vẫn ít phổ biến hơn nhiều so với trang trại điện mặt trời đơn mục đích truyền thống."
          },
          {
            "id": "t200-q39",
            "num": 39,
            "statement": "The word \"consequential\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "controversial"
              },
              {
                "letter": "B",
                "text": "temporary"
              },
              {
                "letter": "C",
                "text": "predictable"
              },
              {
                "letter": "D",
                "text": "significant"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t200-p4-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì trong Đoạn 4, \"most consequential limitation\" chỉ hạn chế quan trọng, gây hệ quả lớn nhất, đồng nghĩa với \"significant\"."
          },
          {
            "id": "t200-q40",
            "num": 40,
            "statement": "What is the author's overall stance toward predictions about solar energy's future role in electricity generation?",
            "options": [
              {
                "letter": "A",
                "text": "Focused solely on criticizing battery storage technology's limitations"
              },
              {
                "letter": "B",
                "text": "Entirely certain that current subsidies alone explain solar's growth"
              },
              {
                "letter": "C",
                "text": "Mildly skeptical but ultimately confident solar will dominate soon"
              },
              {
                "letter": "D",
                "text": "Skeptical of both overly optimistic and overly pessimistic forecasts"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t200-p4-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án D đúng dựa vào câu cuối Đoạn 7: tác giả cho rằng cả phe dự báo điện mặt trời thống trị tuyệt đối lẫn phe bác bỏ nó vì tính gián đoạn đều đang phóng đại mức độ chắc chắn của bằng chứng hiện có."
          }
        ],
        "supportVocab": [
          {
            "word": "trajectory",
            "meaning": "quỹ đạo, chiều hướng phát triển"
          },
          {
            "word": "thermodynamic",
            "meaning": "thuộc nhiệt động lực học"
          },
          {
            "word": "offset",
            "meaning": "bù đắp, cân bằng lại"
          },
          {
            "word": "intermittent",
            "meaning": "gián đoạn, không liên tục"
          },
          {
            "word": "phase-out",
            "meaning": "sự loại bỏ dần theo lộ trình"
          },
          {
            "word": "decarbonization",
            "meaning": "quá trình khử các-bon"
          }
        ],
        "keywordTable": [
          {
            "q": "outstrip",
            "p": "exceed",
            "vi": "vượt xa / vượt quá",
            "ipa": "/ˌaʊtˈstrɪp/ – /ɪkˈsiːd/"
          },
          {
            "q": "consequential",
            "p": "significant",
            "vi": "hệ trọng / đáng kể",
            "ipa": "/ˌkɑːnsɪˈkwenʃl/ – /sɪɡˈnɪfɪkənt/"
          },
          {
            "q": "operate well below ... theoretical ceilings, leaving meaningful room for incremental improvement",
            "p": "operate below theoretical limits, leaving room for gradual gains",
            "vi": "còn dư địa cải thiện dưới ngưỡng lý thuyết",
            "ipa": "/ˌθiːəˈretɪkl ˈlɪmɪts/"
          },
          {
            "q": "varies considerably depending on ... manufacturing location and the carbon intensity",
            "p": "varies depending on manufacturing location and ... grid carbon intensity",
            "vi": "tùy thuộc nơi sản xuất và cường độ các-bon lưới điện",
            "ipa": "/ɪnˈtensəti/"
          },
          {
            "q": "simultaneous resolution of several distinct challenges",
            "p": "solving several interlinked challenges simultaneously",
            "vi": "giải quyết đồng thời nhiều thách thức liên kết",
            "ipa": "/ˌsaɪmlˈteɪniəs/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-03",
    "testNumber": "03",
    "title": "Đề VSTEP Reading 03",
    "sourceFile": "vstep-owl-de-reading-217.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t217-p1",
        "testId": "vstep-reading-03",
        "testNumber": "03",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Dengue Fever: A Growing Threat in Warm Countries",
        "titleVi": "Sốt xuất huyết: Mối đe dọa ngày càng gia tăng ở các nước nóng",
        "scanTerms": [
          "Southeast Asian",
          "Aedes"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t217-p1-p1s1",
                "en": "Every rainy season, hospitals in many Southeast Asian cities become crowded with patients who have high fevers, strong headaches and painful muscles.",
                "vi": "Mỗi mùa mưa, các bệnh viện ở nhiều thành phố Đông Nam Á lại trở nên quá tải với những bệnh nhân bị sốt cao, đau đầu dữ dội và đau nhức cơ bắp."
              },
              {
                "id": "t217-p1-p1s2",
                "en": "Many of them are suffering from dengue fever, a disease caused by a virus and spread by mosquitoes.",
                "vi": "Nhiều người trong số họ mắc bệnh sốt xuất huyết, một căn bệnh do vi-rút gây ra và lây truyền qua muỗi."
              },
              {
                "id": "t217-p1-p1s3",
                "en": "Although it has existed for centuries, dengue has become far more common over the last fifty years, and it now affects people in more than one hundred countries.",
                "vi": "Mặc dù đã tồn tại hàng thế kỷ, sốt xuất huyết trở nên phổ biến hơn rất nhiều trong năm mươi năm qua và hiện ảnh hưởng đến người dân ở hơn một trăm quốc gia."
              },
              {
                "id": "t217-p1-p1s4",
                "en": "Today, health experts estimate that around half of the world's population lives in areas where the disease can be caught.",
                "vi": "Ngày nay, các chuyên gia y tế ước tính khoảng một nửa dân số thế giới đang sống tại những khu vực có nguy cơ mắc căn bệnh này."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t217-p1-p2s1",
                "en": "Dengue is carried mainly by the Aedes mosquito, which is easy to recognise because of the white marks on its legs and body.",
                "vi": "Sốt xuất huyết chủ yếu do muỗi Aedes truyền bệnh, loài muỗi dễ nhận biết nhờ các đốm trắng trên chân và thân."
              },
              {
                "id": "t217-p1-p2s2",
                "en": "Unlike many other mosquitoes, it usually bites during the day, especially in the early morning and late afternoon.",
                "vi": "Khác với nhiều loài muỗi khác, loài này thường đốt vào ban ngày, đặc biệt là vào sáng sớm và cuối buổi chiều."
              },
              {
                "id": "t217-p1-p2s3",
                "en": "When a mosquito bites an infected person, it takes in the virus and can then pass it to the next person it bites.",
                "vi": "Khi một con muỗi đốt người bị nhiễm bệnh, nó hút theo vi-rút và sau đó có thể truyền sang người tiếp theo mà nó đốt."
              },
              {
                "id": "t217-p1-p2s4",
                "en": "The disease cannot spread directly from one person to another, so reducing the number of mosquitoes is the key to stopping it.",
                "vi": "Căn bệnh này không thể lây trực tiếp từ người sang người, vì vậy việc giảm số lượng muỗi là chìa khóa để ngăn chặn dịch bệnh."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t217-p1-p3s1",
                "en": "For most people, the illness begins four to ten days after the bite.",
                "vi": "Đối với hầu hết mọi người, bệnh khởi phát từ bốn đến mười ngày sau khi bị muỗi đốt."
              },
              {
                "id": "t217-p1-p3s2",
                "en": "The most common signs are a sudden fever, pain behind the eyes and a skin rash.",
                "vi": "Các dấu hiệu phổ biến nhất là sốt đột ngột, đau sau hốc mắt và phát ban trên da."
              },
              {
                "id": "t217-p1-p3s3",
                "en": "Many patients feel better after about a week.",
                "vi": "Nhiều bệnh nhân cảm thấy khỏe hơn sau khoảng một tuần."
              },
              {
                "id": "t217-p1-p3s4",
                "en": "However, a small number develop severe dengue, which can cause bleeding and a dangerous drop in blood pressure.",
                "vi": "Tuy nhiên, một số ít người tiến triển thành sốt xuất huyết nặng, tình trạng có thể gây chảy máu và tụt huyết áp nguy hiểm."
              },
              {
                "id": "t217-p1-p3s5",
                "en": "This form is more likely in people who have been infected before, because a second infection with a different type of the virus may trigger a stronger reaction in the body.",
                "vi": "Thể bệnh này dễ xảy ra hơn ở những người từng bị nhiễm trước đó, vì lần nhiễm thứ hai với một chủng vi-rút khác có thể kích hoạt phản ứng mạnh hơn trong cơ thể."
              },
              {
                "id": "t217-p1-p3s6",
                "en": "There is no specific medicine that kills the virus, so doctors focus on giving patients enough fluids and watching them closely.",
                "vi": "Hiện chưa có loại thuốc đặc hiệu nào tiêu diệt được vi-rút, nên các bác sĩ tập trung bù đủ dịch cho bệnh nhân và theo dõi sát sao."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t217-p1-p4s1",
                "en": "Several factors explain why dengue is spreading so quickly.",
                "vi": "Một số yếu tố lý giải vì sao sốt xuất huyết lây lan nhanh đến vậy."
              },
              {
                "id": "t217-p1-p4s2",
                "en": "Cities are growing fast, and many new neighbourhoods lack proper systems for collecting rainwater and rubbish.",
                "vi": "Các đô thị đang mở rộng nhanh chóng, và nhiều khu dân cư mới thiếu hệ thống thu gom nước mưa và rác thải đạt chuẩn."
              },
              {
                "id": "t217-p1-p4s3",
                "en": "Old tyres, flower pots and plastic containers then fill with water where mosquitoes can lay their eggs.",
                "vi": "Lốp xe cũ, chậu hoa và đồ nhựa sau đó tích đầy nước, tạo nơi cho muỗi đẻ trứng."
              },
              {
                "id": "t217-p1-p4s4",
                "en": "Climate change also plays a part: as average temperatures rise, the mosquitoes are able to live in places they could not reach in the past.",
                "vi": "Biến đổi khí hậu cũng góp phần: khi nhiệt độ trung bình tăng lên, muỗi có thể sinh sống ở những nơi trước đây chúng không thể vươn tới."
              },
              {
                "id": "t217-p1-p4s5",
                "en": "Many hill towns and northern regions were once too cool for them, but cases are now reported there every year.",
                "vi": "Nhiều thị trấn vùng đồi núi và khu vực phía bắc từng quá lạnh đối với chúng, nhưng nay các ca bệnh được ghi nhận tại đó hằng năm."
              },
              {
                "id": "t217-p1-p4s6",
                "en": "In addition, people travel more than ever, which helps the virus move between countries.",
                "vi": "Ngoài ra, con người đi lại nhiều hơn bao giờ hết, điều này giúp vi-rút di chuyển giữa các quốc gia."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t217-p1-p5s1",
                "en": "Fortunately, communities can take simple steps to curb the disease.",
                "vi": "May mắn thay, cộng đồng có thể thực hiện những bước đơn giản để kiềm chế căn bệnh."
              },
              {
                "id": "t217-p1-p5s2",
                "en": "Health workers encourage families to empty or cover water containers at least once a week and to sleep under nets or use insect sprays.",
                "vi": "Nhân viên y tế khuyến khích các gia đình đổ bỏ hoặc đậy kín vật chứa nước ít nhất mỗi tuần một lần và ngủ màn hoặc dùng bình xịt côn trùng."
              },
              {
                "id": "t217-p1-p5s3",
                "en": "Some countries have also started using vaccines, although these are not yet recommended for everyone.",
                "vi": "Một số quốc gia cũng đã bắt đầu sử dụng vắc-xin, dù những loại này hiện chưa được khuyến nghị cho tất cả mọi người."
              },
              {
                "id": "t217-p1-p5s4",
                "en": "Scientists are testing newer ideas as well, such as releasing mosquitoes that carry bacteria which stop the virus from growing inside the insects.",
                "vi": "Các nhà khoa học cũng đang thử nghiệm những ý tưởng mới hơn, chẳng hạn như thả muỗi mang vi khuẩn giúp ngăn vi-rút phát triển bên trong cơ thể côn trùng."
              },
              {
                "id": "t217-p1-p5s5",
                "en": "Experts agree that no single method is enough, but combining these efforts may greatly lower the number of cases in the future.",
                "vi": "Các chuyên gia đồng tình rằng không có phương pháp đơn lẻ nào là đủ, nhưng việc kết hợp những nỗ lực này có thể làm giảm đáng kể số ca bệnh trong tương lai."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t217-q1",
            "num": 1,
            "statement": "According to the passage, when does the Aedes mosquito usually bite?",
            "options": [
              {
                "letter": "A",
                "text": "During daylight hours, particularly early and late in the day"
              },
              {
                "letter": "B",
                "text": "Mainly at night, when most people are asleep"
              },
              {
                "letter": "C",
                "text": "Only in the late afternoon, after the heat has passed"
              },
              {
                "letter": "D",
                "text": "In the early morning, but only during the rainy season"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Đoạn 2 nêu rõ muỗi Aedes thường đốt vào ban ngày, đặc biệt là vào sáng sớm và cuối buổi chiều (\"during the day, especially in the early morning and late afternoon\"), khớp với đáp án A."
          },
          {
            "id": "t217-q2",
            "num": 2,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "The causes, effects, spread and prevention of dengue fever"
              },
              {
                "letter": "B",
                "text": "How climate change has become the main cause of dengue"
              },
              {
                "letter": "C",
                "text": "Why mosquito control has failed to stop dengue in cities"
              },
              {
                "letter": "D",
                "text": "The symptoms of dengue and how doctors treat severe cases"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t217-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Toàn bài lần lượt trình bày về nguyên nhân, triệu chứng và tác động của sốt xuất huyết (Đoạn 1–3), nguyên nhân lây lan nhanh (Đoạn 4) và các biện pháp phòng ngừa (Đoạn 5), nên đáp án A tóm tắt chính xác nhất."
          },
          {
            "id": "t217-q3",
            "num": 3,
            "statement": "The word \"trigger\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "pass on"
              },
              {
                "letter": "B",
                "text": "find out"
              },
              {
                "letter": "C",
                "text": "speed up"
              },
              {
                "letter": "D",
                "text": "set off"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p1-p3s5",
            "location": "Đoạn 3",
            "explain": "Trong câu ở Đoạn 3 (\"trigger a stronger reaction in the body\"), \"trigger\" mang nghĩa kích hoạt hoặc gây ra một phản ứng mạnh hơn, gần nghĩa nhất với \"set off\"."
          },
          {
            "id": "t217-q4",
            "num": 4,
            "statement": "According to the passage, who is more likely to develop severe dengue?",
            "options": [
              {
                "letter": "A",
                "text": "People whose fever lasts longer than one week"
              },
              {
                "letter": "B",
                "text": "People who did not drink enough fluids during their illness"
              },
              {
                "letter": "C",
                "text": "People who have caught dengue at some point before"
              },
              {
                "letter": "D",
                "text": "People bitten by another mosquito within ten days"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p1-p3s4",
            "location": "Đoạn 3",
            "explain": "Đoạn 3 chỉ ra thể sốt xuất huyết nặng dễ xảy ra hơn ở những người từng mắc bệnh trước đây (\"more likely in people who have been infected before\"), tương ứng với đáp án C."
          },
          {
            "id": "t217-q5",
            "num": 5,
            "statement": "Which of the following is NOT stated in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Around half of the world's people live in risk areas"
              },
              {
                "letter": "B",
                "text": "Most people with dengue must be treated in hospital"
              },
              {
                "letter": "C",
                "text": "The virus cannot pass directly from one person to another"
              },
              {
                "letter": "D",
                "text": "Doctors have no specific medicine that kills the virus itself"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đoạn 1 và Đoạn 3 chỉ đề cập bệnh viện đông đúc vào mùa mưa và nhiều bệnh nhân tự khỏe sau khoảng một tuần, hoàn toàn không nêu rằng đa số người mắc sốt xuất huyết phải điều trị tại bệnh viện."
          },
          {
            "id": "t217-q6",
            "num": 6,
            "statement": "The word \"them\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "northern regions"
              },
              {
                "letter": "B",
                "text": "the mosquitoes"
              },
              {
                "letter": "C",
                "text": "hill towns"
              },
              {
                "letter": "D",
                "text": "average temperatures"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t217-p1-p4s5",
            "location": "Đoạn 4",
            "explain": "Trong Đoạn 4, mệnh đề trước nhắc đến loài muỗi (\"the mosquitoes are able to live...\") và câu tiếp theo viết các vùng núi từng quá lạnh đối với chúng (\"too cool for them\"), nên \"them\" quy chiếu về \"the mosquitoes\"."
          },
          {
            "id": "t217-q7",
            "num": 7,
            "statement": "What can be inferred about a person who has recovered from dengue?",
            "options": [
              {
                "letter": "A",
                "text": "Their strong body reaction is what leads to a second infection"
              },
              {
                "letter": "B",
                "text": "They usually start to feel better after about one week"
              },
              {
                "letter": "C",
                "text": "They could become more seriously ill if infected again later"
              },
              {
                "letter": "D",
                "text": "They will certainly develop severe dengue if they are bitten again"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đoạn 3 cho biết lần nhiễm thứ hai với chủng vi-rút khác có thể kích hoạt phản ứng mạnh hơn và dẫn tới sốt xuất huyết nặng, từ đó suy ra người từng khỏi bệnh có thể bị nặng hơn nếu tái nhiễm sau này."
          },
          {
            "id": "t217-q8",
            "num": 8,
            "statement": "According to the passage, why are old tyres and flower pots a problem?",
            "options": [
              {
                "letter": "A",
                "text": "They are thrown away by travellers moving between countries"
              },
              {
                "letter": "B",
                "text": "They hold standing water in which mosquitoes are able to breed"
              },
              {
                "letter": "C",
                "text": "They attract mosquitoes because they stay warm in hot weather"
              },
              {
                "letter": "D",
                "text": "They block the systems that collect rainwater in cities"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p1-p4s3",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 giải thích lốp xe cũ, chậu hoa và đồ nhựa tích tụ nước mưa, tạo điều kiện cho muỗi đẻ trứng (\"fill with water where mosquitoes can lay their eggs\"), khớp với đáp án B."
          },
          {
            "id": "t217-q9",
            "num": 9,
            "statement": "The word \"curb\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "control"
              },
              {
                "letter": "B",
                "text": "monitor"
              },
              {
                "letter": "C",
                "text": "cure"
              },
              {
                "letter": "D",
                "text": "eliminate"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p1-p5s1",
            "location": "Đoạn 5",
            "explain": "Trong ngữ cảnh Đoạn 5 (\"simple steps to curb the disease\"), \"curb\" có nghĩa là kiềm chế hoặc hạn chế sự lây lan của dịch bệnh, đồng nghĩa với \"control\"."
          },
          {
            "id": "t217-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To criticise cities for failing to manage rubbish and rainwater"
              },
              {
                "letter": "B",
                "text": "To explain a common disease and how it can be reduced"
              },
              {
                "letter": "C",
                "text": "To describe the latest scientific experiments using infected mosquitoes"
              },
              {
                "letter": "D",
                "text": "To warn readers that dengue can no longer be controlled"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p1-p1s2",
            "location": "Đoạn 1",
            "explain": "Xuyên suốt bài từ Đoạn 1 đến Đoạn 5, tác giả nhằm giải thích về một căn bệnh phổ biến (sốt xuất huyết) và các cách để giảm thiểu số ca bệnh, tương ứng với đáp án B."
          }
        ],
        "supportVocab": [
          {
            "word": "estimate",
            "meaning": "ước tính"
          },
          {
            "word": "recognise",
            "meaning": "nhận biết, nhận ra"
          },
          {
            "word": "infected",
            "meaning": "bị nhiễm bệnh"
          },
          {
            "word": "severe",
            "meaning": "nghiêm trọng, nặng"
          },
          {
            "word": "reaction",
            "meaning": "phản ứng"
          },
          {
            "word": "vaccine",
            "meaning": "vắc-xin"
          }
        ],
        "keywordTable": [
          {
            "q": "trigger",
            "p": "set off",
            "vi": "kích hoạt, gây ra",
            "ipa": "/ˈtrɪɡər/"
          },
          {
            "q": "curb",
            "p": "control",
            "vi": "kiềm chế, kiểm soát",
            "ipa": "/kɜːrb/"
          },
          {
            "q": "during daylight hours",
            "p": "during the day",
            "vi": "vào ban ngày",
            "ipa": "/ˈdjʊərɪŋ ðə deɪ/"
          },
          {
            "q": "caught dengue at some point before",
            "p": "been infected before",
            "vi": "từng bị nhiễm trước đó",
            "ipa": "/ɪnˈfɛktɪd/"
          },
          {
            "q": "breed",
            "p": "lay their eggs",
            "vi": "sinh sản, đẻ trứng",
            "ipa": "/briːd/"
          }
        ]
      },
      {
        "id": "t217-p2",
        "testId": "vstep-reading-03",
        "testNumber": "03",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "From Running Machine to Modern Bicycle",
        "titleVi": "Từ cỗ máy chạy bộ đến chiếc xe đạp hiện đại",
        "scanTerms": [
          "John Kemp Starley's",
          "John Boyd Dunlop's",
          "Year Without",
          "Indonesia",
          "American",
          "Anthony",
          "Starley",
          "Europe",
          "French",
          "German",
          "Summer",
          "Drais",
          "Rover",
          "Susan",
          "1815",
          "1885",
          "1888",
          "1896",
          "Karl",
          "1.5"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t217-p2-p1s1",
                "en": "Few inventions appear as simple as the bicycle, yet its development took most of a century and involved dozens of inventors, many of whom never profited from their work.",
                "vi": "Ít phát minh nào trông đơn giản như chiếc xe đạp, thế nhưng quá trình phát triển của nó đã mất gần một thế kỷ và có sự góp mặt của hàng chục nhà phát minh, nhiều người trong số đó chưa từng thu lợi từ công trình của mình."
              },
              {
                "id": "t217-p2-p1s2",
                "en": "While popular accounts often credit a single genius, historians now tend to see the modern bicycle as the product of gradual, sometimes accidental, refinement.",
                "vi": "Trong khi các câu chuyện phổ thông thường quy công cho một thiên tài duy nhất, các nhà sử học ngày nay có xu hướng xem chiếc xe đạp hiện đại là thành quả của quá trình tinh chỉnh dần dần, đôi khi mang tính tình cờ."
              },
              {
                "id": "t217-p2-p1s3",
                "en": "The story arguably begins not with a desire for speed but with a crisis in food supply.",
                "vi": "Có thể lập luận rằng câu chuyện bắt đầu không phải từ khát khao tốc độ mà từ một cuộc khủng hoảng nguồn cung lương thực."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t217-p2-p2s1",
                "en": "In 1815, a volcanic eruption in Indonesia threw so much ash into the atmosphere that Europe suffered what became known as the \"Year Without a Summer.\"",
                "vi": "Năm 1815, một vụ phun trào núi lửa ở Indonesia đã phóng lượng tro bụi khổng lồ vào khí quyển khiến châu Âu phải hứng chịu thời kỳ được gọi là \"Năm Không có Mùa hè\"."
              },
              {
                "id": "t217-p2-p2s2",
                "en": "Crops failed, and horses, which depended on oats, became expensive to feed.",
                "vi": "Mùa màng thất bát, và ngựa — loài vốn phụ thuộc vào yến mạch — trở nên đắt đỏ để nuôi dưỡng."
              },
              {
                "id": "t217-p2-p2s3",
                "en": "Two years later, the German inventor Karl von Drais built his \"running machine,\" a wooden device with two wheels and a steering bar but no pedals; riders simply pushed themselves along with their feet.",
                "vi": "Hai năm sau, nhà phát minh người Đức Karl von Drais chế tạo \"cỗ máy chạy bộ\", một thiết bị bằng gỗ có hai bánh và thanh lái nhưng không có bàn đạp; người điều khiển chỉ việc dùng chân đẩy mình tiến lên."
              },
              {
                "id": "t217-p2-p2s4",
                "en": "Although some scholars question whether the food shortage directly inspired Drais, the timing is difficult to dismiss.",
                "vi": "Dù một số học giả đặt câu hỏi liệu tình trạng thiếu lương thực có trực tiếp truyền cảm hứng cho Drais hay không, thời điểm xuất hiện của nó rất khó bị bác bỏ."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t217-p2-p3s1",
                "en": "Drais's machine briefly became a trend among wealthy young men, but several cities soon banned it from pavements because riders kept colliding with pedestrians.",
                "vi": "Cỗ máy của Drais nhanh chóng trở thành trào lưu trong giới thanh niên giàu có, nhưng nhiều thành phố sớm cấm nó lưu thông trên vỉa hè vì người lái liên tục va chạm với người đi bộ."
              },
              {
                "id": "t217-p2-p3s2",
                "en": "Progress then stalled for roughly four decades.",
                "vi": "Sau đó, tiến trình phát triển bị chững lại trong khoảng bốn thập kỷ."
              },
              {
                "id": "t217-p2-p3s3",
                "en": "Only in the 1860s did French mechanics attach pedals directly to the front wheel, creating the \"velocipede,\" whose iron frame and wooden wheels made riding on cobblestones so uncomfortable that it was nicknamed the \"boneshaker.\"",
                "vi": "Mãi đến thập niên 1860, các thợ cơ khí Pháp mới gắn bàn đạp trực tiếp vào bánh trước, tạo ra chiếc \"velocipede\" với khung sắt và bánh gỗ khiến việc đi trên đường lát đá cuội khó chịu đến mức nó bị đặt biệt danh là \"máy lắc xương\"."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t217-p2-p4s1",
                "en": "The next stage revealed both the ingenuity and the limits of the era's engineering.",
                "vi": "Giai đoạn tiếp theo cho thấy cả sự khéo léo lẫn những giới hạn của kỹ thuật thời bấy giờ."
              },
              {
                "id": "t217-p2-p4s2",
                "en": "Because the pedals were fixed to the front wheel, the only way to travel further with each turn was to enlarge that wheel, which on the \"penny-farthing\" could exceed 1.5 metres in diameter.",
                "vi": "Vì bàn đạp được gắn cố định vào bánh trước, cách duy nhất để đi xa hơn sau mỗi vòng đạp là phóng to bánh xe đó, vốn trên mẫu \"penny-farthing\" có thể vượt quá đường kính 1,5 mét."
              },
              {
                "id": "t217-p2-p4s3",
                "en": "Fast and admired, the machine was also notoriously dangerous, since hitting a small stone could throw the rider over the handlebars.",
                "vi": "Nhanh và được ngưỡng mộ, nhưng cỗ máy này cũng nổi tiếng nguy hiểm vì chỉ cần vấp phải một hòn đá nhỏ cũng có thể hất người lái văng qua tay lái."
              },
              {
                "id": "t217-p2-p4s4",
                "en": "This meant that cycling remained largely the preserve of athletic young men.",
                "vi": "Điều này đồng nghĩa với việc đạp xe phần lớn vẫn là đặc quyền riêng của những chàng trai trẻ khỏe mạnh."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t217-p2-p5s1",
                "en": "The decisive breakthrough came in 1885 with John Kemp Starley's \"Rover.\"",
                "vi": "Bước ngoặt mang tính quyết định đến vào năm 1885 với mẫu xe \"Rover\" của John Kemp Starley."
              },
              {
                "id": "t217-p2-p5s2",
                "en": "By using a chain to connect the pedals to the rear wheel, Starley allowed both wheels to be of similar, modest size without sacrificing speed.",
                "vi": "Bằng cách sử dụng dây xích nối bàn đạp với bánh sau, Starley cho phép cả hai bánh có kích thước tương đồng và vừa phải mà không phải đánh đổi tốc độ."
              },
              {
                "id": "t217-p2-p5s3",
                "en": "Riders could now place their feet on the ground when stopping, which made the machine far less intimidating.",
                "vi": "Người lái giờ đây có thể đặt chân xuống đất khi dừng lại, giúp chiếc xe bớt đáng sợ hơn nhiều."
              },
              {
                "id": "t217-p2-p5s4",
                "en": "When John Boyd Dunlop's air-filled tyre arrived in 1888, the ride became considerably smoother, and the bicycle we know today had, in essence, taken shape.",
                "vi": "Khi lốp bơm hơi của John Boyd Dunlop ra đời năm 1888, hành trình trở nên êm ái hơn đáng kể, và chiếc xe đạp như chúng ta biết ngày nay về cơ bản đã thành hình."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t217-p2-p6s1",
                "en": "The social consequences were arguably as significant as the technical ones.",
                "vi": "Những hệ quả xã hội có thể coi là quan trọng không kém các bước tiến kỹ thuật."
              },
              {
                "id": "t217-p2-p6s2",
                "en": "Affordable \"safety bicycles\" gave ordinary workers a way of reaching jobs beyond walking distance, and some historians suggest they may even have widened the choice of marriage partners in rural areas.",
                "vi": "Những chiếc \"xe đạp an toàn\" giá phải chăng đã giúp người lao động bình thường tiếp cận công việc ở xa tầm đi bộ, và một số nhà sử học cho rằng chúng thậm chí có thể đã mở rộng lựa chọn bạn đời ở các vùng nông thôn."
              },
              {
                "id": "t217-p2-p6s3",
                "en": "For women, the bicycle offered unprecedented independence.",
                "vi": "Đối với phụ nữ, xe đạp mang lại sự độc lập chưa từng có."
              },
              {
                "id": "t217-p2-p6s4",
                "en": "In 1896, the American campaigner Susan B. Anthony claimed that cycling had done more to free women than anything else, an exaggeration perhaps, but one that shows how strongly people of the time felt.",
                "vi": "Năm 1896, nhà vận động người Mỹ Susan B. Anthony tuyên bố rằng đạp xe đã góp phần giải phóng phụ nữ nhiều hơn bất kỳ điều gì khác — một nhận định có phần phóng đại, nhưng cho thấy người thời đó cảm nhận mạnh mẽ ra sao."
              },
              {
                "id": "t217-p2-p6s5",
                "en": "Long skirts also gradually gave way to more practical clothing.",
                "vi": "Váy dài cũng dần nhường chỗ cho trang phục thực dụng hơn."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t217-p2-p7s1",
                "en": "Today, as cities look for ways to reduce traffic and pollution, the bicycle is enjoying a revival.",
                "vi": "Ngày nay, khi các thành phố tìm cách giảm ùn tắc giao thông và ô nhiễm, xe đạp đang tận hưởng một sự hồi sinh."
              },
              {
                "id": "t217-p2-p7s2",
                "en": "Its basic design has changed remarkably little since the 1890s, suggesting that a generation of inventors, rather than any single pioneer, deserves credit for one of history's most enduring machines.",
                "vi": "Thiết kế cơ bản của nó hầu như thay đổi rất ít kể từ thập niên 1890, cho thấy cả một thế hệ các nhà phát minh, chứ không phải bất kỳ người tiên phong đơn lẻ nào, mới xứng đáng được ghi công cho một trong những cỗ máy bền bỉ nhất lịch sử."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t217-q11",
            "num": 11,
            "statement": "According to the passage, why did horses become costly to keep after 1815?",
            "options": [
              {
                "letter": "A",
                "text": "Wealthy young men bought most of them for fashion"
              },
              {
                "letter": "B",
                "text": "Volcanic ash in the air made many horses fall ill"
              },
              {
                "letter": "C",
                "text": "Poor harvests pushed up the cost of grain"
              },
              {
                "letter": "D",
                "text": "Drais's new running machine had replaced them as transport"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p2-p2s2",
            "location": "Đoạn 2",
            "explain": "Đoạn 2 cho biết sau vụ phun trào núi lửa năm 1815, mùa màng thất bát (\"Crops failed\") khiến việc nuôi ngựa vốn phụ thuộc vào yến mạch trở nên tốn kém, tức giá ngũ cốc tăng do mất mùa."
          },
          {
            "id": "t217-q12",
            "num": 12,
            "statement": "The word \"preserve\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "exclusive domain"
              },
              {
                "letter": "B",
                "text": "main choice"
              },
              {
                "letter": "C",
                "text": "protected custom"
              },
              {
                "letter": "D",
                "text": "competitive sport"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p2-p4s4",
            "location": "Đoạn 4",
            "explain": "Trong cụm \"largely the preserve of athletic young men\" ở Đoạn 4, \"preserve\" dùng để chỉ hoạt động hay lĩnh vực dành riêng cho một nhóm đối tượng nhất định, đồng nghĩa với \"exclusive domain\"."
          },
          {
            "id": "t217-q13",
            "num": 13,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Food shortages in 1815 were the main reason bicycles were invented"
              },
              {
                "letter": "B",
                "text": "The penny-farthing's dangers slowed cycling's progress for several decades"
              },
              {
                "letter": "C",
                "text": "The bicycle evolved gradually and went on to change society"
              },
              {
                "letter": "D",
                "text": "Social change for women mattered more than the bicycle's technical progress"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p2-p1s1",
            "location": "Đoạn 1",
            "explain": "Từ Đoạn 1 đến Đoạn 7, bài viết kể lại quá trình phát triển tiệm tiến của xe đạp qua nhiều đời nhà phát minh và những thay đổi xã hội mà nó đem lại cho người lao động và phụ nữ, khớp với đáp án C."
          },
          {
            "id": "t217-q14",
            "num": 14,
            "statement": "According to the passage, how did Starley's design keep the bicycle fast?",
            "options": [
              {
                "letter": "A",
                "text": "Air-filled tyres reduced the effort needed on rough roads"
              },
              {
                "letter": "B",
                "text": "A chain linked the pedals to the back wheel instead"
              },
              {
                "letter": "C",
                "text": "Its front wheel was made much larger than the rear one"
              },
              {
                "letter": "D",
                "text": "Riders could now place their feet on the ground"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p2-p5s2",
            "location": "Đoạn 5",
            "explain": "Đoạn 5 giải thích Starley dùng dây xích để nối bàn đạp với bánh sau (\"using a chain to connect the pedals to the rear wheel\"), giúp hai bánh có kích thước vừa phải tương đồng mà vẫn giữ được tốc độ."
          },
          {
            "id": "t217-q15",
            "num": 15,
            "statement": "The word \"This\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "its great speed"
              },
              {
                "letter": "B",
                "text": "a small stone"
              },
              {
                "letter": "C",
                "text": "the front wheel"
              },
              {
                "letter": "D",
                "text": "the machine's danger"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t217-p2-p4s4",
            "location": "Đoạn 4",
            "explain": "Trong Đoạn 4, câu ngay trước mô tả chiếc penny-farthing nổi tiếng nguy hiểm vì dễ hất người lái qua ghi-đông, nên từ \"This\" ở đầu câu kế tiếp quy chiếu về sự nguy hiểm của cỗ máy này."
          },
          {
            "id": "t217-q16",
            "num": 16,
            "statement": "According to the passage, which of the following is NOT mentioned?",
            "options": [
              {
                "letter": "A",
                "text": "Starley earned a large fortune from the Rover's success"
              },
              {
                "letter": "B",
                "text": "Air-filled tyres made the ride noticeably more comfortable"
              },
              {
                "letter": "C",
                "text": "Riders of Drais's machine often crashed into people on foot"
              },
              {
                "letter": "D",
                "text": "Some workers could reach jobs beyond walking distance"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t217-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Bài đọc có nêu nhiều nhà phát minh không kiếm được lợi nhuận từ công trình của họ (Đoạn 1) và nói về mẫu Rover của Starley (Đoạn 5), nhưng hoàn toàn không đề cập Starley thu về khối tài sản lớn từ thành công của Rover."
          },
          {
            "id": "t217-q17",
            "num": 17,
            "statement": "What can be inferred about the writer's view of the link between the 1815 eruption and Drais's invention?",
            "options": [
              {
                "letter": "A",
                "text": "The food crisis was clearly the direct cause of the invention"
              },
              {
                "letter": "B",
                "text": "The connection is likely but has not been fully proven"
              },
              {
                "letter": "C",
                "text": "Horses became costly to feed because crops failed across Europe"
              },
              {
                "letter": "D",
                "text": "Drais's invention helped European farmers recover from the food shortage"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p2-p2s1",
            "location": "Đoạn 2",
            "explain": "Cuối Đoạn 2 nhận xét rằng dù một số học giả nghi ngờ mối liên hệ trực tiếp giữa nạn đói với phát minh của Drais, thời điểm xuất hiện lại rất khó bác bỏ (\"the timing is difficult to dismiss\"), hàm ý mối liên hệ này có khả năng nhưng chưa được chứng minh hoàn toàn."
          },
          {
            "id": "t217-q18",
            "num": 18,
            "statement": "According to the passage, what do some historians suggest about safety bicycles?",
            "options": [
              {
                "letter": "A",
                "text": "They definitely widened marriage choices in every rural area"
              },
              {
                "letter": "B",
                "text": "They possibly helped rural people find partners further away"
              },
              {
                "letter": "C",
                "text": "They did more than anything else to free women"
              },
              {
                "letter": "D",
                "text": "They let workers commute without paying for public transport"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đoạn 6 cho biết một số nhà sử học cho rằng xe đạp an toàn giá rẻ thậm chí có thể đã mở rộng lựa chọn bạn đời ở khu vực nông thôn (\"widened the choice of marriage partners in rural areas\"), tương ứng với đáp án B."
          },
          {
            "id": "t217-q19",
            "num": 19,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To trace the bicycle's gradual development and its wider effects"
              },
              {
                "letter": "B",
                "text": "To celebrate the bicycle as history's most important invention"
              },
              {
                "letter": "C",
                "text": "To explain how the safety bicycle changed women's lives"
              },
              {
                "letter": "D",
                "text": "To criticise early inventors for dangerous, impractical designs"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p2-p1s1",
            "location": "Đoạn 1",
            "explain": "Xuyên suốt bài viết từ Đoạn 1 đến Đoạn 7, mục đích chính của tác giả là lần theo sự tiến hóa dần dần của chiếc xe đạp và những tác động xã hội rộng lớn hơn của nó, khớp với đáp án A."
          },
          {
            "id": "t217-q20",
            "num": 20,
            "statement": "The word \"enduring\" in paragraph 7 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "fashionable"
              },
              {
                "letter": "B",
                "text": "long-lasting"
              },
              {
                "letter": "C",
                "text": "unchanging"
              },
              {
                "letter": "D",
                "text": "tolerant"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p2-p7s2",
            "location": "Đoạn 7",
            "explain": "Trong cụm \"one of history's most enduring machines\" ở Đoạn 7 (với thiết kế hầu như giữ nguyên từ thập niên 1890), \"enduring\" có nghĩa là tồn tại bền bỉ theo thời gian, gần nghĩa nhất với \"long-lasting\"."
          }
        ],
        "supportVocab": [
          {
            "word": "refinement",
            "meaning": "sự cải tiến, tinh chỉnh"
          },
          {
            "word": "pedestrian",
            "meaning": "người đi bộ"
          },
          {
            "word": "ingenuity",
            "meaning": "sự khéo léo, óc sáng tạo"
          },
          {
            "word": "decisive",
            "meaning": "mang tính quyết định"
          },
          {
            "word": "unprecedented",
            "meaning": "chưa từng có tiền lệ"
          },
          {
            "word": "revival",
            "meaning": "sự hồi sinh, phổ biến trở lại"
          }
        ],
        "keywordTable": [
          {
            "q": "preserve",
            "p": "exclusive domain",
            "vi": "lĩnh vực, đặc quyền riêng",
            "ipa": "/prɪˈzɜːrv/"
          },
          {
            "q": "enduring",
            "p": "long-lasting",
            "vi": "bền bỉ, lâu dài",
            "ipa": "/ɪnˈdjʊərɪŋ/"
          },
          {
            "q": "poor harvests",
            "p": "crops failed",
            "vi": "mất mùa, thu hoạch kém",
            "ipa": "/krɒps feɪld/"
          },
          {
            "q": "linked the pedals to the back wheel",
            "p": "connect the pedals to the rear wheel",
            "vi": "nối bàn đạp với bánh sau",
            "ipa": "/rɪər wiːl/"
          },
          {
            "q": "boneshaker",
            "p": "uncomfortable",
            "vi": "xóc nảy, khó chịu khi đi",
            "ipa": "/ʌnˈkʌmftəbl/"
          }
        ]
      },
      {
        "id": "t217-p3",
        "testId": "vstep-reading-03",
        "testNumber": "03",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "Fatal Attraction: Artificial Light and Migrating Birds",
        "titleVi": "Sức hút chết người: Ánh sáng nhân tạo và các loài chim di cư",
        "scanTerms": [
          "North American",
          "North America",
          "United States",
          "Lights Out",
          "New York",
          "Chicago",
          "365"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t217-p3-p1s1",
                "en": "Each spring and autumn, billions of birds migrate across North America, most of them travelling at night.",
                "vi": "Mỗi mùa xuân và mùa thu, hàng tỷ con chim di cư ngang qua Bắc Mỹ, phần lớn trong số đó bay vào ban đêm."
              },
              {
                "id": "t217-p3-p1s2",
                "en": "This nocturnal strategy has long offered clear advantages: cooler air, fewer predators and, many researchers believe, the chance to navigate by the stars.",
                "vi": "Chiến lược bay đêm này từ lâu đã mang lại những lợi thế rõ rệt: không khí mát hơn, ít kẻ săn mồi hơn và, theo tin tưởng của nhiều nhà nghiên cứu, cơ hội định hướng theo các vì sao."
              },
              {
                "id": "t217-p3-p1s3",
                "en": "Yet the same habit that once protected these travellers now exposes them to a hazard their evolutionary history never prepared them for.",
                "vi": "Thế nhưng chính thói quen từng bảo vệ những lữ khách này nay lại đẩy chúng vào một mối nguy mà lịch sử tiến hóa chưa từng chuẩn bị cho chúng."
              },
              {
                "id": "t217-p3-p1s4",
                "en": "Estimates vary considerably, but studies suggest that somewhere between 365 million and one billion birds die in collisions with buildings in the United States alone each year.",
                "vi": "Các ước tính dao động đáng kể, nhưng nhiều nghiên cứu cho thấy riêng tại Hoa Kỳ mỗi năm có khoảng 365 triệu đến một tỷ con chim chết do va chạm vào các tòa nhà."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t217-p3-p2s1",
                "en": "Glass is the immediate culprit, though not, strictly speaking, the underlying one.",
                "vi": "Kính là thủ phạm trực tiếp, dù nói chính xác thì không phải nguyên nhân sâu xa."
              },
              {
                "id": "t217-p3-p2s2",
                "en": "Because birds do not perceive transparent or reflective surfaces as barriers, they fly into windows that mirror the sky or reveal vegetation inside.",
                "vi": "Vì chim không nhận diện được các bề mặt trong suốt hoặc phản chiếu như rào cản, chúng lao thẳng vào những ô cửa sổ phản chiếu bầu trời hoặc để lộ cây xanh bên trong."
              },
              {
                "id": "t217-p3-p2s3",
                "en": "During the day, such collisions occur largely at low-rise structures surrounded by trees.",
                "vi": "Vào ban ngày, những vụ va chạm như vậy chủ yếu xảy ra ở các công trình thấp tầng có cây cối bao quanh."
              },
              {
                "id": "t217-p3-p2s4",
                "en": "At night, however, the problem takes a more troubling form, since light rather than glass alone draws birds into danger.",
                "vi": "Tuy nhiên, vào ban đêm, vấn đề mang hình thái đáng lo ngại hơn vì chính ánh sáng chứ không chỉ riêng kính đã dẫn dụ chim vào nguy hiểm."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t217-p3-p3s1",
                "en": "Night-migrating species appear to be strongly disoriented by artificial illumination, particularly under low cloud or fog, when stars are obscured. [1]",
                "vi": "Các loài di cư ban đêm dường như bị mất phương hướng nghiêm trọng bởi ánh sáng nhân tạo, nhất là khi có mây thấp hoặc sương mù che khuất các vì sao. [1]"
              },
              {
                "id": "t217-p3-p3s2",
                "en": "Rather than passing over a brightly lit city, many birds descend towards it and then circle the source of light until they collapse from exhaustion or strike a lit facade. [2]",
                "vi": "Thay vì bay vượt qua một thành phố rực sáng, nhiều con chim hạ độ cao về phía đó rồi bay vòng quanh nguồn sáng cho đến khi kiệt sức gục xuống hoặc đâm vào một mặt tiền đang bật đèn. [2]"
              },
              {
                "id": "t217-p3-p3s3",
                "en": "Researchers have observed this pattern even at isolated structures such as lighthouses and offshore platforms, which suggests that the attraction is not simply a by-product of urban landscapes. [3]",
                "vi": "Các nhà nghiên cứu quan sát thấy hiện tượng này ngay cả ở những công trình biệt lập như ngọn hải đăng và giàn khoan ngoài khơi, điều cho thấy sức hút này không đơn thuần là hệ quả phụ của cảnh quan đô thị. [3]"
              },
              {
                "id": "t217-p3-p3s4",
                "en": "Why light exerts such a pull remains debated; one hypothesis holds that it disrupts birds' magnetic sense, though the evidence is still largely indirect. [4]",
                "vi": "Vì sao ánh sáng lại tạo ra lực hút mạnh như vậy vẫn còn gây tranh cãi; một giả thuyết cho rằng nó làm rối loạn giác quan từ trường của chim, dù bằng chứng phần lớn vẫn mang tính gián tiếp. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t217-p3-p4s1",
                "en": "The consequences fall unevenly across species.",
                "vi": "Hệ quả phân bố không đồng đều giữa các loài."
              },
              {
                "id": "t217-p3-p4s2",
                "en": "Paradoxically, the birds most frequently killed are not those one might expect to dominate city skies, such as pigeons and starlings, which are largely resident and active by day.",
                "vi": "Nghịch lý là những loài chim chết nhiều nhất không phải là những loài người ta thường nghĩ chiếm lĩnh bầu trời thành phố, chẳng hạn như bồ câu và chim sáo vốn chủ yếu sống cố định và hoạt động ban ngày."
              },
              {
                "id": "t217-p3-p4s3",
                "en": "Instead, the victims are disproportionately long-distance migrants such as warblers, thrushes and sparrows, many of whose populations are already in decline.",
                "vi": "Thay vào đó, nạn nhân chủ yếu lại là các loài di cư đường dài như chim chích, chim hoét và chim sẻ, mà quần thể của nhiều loài trong số đó vốn đã suy giảm."
              },
              {
                "id": "t217-p3-p4s4",
                "en": "For such species, collision mortality may represent an additional pressure that, while not necessarily the primary driver of decline, compounds losses from habitat destruction and climate change.",
                "vi": "Đối với những loài như vậy, tỷ lệ tử vong do va chạm có thể tạo thành một áp lực bổ sung, tuy không hẳn là nguyên nhân chính gây suy giảm nhưng lại làm trầm trọng thêm tổn thất từ việc mất sinh cảnh và biến đổi khí hậu."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t217-p3-p5s1",
                "en": "Data from Chicago illustrate how closely mortality tracks illumination.",
                "vi": "Dữ liệu từ Chicago minh họa mức độ gắn kết chặt chẽ giữa tỷ lệ tử vong và sự chiếu sáng."
              },
              {
                "id": "t217-p3-p5s2",
                "en": "Comparing two decades of nightly collision counts at a single lakeside exhibition centre, researchers found that nights on which roughly half of the building's windows were lit produced up to eleven times more deaths than nights on which few were.",
                "vi": "Khi so sánh số liệu đếm các vụ va chạm hằng đêm suốt hai thập kỷ tại một trung tâm triển lãm ven hồ, các nhà nghiên cứu nhận thấy những đêm có khoảng một nửa số cửa sổ tòa nhà sáng đèn ghi nhận số ca chết nhiều gấp tới mười một lần so với những đêm ít cửa sổ sáng đèn."
              },
              {
                "id": "t217-p3-p5s3",
                "en": "The study is notable less for its headline figure than for its implication: that a substantial share of deaths might be prevented without any structural modification.",
                "vi": "Nghiên cứu này đáng chú ý không hẳn ở con số tiêu đề mà ở hàm ý của nó: rằng một tỷ lệ lớn cái chết có thể được ngăn chặn mà không cần bất kỳ thay đổi kết cấu nào."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t217-p3-p6s1",
                "en": "This insight underpins the \"Lights Out\" campaigns now running in over forty North American cities, which ask building managers to switch off or dim non-essential lighting during peak migration.",
                "vi": "Nhận thức này là nền tảng cho các chiến dịch \"Lights Out\" (Tắt đèn) hiện đang diễn ra tại hơn bốn mươi thành phố Bắc Mỹ, kêu gọi người quản lý tòa nhà tắt hoặc giảm đèn không thiết yếu trong mùa di cư cao điểm."
              },
              {
                "id": "t217-p3-p6s2",
                "en": "Participation, however, is mostly voluntary, and compliance appears patchy; a building that darkens its upper floors may still leave its lobby blazing.",
                "vi": "Tuy nhiên, việc tham gia chủ yếu mang tính tự nguyện và sự tuân thủ tỏ ra chắp vá; một tòa nhà tắt đèn các tầng trên vẫn có thể để sảnh tầng trệt sáng rực."
              },
              {
                "id": "t217-p3-p6s3",
                "en": "Some municipalities, including New York, have therefore begun to require bird-friendly glass in new construction, which addresses daytime collisions but cannot by itself resolve night-time attraction.",
                "vi": "Do đó, một số chính quyền đô thị, bao gồm New York, đã bắt đầu yêu cầu dùng kính thân thiện với chim trong các công trình xây mới, giải pháp giúp xử lý va chạm ban ngày nhưng tự nó không thể giải quyết sức hút ánh sáng ban đêm."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t217-p3-p7s1",
                "en": "Neither measure, on its own, seems likely to suffice.",
                "vi": "Tự bản thân từng biện pháp đều khó có khả năng đủ hiệu quả."
              },
              {
                "id": "t217-p3-p7s2",
                "en": "What the evidence increasingly points towards is a combination of darker skies during critical weeks and glass that birds can recognise as solid.",
                "vi": "Những gì bằng chứng ngày càng chỉ ra là cần kết hợp bầu trời tối hơn trong các tuần then chốt với loại kính mà chim có thể nhận biết là vật thể đặc."
              },
              {
                "id": "t217-p3-p7s3",
                "en": "Whether cities will accept the modest inconvenience this entails is a question less of science than of political will.",
                "vi": "Liệu các thành phố có chấp nhận sự bất tiện nhỏ mà điều này đòi hỏi hay không lại là câu hỏi thiên về ý chí chính trị hơn là khoa học."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t217-q21",
            "num": 21,
            "statement": "According to the passage, what chiefly distinguishes night-time collisions from daytime ones?",
            "options": [
              {
                "letter": "A",
                "text": "Illumination, not merely the window surface, lures the birds towards buildings"
              },
              {
                "letter": "B",
                "text": "Birds fail to perceive transparent or reflective surfaces as barriers"
              },
              {
                "letter": "C",
                "text": "They happen only when fog hides the stars"
              },
              {
                "letter": "D",
                "text": "They occur mostly at low-rise buildings surrounded by dense trees"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p3-p6s3",
            "location": "Đoạn 6",
            "explain": "Đoạn 2 (và được nhắc lại ở Đoạn 6) chỉ rõ điểm khác biệt chính vào ban đêm là ánh sáng chứ không chỉ riêng mặt kính đã thu hút chim vào nguy hiểm (\"light rather than glass alone draws birds into danger\"), khớp với đáp án A."
          },
          {
            "id": "t217-q22",
            "num": 22,
            "statement": "The word \"these\" in paragraph 1 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "many researchers"
              },
              {
                "letter": "B",
                "text": "the stars"
              },
              {
                "letter": "C",
                "text": "fewer predators"
              },
              {
                "letter": "D",
                "text": "migrating birds"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t217-p3-p1s3",
            "location": "Đoạn 1",
            "explain": "Ở Đoạn 1, câu mở đầu nói về hàng tỷ con chim di cư (\"billions of birds migrate\"), nên cụm \"these travellers\" ở câu thứ ba quy chiếu trực tiếp về các loài chim di cư đó."
          },
          {
            "id": "t217-q23",
            "num": 23,
            "statement": "The word \"compounds\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "multiplies"
              },
              {
                "letter": "B",
                "text": "intensifies"
              },
              {
                "letter": "C",
                "text": "combines"
              },
              {
                "letter": "D",
                "text": "outweighs"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p3-p4s4",
            "location": "Đoạn 4",
            "explain": "Trong ngữ cảnh Đoạn 4 (\"compounds losses from habitat destruction and climate change\"), \"compounds\" mang nghĩa làm gia tăng hoặc trầm trọng thêm những tổn thất vốn có, đồng nghĩa với \"intensifies\"."
          },
          {
            "id": "t217-q24",
            "num": 24,
            "statement": "What can be inferred from paragraphs 5 and 6 about the Chicago findings?",
            "options": [
              {
                "letter": "A",
                "text": "Their promise depends partly on how consistently buildings actually go dark"
              },
              {
                "letter": "B",
                "text": "Lit nights produced far more deaths than nights with few lit windows"
              },
              {
                "letter": "C",
                "text": "Higher death counts led managers to light more of their windows"
              },
              {
                "letter": "D",
                "text": "They prove that switching off lights would end most collision deaths"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p3-p5s1",
            "location": "Đoạn 5",
            "explain": "Đoạn 5 cho thấy số ca chết giảm mạnh khi tắt đèn ở Chicago, còn Đoạn 6 chỉ ra việc tuân thủ tự nguyện hiện còn chắp vá; từ đó suy ra triển vọng của phát hiện này phụ thuộc phần nào vào việc các tòa nhà có thực sự tắt đèn đồng bộ hay không."
          },
          {
            "id": "t217-q25",
            "num": 25,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Flying at night may help some birds steer by starlight"
              },
              {
                "letter": "B",
                "text": "Light can attract birds even at structures far from any city"
              },
              {
                "letter": "C",
                "text": "Resident city birds have learned to avoid brightly lit facades"
              },
              {
                "letter": "D",
                "text": "New York now requires bird-friendly glass in certain new buildings"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t217-p3-p6s3",
            "location": "Đoạn 6",
            "explain": "Đoạn 4 chỉ nêu chim bồ câu và chim sáo ít bị nạn do chúng sống cố định và hoạt động ban ngày, không hề nói các loài chim thành phố đã học được cách tránh mặt tiền sáng đèn."
          },
          {
            "id": "t217-q26",
            "num": 26,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'Those that survive the night are often left stranded among buildings at dawn, where reflective glass then poses a second threat.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t217-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Câu cần chèn nói về những con chim sống sót qua đêm bị mắc kẹt giữa các tòa nhà lúc bình minh và đối mặt mối nguy thứ hai từ kính phản chiếu, nối tiếp logic ngay sau câu chim hạ cánh, kiệt sức hoặc đâm vào mặt tiền sáng đèn ở vị trí [2] (Đoạn 3)."
          },
          {
            "id": "t217-q27",
            "num": 27,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Artificial light worsens bird collisions, and remedies require combined measures"
              },
              {
                "letter": "B",
                "text": "Building collisions are the main reason migratory bird populations decline"
              },
              {
                "letter": "C",
                "text": "Glass, more than light, is the root cause of collision deaths"
              },
              {
                "letter": "D",
                "text": "Chicago data show lit windows greatly increase nightly bird deaths"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t217-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Toàn bài giải thích ánh sáng nhân tạo làm trầm trọng hơn tình trạng chim va chạm công trình (Đoạn 2–5) và nhấn mạnh giải pháp cần kết hợp tắt đèn với dùng kính thân thiện với chim (Đoạn 6–7), khớp với đáp án A."
          },
          {
            "id": "t217-q28",
            "num": 28,
            "statement": "According to the passage, which birds are killed most often in collisions?",
            "options": [
              {
                "letter": "A",
                "text": "Pigeons and starlings, largely resident and active by day"
              },
              {
                "letter": "B",
                "text": "Species whose decline is driven mainly by building collisions"
              },
              {
                "letter": "C",
                "text": "Birds already weakened by habitat destruction and climate change"
              },
              {
                "letter": "D",
                "text": "Long-distance travellers rather than the commonest city species"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p3-p4s2",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 nêu nghịch lý rằng nạn nhân nhiều nhất không phải các loài phổ biến ở đô thị như bồ câu và chim sáo, mà là các loài di cư đường dài (\"disproportionately long-distance migrants\"), tương ứng với đáp án D."
          },
          {
            "id": "t217-q29",
            "num": 29,
            "statement": "The word \"patchy\" in paragraph 6 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "seasonal"
              },
              {
                "letter": "B",
                "text": "absent"
              },
              {
                "letter": "C",
                "text": "makeshift"
              },
              {
                "letter": "D",
                "text": "inconsistent"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Trong Đoạn 6, tác giả minh họa từ \"patchy\" bằng việc một tòa nhà tắt đèn tầng trên nhưng vẫn để sảnh sáng rực, cho thấy từ này gần nghĩa nhất với \"inconsistent\" (không nhất quán)."
          },
          {
            "id": "t217-q30",
            "num": 30,
            "statement": "What is the writer's attitude towards current efforts to reduce collisions?",
            "options": [
              {
                "letter": "A",
                "text": "Cautiously optimistic that combined measures can work, if cities commit"
              },
              {
                "letter": "B",
                "text": "Critical of building managers for failing to switch their lights off"
              },
              {
                "letter": "C",
                "text": "Enthusiastic about bird-friendly glass as the single best solution"
              },
              {
                "letter": "D",
                "text": "Openly pessimistic that cities will ever accept darker skies"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t217-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Ở Đoạn 7, tác giả nhận định không biện pháp đơn lẻ nào đủ nhưng sự kết hợp giữa tắt đèn và kính đặc biệt có thể phát huy hiệu quả nếu các thành phố có ý chí chính trị—thể hiện thái độ lạc quan thận trọng."
          }
        ],
        "supportVocab": [
          {
            "word": "nocturnal",
            "meaning": "thuộc về ban đêm"
          },
          {
            "word": "disoriented",
            "meaning": "mất phương hướng"
          },
          {
            "word": "illumination",
            "meaning": "sự chiếu sáng, ánh sáng"
          },
          {
            "word": "disproportionately",
            "meaning": "một cách không cân xứng"
          },
          {
            "word": "mortality",
            "meaning": "tỷ lệ tử vong, số ca chết"
          },
          {
            "word": "compliance",
            "meaning": "sự tuân thủ"
          }
        ],
        "keywordTable": [
          {
            "q": "compounds",
            "p": "intensifies",
            "vi": "làm trầm trọng thêm",
            "ipa": "/ˈkɒmpaʊndz/"
          },
          {
            "q": "patchy",
            "p": "inconsistent",
            "vi": "chắp vá, không đồng đều",
            "ipa": "/ˈpætʃi/"
          },
          {
            "q": "illumination",
            "p": "artificial light",
            "vi": "ánh sáng nhân tạo",
            "ipa": "/ɪˌluːmɪˈneɪʃən/"
          },
          {
            "q": "long-distance travellers",
            "p": "long-distance migrants",
            "vi": "các loài di cư đường dài",
            "ipa": "/ˈmaɪɡrənts/"
          },
          {
            "q": "go dark",
            "p": "switch off or dim",
            "vi": "tắt hoặc giảm độ sáng đèn",
            "ipa": "/dɪm/"
          }
        ]
      },
      {
        "id": "t217-p4",
        "testId": "vstep-reading-03",
        "testNumber": "03",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Why We Sleep: The Search for a Single Answer",
        "titleVi": "Vì sao chúng ta ngủ: Hành trình tìm kiếm một câu trả lời duy nhất",
        "scanTerms": [
          "Alzheimer's",
          "2013",
          "2024"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t217-p4-p1s1",
                "en": "Few biological puzzles have proved as stubborn as the question of why we sleep.",
                "vi": "Ít câu đố sinh học nào lại tỏ ra ngoan cố như câu hỏi vì sao chúng ta ngủ."
              },
              {
                "id": "t217-p4-p1s2",
                "en": "Every animal studied so far, from fruit flies to whales, exhibits some form of sleep, and prolonged deprivation is, in several species, ultimately fatal.",
                "vi": "Mọi loài động vật được nghiên cứu cho tới nay, từ ruồi giấm đến cá voi, đều biểu hiện một dạng thức nào đó của giấc ngủ, và việc thiếu ngủ kéo dài ở nhiều loài rốt cuộc dẫn đến tử vong."
              },
              {
                "id": "t217-p4-p1s3",
                "en": "Yet a state in which an organism neither feeds, reproduces nor watches for predators would seem, on evolutionary grounds, extraordinarily costly.",
                "vi": "Thế nhưng một trạng thái mà sinh vật không ăn uống, không sinh sản cũng chẳng cảnh giác kẻ săn mồi, xét trên cơ sở tiến hóa, dường như lại cực kỳ tốn kém."
              },
              {
                "id": "t217-p4-p1s4",
                "en": "That it has nonetheless persisted across hundreds of millions of years suggests, though does not in itself demonstrate, that its benefits must be correspondingly substantial.",
                "vi": "Việc trạng thái này vẫn tồn tại suốt hàng trăm triệu năm gợi ý — dù tự thân điều đó không chứng minh — rằng lợi ích của nó hẳn phải tương xứng đáng kể."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t217-p4-p2s1",
                "en": "Early explanations tended to emphasise energy conservation.",
                "vi": "Các cách giải thích ban đầu có xu hướng nhấn mạnh việc bảo toàn năng lượng."
              },
              {
                "id": "t217-p4-p2s2",
                "en": "A sleeping body, the argument ran, burns fewer calories, and an animal unable to forage efficiently in darkness gains little by remaining active.",
                "vi": "Lập luận cho rằng cơ thể đang ngủ tiêu tốn ít calo hơn, và một loài vật không thể kiếm ăn hiệu quả trong bóng tối sẽ chẳng thu được mấy lợi ích nếu cứ tiếp tục hoạt động."
              },
              {
                "id": "t217-p4-p2s3",
                "en": "The difficulty is one of scale: in humans, a full night's sleep saves roughly the energy contained in a slice of bread, a saving so modest that it seems unlikely, on its own, to justify the vulnerability sleep entails.",
                "vi": "Khó khăn nằm ở quy mô: ở người, một đêm ngủ trọn vẹn chỉ tiết kiệm được lượng năng lượng tương đương khoảng một lát bánh mì, mức tiết kiệm quá khiêm tốn để tự nó biện minh cho sự dễ tổn thương mà giấc ngủ kéo theo."
              },
              {
                "id": "t217-p4-p2s4",
                "en": "Few researchers now dismiss the hypothesis entirely, but fewer still regard it as sufficient.",
                "vi": "Ngày nay rất ít nhà nghiên cứu bác bỏ hoàn toàn giả thuyết này, nhưng càng ít người hơn coi nó là đủ."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t217-p4-p3s1",
                "en": "Considerably more attention has since been paid to the brain itself.",
                "vi": "Kể từ đó, sự chú ý lớn hơn nhiều đã hướng vào chính bộ não."
              },
              {
                "id": "t217-p4-p3s2",
                "en": "Not only does sleep appear to support the consolidation of memories, with newly acquired information seemingly replayed and stabilised during particular stages, but it may also help the brain manage its own wiring.",
                "vi": "Giấc ngủ không chỉ hỗ trợ củng cố ký ức, khi thông tin mới tiếp nhận dường như được phát lại và ổn định trong các giai đoạn nhất định, mà còn có thể giúp não bộ quản lý hệ thống dây dẫn của chính mình."
              },
              {
                "id": "t217-p4-p3s3",
                "en": "According to the synaptic homeostasis hypothesis, waking experience progressively strengthens neural connections, and sleep restores them to a sustainable baseline, a process that, if correct, would allow the brain to keep learning without saturating its capacity.",
                "vi": "Theo giả thuyết cân bằng nội môi khớp thần kinh, trải nghiệm khi thức dần củng cố các kết nối thần kinh, còn giấc ngủ đưa chúng trở về mức nền bền vững — một quá trình nếu đúng sẽ cho phép não bộ tiếp tục học hỏi mà không bị quá tải dung lượng."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t217-p4-p4s1",
                "en": "In 2013, a further proposal attracted unusual public interest.",
                "vi": "Năm 2013, một đề xuất khác đã thu hút sự quan tâm khác thường của công chúng."
              },
              {
                "id": "t217-p4-p4s2",
                "en": "Experiments on mice indicated that the flow of cerebrospinal fluid through brain tissue increased markedly during sleep, apparently accelerating the removal of metabolic waste, including proteins associated with Alzheimer's disease.",
                "vi": "Các thí nghiệm trên chuột chỉ ra rằng dòng chảy dịch não tủy qua mô não tăng rõ rệt khi ngủ, dường như đẩy nhanh quá trình loại bỏ chất thải trao đổi chất, bao gồm cả các protein liên quan đến bệnh Alzheimer."
              },
              {
                "id": "t217-p4-p4s3",
                "en": "Popular accounts quickly presented this so-called glymphatic hypothesis as proof that sleep \"cleans\" the brain.",
                "vi": "Các bài viết đại chúng nhanh chóng trình bày giả thuyết glymphatic này như bằng chứng rằng giấc ngủ \"làm sạch\" não bộ."
              },
              {
                "id": "t217-p4-p4s4",
                "en": "Rarely, however, did such coverage acknowledge how preliminary the findings were, and a 2024 study using different methods reported that clearance in mice was, if anything, reduced rather than enhanced during sleep.",
                "vi": "Tuy nhiên, hiếm khi những bản tin như vậy thừa nhận các phát hiện đó còn sơ bộ đến mức nào, và một nghiên cứu năm 2024 sử dụng phương pháp khác báo cáo rằng quá trình thanh thải ở chuột khi ngủ thậm chí giảm đi thay vì tăng lên."
              },
              {
                "id": "t217-p4-p4s5",
                "en": "Neither result can yet be regarded as decisive; the techniques involved remain contested, and extrapolation from mice to humans is far from straightforward.",
                "vi": "Chưa kết quả nào có thể được xem là mang tính quyết định; các kỹ thuật liên quan vẫn còn gây tranh cãi, và việc suy rộng từ chuột sang người hoàn toàn không đơn giản."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t217-p4-p5s1",
                "en": "What this episode illustrates is less the failure of any particular hypothesis than the risk of expecting a single one to succeed.",
                "vi": "Điều câu chuyện này minh họa không hẳn là sự thất bại của một giả thuyết cụ thể nào mà là rủi ro khi kỳ vọng một giả thuyết đơn lẻ sẽ giải quyết được tất cả."
              },
              {
                "id": "t217-p4-p5s2",
                "en": "Sleep is not a uniform state: it comprises distinct stages with different electrical signatures, and there is no obvious reason why each should serve the same purpose.",
                "vi": "Giấc ngủ không phải một trạng thái đồng nhất: nó bao gồm các giai đoạn tách biệt với những tín hiệu điện học khác nhau, và không có lý do hiển nhiên nào buộc mọi giai đoạn phải phục vụ cùng một mục đích."
              },
              {
                "id": "t217-p4-p5s3",
                "en": "It is entirely possible, perhaps even probable, that sleep evolved for one function and was later co-opted for others, much as feathers, which may first have provided insulation, later proved useful for flight.",
                "vi": "Hoàn toàn có khả năng, thậm chí nhiều khả năng, giấc ngủ tiến hóa cho một chức năng ban đầu rồi sau đó được tận dụng cho các chức năng khác, cũng giống như lông vũ có lẽ ban đầu giúp giữ nhiệt nhưng về sau lại hữu ích cho việc bay."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t217-p4-p6s1",
                "en": "Such a pluralistic view carries practical as well as theoretical implications.",
                "vi": "Quan điểm đa nguyên như vậy mang lại cả hệ quả thực tiễn lẫn lý thuyết."
              },
              {
                "id": "t217-p4-p6s2",
                "en": "If sleep supports several processes at once, then the harms of chronic sleep loss, which epidemiological studies have linked to cardiovascular disease, weakened immunity and metabolic disorders, need not share a single cause.",
                "vi": "Nếu giấc ngủ hỗ trợ đồng thời nhiều quá trình, thì những tác hại của việc thiếu ngủ mạn tính — vốn được các nghiên cứu dịch tễ học liên hệ với bệnh tim mạch, suy giảm miễn dịch và rối loạn chuyển hóa — không nhất thiết phải có chung một nguyên nhân duy nhất."
              },
              {
                "id": "t217-p4-p6s3",
                "en": "Those associations, it should be stressed, are largely correlational; poor sleep may contribute to illness, but illness may equally disrupt sleep, and both may stem from shared factors such as stress or shift work.",
                "vi": "Cần nhấn mạnh rằng những mối liên hệ đó chủ yếu mang tính tương quan; ngủ kém có thể góp phần gây bệnh, nhưng bệnh tật cũng có thể làm rối loạn giấc ngủ, và cả hai đều có thể bắt nguồn từ các yếu tố chung như căng thẳng hoặc làm việc theo ca."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t217-p4-p7s1",
                "en": "None of this implies that the search for mechanisms is futile.",
                "vi": "Không điều nào trong số này ngụ ý rằng việc tìm kiếm các cơ chế là vô ích."
              },
              {
                "id": "t217-p4-p7s2",
                "en": "On the contrary, it is precisely by testing specific, falsifiable claims that the field has refined its understanding.",
                "vi": "Trái lại, chính nhờ kiểm chứng các luận điểm cụ thể, có thể phản bác mà lĩnh vực này đã tinh chỉnh được hiểu biết của mình."
              },
              {
                "id": "t217-p4-p7s3",
                "en": "What it does suggest is that the most defensible answer to why we sleep may, for now, be a deliberately plural one, and that confident popular claims to the contrary deserve considerable caution.",
                "vi": "Điều nó thực sự gợi ý là câu trả lời vững chắc nhất cho lý do chúng ta ngủ, ít nhất vào lúc này, có thể là một câu trả lời mang tính đa chiều có chủ đích, và những tuyên bố đại chúng tự tin theo hướng ngược lại cần được nhìn nhận hết sức thận trọng."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t217-q31",
            "num": 31,
            "statement": "What can be inferred about the writer's view of the persistence of sleep across species in paragraph 1?",
            "options": [
              {
                "letter": "A",
                "text": "It suggests large benefits mainly because prolonged deprivation can be fatal"
              },
              {
                "letter": "B",
                "text": "It points towards major benefits but stops short of proving them"
              },
              {
                "letter": "C",
                "text": "It proves that sleep's benefits outweigh its considerable evolutionary costs"
              },
              {
                "letter": "D",
                "text": "It shows that sleep's costs are smaller than they first appear"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p4-p1s2",
            "location": "Đoạn 1",
            "explain": "Câu cuối Đoạn 1 viết rằng sự tồn tại lâu dài của giấc ngủ qua hàng trăm triệu năm gợi ý lợi ích lớn, \"nhưng tự thân điều đó không chứng minh được\" (\"suggests, though does not in itself demonstrate\"), khớp với đáp án B."
          },
          {
            "id": "t217-q32",
            "num": 32,
            "statement": "According to the passage, how do most researchers now regard the energy conservation hypothesis?",
            "options": [
              {
                "letter": "A",
                "text": "As plausibly relevant but inadequate as a complete explanation"
              },
              {
                "letter": "B",
                "text": "As the best explanation, though only for nocturnal foraging animals"
              },
              {
                "letter": "C",
                "text": "As sufficient on its own to explain why sleep evolved"
              },
              {
                "letter": "D",
                "text": "As largely discredited, since the energy it saves is trivial"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p4-p2s4",
            "location": "Đoạn 2",
            "explain": "Câu cuối Đoạn 2 cho biết rất ít nhà nghiên cứu bác bỏ hoàn toàn giả thuyết tiết kiệm năng lượng, nhưng còn ít người hơn coi nó là đủ (\"fewer still regard it as sufficient\"), tức có phần hợp lý nhưng chưa giải thích trọn vẹn."
          },
          {
            "id": "t217-q33",
            "num": 33,
            "statement": "The word \"co-opted\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "repurposed"
              },
              {
                "letter": "B",
                "text": "consolidated"
              },
              {
                "letter": "C",
                "text": "appointed"
              },
              {
                "letter": "D",
                "text": "transformed"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p4-p5s3",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5, \"co-opted for others\" (tương tự lông vũ ban đầu giữ nhiệt rồi sau dùng để bay) chỉ việc một đặc điểm được chuyển sang phục vụ mục đích khác, gần nghĩa nhất với \"repurposed\"."
          },
          {
            "id": "t217-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Recent brain research has replaced older theories about the purpose of sleep"
              },
              {
                "letter": "B",
                "text": "Sleep probably serves several functions, so no single theory may suffice"
              },
              {
                "letter": "C",
                "text": "The glymphatic hypothesis has now been disproved by more recent research"
              },
              {
                "letter": "D",
                "text": "Sleep serves several functions, each linked to a separate disease"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Từ Đoạn 5 đến Đoạn 7, tác giả lập luận rằng giấc ngủ gồm nhiều giai đoạn và có thể phục vụ nhiều chức năng khác nhau nên không một lý thuyết đơn lẻ nào có thể đủ, tương ứng với đáp án B."
          },
          {
            "id": "t217-q35",
            "num": 35,
            "statement": "The word \"Those\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "several processes"
              },
              {
                "letter": "B",
                "text": "links with illness"
              },
              {
                "letter": "C",
                "text": "metabolic disorders"
              },
              {
                "letter": "D",
                "text": "epidemiological studies"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t217-p4-p6s3",
            "location": "Đoạn 6",
            "explain": "Trong Đoạn 6, câu trước nhắc tới các mối liên hệ giữa thiếu ngủ mạn tính với bệnh tim mạch, miễn dịch và rối loạn chuyển hóa, nên \"Those associations\" ở câu sau quy chiếu về các mối liên hệ với bệnh tật đó."
          },
          {
            "id": "t217-q36",
            "num": 36,
            "statement": "According to the passage, what did the 2024 study report?",
            "options": [
              {
                "letter": "A",
                "text": "That waste clearance in mice may actually decrease during sleep"
              },
              {
                "letter": "B",
                "text": "That sleep's role in removing Alzheimer's proteins had been disproved"
              },
              {
                "letter": "C",
                "text": "That sleep definitely slows waste removal in both mice and humans"
              },
              {
                "letter": "D",
                "text": "That cerebrospinal flow increased markedly while the mice were asleep"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p4-p4s4",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 báo cáo rằng một nghiên cứu năm 2024 trên chuột bằng phương pháp khác cho thấy quá trình thanh thải chất thải thậm chí giảm đi thay vì tăng lên khi ngủ (\"reduced rather than enhanced during sleep\")."
          },
          {
            "id": "t217-q37",
            "num": 37,
            "statement": "Which of the following is NOT presented in the passage as a possible function of sleep?",
            "options": [
              {
                "letter": "A",
                "text": "Stabilising recently learned information during particular sleep stages"
              },
              {
                "letter": "B",
                "text": "Clearing away metabolic waste, including proteins linked to Alzheimer's"
              },
              {
                "letter": "C",
                "text": "Conserving energy, albeit only modestly in the human case"
              },
              {
                "letter": "D",
                "text": "Regulating body temperature during the coldest hours of night"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p4-p5s3",
            "location": "Đoạn 5",
            "explain": "Bài viết đề cập tiết kiệm năng lượng (Đoạn 2), củng cố trí nhớ và quản lý kết nối thần kinh (Đoạn 3), dọn dẹp chất thải não (Đoạn 4), nhưng không nêu chức năng điều hòa thân nhiệt vào giờ lạnh nhất ban đêm."
          },
          {
            "id": "t217-q38",
            "num": 38,
            "statement": "The word \"futile\" in paragraph 7 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "fragile"
              },
              {
                "letter": "B",
                "text": "speculative"
              },
              {
                "letter": "C",
                "text": "pointless"
              },
              {
                "letter": "D",
                "text": "difficult"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t217-p4-p7s1",
            "location": "Đoạn 7",
            "explain": "Trong câu mở đầu Đoạn 7 (\"None of this implies that the search for mechanisms is futile\"), \"futile\" mang nghĩa vô ích hoặc không đem lại kết quả, đồng nghĩa với \"pointless\"."
          },
          {
            "id": "t217-q39",
            "num": 39,
            "statement": "According to the passage, what does the writer suggest about chronic sleep loss and illness?",
            "options": [
              {
                "letter": "A",
                "text": "Illness, rather than poor sleep, is usually the underlying cause"
              },
              {
                "letter": "B",
                "text": "Stress and shift work fully account for the link between them"
              },
              {
                "letter": "C",
                "text": "The two are connected, but which causes which remains uncertain"
              },
              {
                "letter": "D",
                "text": "Sleep loss has been shown to cause cardiovascular and metabolic disease"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t217-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đoạn 6 giải thích các mối liên hệ giữa thiếu ngủ và bệnh tật chủ yếu mang tính tương quan: thiếu ngủ có thể góp phần gây bệnh, bệnh cũng có thể làm rối loạn giấc ngủ, nên chưa rõ cái nào gây ra cái nào."
          },
          {
            "id": "t217-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By weighing competing theories to support a cautious, plural explanation"
              },
              {
                "letter": "B",
                "text": "By showing that each sleep stage serves one clearly identified purpose"
              },
              {
                "letter": "C",
                "text": "By rejecting earlier theories in favour of the glymphatic hypothesis"
              },
              {
                "letter": "D",
                "text": "By arguing that searching for sleep's mechanisms is ultimately pointless"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t217-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Tác giả phát triển lập luận bằng cách lần lượt cân nhắc các giả thuyết cạnh tranh (tiết kiệm năng lượng ở Đoạn 2, trí nhớ/khớp thần kinh ở Đoạn 3, hệ glymphatic ở Đoạn 4) để ủng hộ cách giải thích đa chiều, thận trọng ở Đoạn 5–7."
          }
        ],
        "supportVocab": [
          {
            "word": "deprivation",
            "meaning": "sự thiếu hụt, tước đoạt"
          },
          {
            "word": "vulnerability",
            "meaning": "sự dễ bị tổn thương"
          },
          {
            "word": "consolidation",
            "meaning": "sự củng cố"
          },
          {
            "word": "preliminary",
            "meaning": "sơ bộ, ban đầu"
          },
          {
            "word": "extrapolation",
            "meaning": "sự suy rộng, ngoại suy"
          },
          {
            "word": "correlational",
            "meaning": "mang tính tương quan"
          }
        ],
        "keywordTable": [
          {
            "q": "co-opted",
            "p": "repurposed",
            "vi": "được tận dụng cho mục đích khác",
            "ipa": "/kəʊˈɒptɪd/"
          },
          {
            "q": "futile",
            "p": "pointless",
            "vi": "vô ích, không có kết quả",
            "ipa": "/ˈfjuːtaɪl/"
          },
          {
            "q": "inadequate as a complete explanation",
            "p": "fewer still regard it as sufficient",
            "vi": "không đủ làm lời giải thích trọn vẹn",
            "ipa": "/səˈfɪʃənt/"
          },
          {
            "q": "decrease during sleep",
            "p": "reduced rather than enhanced",
            "vi": "giảm xuống trong lúc ngủ",
            "ipa": "/rɪˈdjuːst/"
          },
          {
            "q": "which causes which remains uncertain",
            "p": "largely correlational",
            "vi": "mang tính tương quan, chưa rõ nhân quả",
            "ipa": "/ˌkɒrəˈleɪʃənəl/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-04",
    "testNumber": "04",
    "title": "Đề VSTEP Reading 04",
    "sourceFile": "vstep-owl-de-reading-218.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t218-p1",
        "testId": "vstep-reading-04",
        "testNumber": "04",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Green Spaces in Growing Cities",
        "titleVi": "Không gian xanh trong các thành phố đang phát triển",
        "scanTerms": [
          "Africa",
          "Asia"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t218-p1-p1s1",
                "en": "Today, more than half of the world's population lives in cities, and this number is expected to keep rising.",
                "vi": "Ngày nay, hơn một nửa dân số thế giới sống tại các thành phố, và con số này được dự báo sẽ tiếp tục tăng."
              },
              {
                "id": "t218-p1-p1s2",
                "en": "As cities grow, green spaces such as parks, gardens and tree-lined streets are often replaced by roads, shopping centres and apartment buildings.",
                "vi": "Khi các đô thị mở rộng, những không gian xanh như công viên, vườn cây và đường phố rợp bóng cây thường bị thay thế bởi đường sá, trung tâm thương mại và tòa nhà chung cư."
              },
              {
                "id": "t218-p1-p1s3",
                "en": "In many fast-growing cities in Asia and Africa, the loss of green space has been especially rapid.",
                "vi": "Tại nhiều thành phố phát triển nhanh ở châu Á và châu Phi, sự suy giảm không gian xanh diễn ra đặc biệt nhanh chóng."
              },
              {
                "id": "t218-p1-p1s4",
                "en": "Many experts, however, believe that these green areas are not a luxury but an important part of a healthy city.",
                "vi": "Tuy nhiên, nhiều chuyên gia tin rằng các mảng xanh này không phải thứ xa xỉ mà là một phần quan trọng của một thành phố khỏe mạnh."
              },
              {
                "id": "t218-p1-p1s5",
                "en": "They argue that every city, large or small, needs places where people can enjoy nature.",
                "vi": "Họ lập luận rằng mọi thành phố, dù lớn hay nhỏ, đều cần những nơi để người dân tận hưởng thiên nhiên."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t218-p1-p2s1",
                "en": "One reason is temperature.",
                "vi": "Một lý do nằm ở nhiệt độ."
              },
              {
                "id": "t218-p1-p2s2",
                "en": "Concrete, asphalt and glass absorb heat during the day and release it slowly at night, so city centres can be several degrees warmer than the surrounding countryside.",
                "vi": "Bê tông, nhựa đường và kính hấp thụ nhiệt vào ban ngày rồi tỏa ra chậm rãi vào ban đêm, nên khu vực trung tâm thành phố có thể ấm hơn vùng nông thôn xung quanh vài độ."
              },
              {
                "id": "t218-p1-p2s3",
                "en": "This is known as the \"urban heat island\" effect.",
                "vi": "Hiện tượng này được gọi là hiệu ứng \"đảo nhiệt đô thị\"."
              },
              {
                "id": "t218-p1-p2s4",
                "en": "Trees help to reduce it by providing shade and releasing water vapour from their leaves, which cools the air around them.",
                "vi": "Cây xanh giúp giảm bớt hiệu ứng này bằng cách tạo bóng râm và giải phóng hơi nước qua lá, làm mát bầu không khí xung quanh chúng."
              },
              {
                "id": "t218-p1-p2s5",
                "en": "On a hot summer afternoon, a shady park can feel much cooler than a nearby car park.",
                "vi": "Vào một buổi chiều hè nóng bức, một công viên râm mát có thể mang lại cảm giác mát hơn rất nhiều so với bãi đỗ xe gần đó."
              },
              {
                "id": "t218-p1-p2s6",
                "en": "Some cities now measure street temperatures to decide where new trees are most needed.",
                "vi": "Một số thành phố hiện nay đo nhiệt độ đường phố để quyết định nơi nào cần trồng thêm cây mới nhất."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t218-p1-p3s1",
                "en": "Green spaces also benefit people's health.",
                "vi": "Không gian xanh cũng mang lại lợi ích cho sức khỏe con người."
              },
              {
                "id": "t218-p1-p3s2",
                "en": "Plants can trap some dust and pollution from the air, and parks give people a free place to walk, run or play sports.",
                "vi": "Cây cối có thể giữ lại một phần bụi bẩn và ô nhiễm từ không khí, còn công viên mang đến cho người dân nơi miễn phí để đi bộ, chạy bộ hoặc chơi thể thao."
              },
              {
                "id": "t218-p1-p3s3",
                "en": "Studies have also found that spending time in nature may reduce stress and improve mood.",
                "vi": "Các nghiên cứu cũng phát hiện việc dành thời gian giữa thiên nhiên có thể giảm căng thẳng và cải thiện tâm trạng."
              },
              {
                "id": "t218-p1-p3s4",
                "en": "Doctors in some countries even suggest that patients spend time in parks as part of their treatment.",
                "vi": "Bác sĩ ở một số quốc gia thậm chí gợi ý bệnh nhân dành thời gian tại công viên như một phần trong quá trình điều trị."
              },
              {
                "id": "t218-p1-p3s5",
                "en": "For children, parks offer a safe place to play outdoors, which is especially important in crowded neighbourhoods where many families live in small apartments.",
                "vi": "Đối với trẻ em, công viên đem lại chỗ vui chơi ngoài trời an toàn, điều đặc biệt quan trọng tại các khu phố đông đúc nơi nhiều gia đình sống trong những căn hộ nhỏ hẹp."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t218-p1-p4s1",
                "en": "However, creating and protecting green spaces is not easy.",
                "vi": "Tuy vậy, việc tạo dựng và bảo vệ không gian xanh không hề dễ dàng."
              },
              {
                "id": "t218-p1-p4s2",
                "en": "Land in cities is very expensive, and builders often want to use every available area for housing or offices.",
                "vi": "Đất đai tại thành phố rất đắt đỏ, và các nhà xây dựng thường muốn tận dụng mọi diện tích sẵn có cho nhà ở hoặc văn phòng."
              },
              {
                "id": "t218-p1-p4s3",
                "en": "Parks also need money for maintenance, such as watering plants, cutting grass and collecting rubbish.",
                "vi": "Công viên cũng cần kinh phí để duy tu bảo dưỡng, chẳng hạn như tưới cây, cắt cỏ và thu gom rác thải."
              },
              {
                "id": "t218-p1-p4s4",
                "en": "In some poorer neighbourhoods, there are very few parks at all.",
                "vi": "Ở một số khu dân cư nghèo hơn, hầu như có rất ít công viên."
              },
              {
                "id": "t218-p1-p4s5",
                "en": "In some cases, local people have protested to stop parks from being sold to developers.",
                "vi": "Trong vài trường hợp, người dân địa phương đã biểu tình phản đối để ngăn công viên bị bán cho các nhà phát triển bất động sản."
              },
              {
                "id": "t218-p1-p4s6",
                "en": "Residents of poorer areas, who often have no gardens of their own, may have the fewest chances to enjoy nature.",
                "vi": "Cư dân ở những khu vực nghèo hơn, vốn thường không có vườn riêng, có thể có ít cơ hội tận hưởng thiên nhiên nhất."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t218-p1-p5s1",
                "en": "Some cities are finding creative solutions.",
                "vi": "Một số thành phố đang tìm ra những giải pháp sáng tạo."
              },
              {
                "id": "t218-p1-p5s2",
                "en": "Singapore, for example, has added plants to the walls and roofs of many buildings, and its government aims to bring nature into every part of the city.",
                "vi": "Chẳng hạn, Singapore đã đưa cây xanh lên tường và mái của nhiều tòa nhà, và chính phủ nước này đặt mục tiêu mang thiên nhiên vào mọi ngóc ngách của thành phố."
              },
              {
                "id": "t218-p1-p5s3",
                "en": "Other cities have turned old railway lines into long, narrow parks, or changed empty car parks into small community gardens.",
                "vi": "Các thành phố khác đã biến những tuyến đường sắt cũ thành các công viên dài và hẹp, hoặc chuyển đổi bãi đỗ xe bỏ trống thành những khu vườn cộng đồng nhỏ."
              },
              {
                "id": "t218-p1-p5s4",
                "en": "Some schools have also created small gardens where pupils grow vegetables.",
                "vi": "Một số trường học cũng tạo lập các khu vườn nhỏ nơi học sinh tự trồng rau."
              },
              {
                "id": "t218-p1-p5s5",
                "en": "Residents often help to look after these spaces.",
                "vi": "Người dân thường chung tay chăm sóc những không gian này."
              },
              {
                "id": "t218-p1-p5s6",
                "en": "They say that working together in a garden helps them meet neighbours and feel proud of their area.",
                "vi": "Họ nói rằng việc cùng nhau làm vườn giúp họ gặp gỡ hàng xóm và cảm thấy tự hào về khu vực mình sinh sống."
              },
              {
                "id": "t218-p1-p5s7",
                "en": "As more people move to cities, such ideas may become increasingly important.",
                "vi": "Khi ngày càng nhiều người chuyển đến thành phố, những ý tưởng như vậy có thể sẽ trở nên ngày càng quan trọng."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t218-q1",
            "num": 1,
            "statement": "According to the passage, why are city centres often warmer than the countryside?",
            "options": [
              {
                "letter": "A",
                "text": "Hard surfaces store heat in the day and release it later"
              },
              {
                "letter": "B",
                "text": "Trees in cities release hot water vapour from their leaves"
              },
              {
                "letter": "C",
                "text": "Car parks are usually built in the hottest parts of cities"
              },
              {
                "letter": "D",
                "text": "Cities have more people breathing out warm air each day"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Đoạn 2 giải thích bê tông, nhựa đường và kính hấp thụ nhiệt vào ban ngày và tỏa ra chậm vào ban đêm (\"absorb heat during the day and release it slowly at night\"), khiến trung tâm đô thị nóng hơn vùng quê xung quanh."
          },
          {
            "id": "t218-q2",
            "num": 2,
            "statement": "The word \"absorb\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "take in"
              },
              {
                "letter": "B",
                "text": "reflect"
              },
              {
                "letter": "C",
                "text": "produce"
              },
              {
                "letter": "D",
                "text": "observe"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Trong ngữ cảnh \"absorb heat during the day\" ở Đoạn 2, \"absorb\" có nghĩa là hấp thụ hoặc giữ nhiệt vào bên trong, đồng nghĩa với \"take in\"."
          },
          {
            "id": "t218-q3",
            "num": 3,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "How Singapore became the greenest city in the world"
              },
              {
                "letter": "B",
                "text": "Why urban green spaces matter and how cities can protect them"
              },
              {
                "letter": "C",
                "text": "How the urban heat island effect makes cities hotter"
              },
              {
                "letter": "D",
                "text": "Why land in cities has become so expensive"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t218-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Bài đọc trình bày vai trò làm mát và cải thiện sức khỏe của không gian xanh (Đoạn 2–3), những rào cản bảo tồn (Đoạn 4) và các giải pháp sáng tạo tại các đô thị (Đoạn 5), khớp với đáp án B."
          },
          {
            "id": "t218-q4",
            "num": 4,
            "statement": "According to the passage, why are parks especially important for some children?",
            "options": [
              {
                "letter": "A",
                "text": "Parks are the only places where they can meet friends"
              },
              {
                "letter": "B",
                "text": "They live in small homes with little space to play"
              },
              {
                "letter": "C",
                "text": "Their schools do not have any space for sports"
              },
              {
                "letter": "D",
                "text": "Doctors tell them to spend more time with nature"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p1-p3s5",
            "location": "Đoạn 3",
            "explain": "Đoạn 3 nêu rõ công viên đặc biệt quan trọng cho trẻ em tại các khu dân cư đông đúc nơi nhiều gia đình sống trong căn hộ chật hẹp (\"live in small apartments\"), tương ứng với đáp án B."
          },
          {
            "id": "t218-q5",
            "num": 5,
            "statement": "The word \"They\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "these spaces"
              },
              {
                "letter": "B",
                "text": "residents"
              },
              {
                "letter": "C",
                "text": "community gardens"
              },
              {
                "letter": "D",
                "text": "old railway lines"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t218-p1-p5s6",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5, câu ngay trước viết \"Residents often help to look after these spaces\", nên đại từ \"They\" ở đầu câu kế tiếp thay thế cho \"residents\"."
          },
          {
            "id": "t218-q6",
            "num": 6,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Trees can cool the air through their leaves"
              },
              {
                "letter": "B",
                "text": "Old railway lines have been turned into parks"
              },
              {
                "letter": "C",
                "text": "Cities must plant one tree for every new building"
              },
              {
                "letter": "D",
                "text": "Parks give people a free place to exercise"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t218-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Bài đọc có nhắc việc đo nhiệt độ đường phố để chọn nơi trồng cây (Đoạn 2) và trồng cây trên tường, mái nhà (Đoạn 5), nhưng không hề đề cập quy định phải trồng một cây cho mỗi tòa nhà mới."
          },
          {
            "id": "t218-q7",
            "num": 7,
            "statement": "What can be inferred from paragraph 4 about people in poorer neighbourhoods?",
            "options": [
              {
                "letter": "A",
                "text": "They often lack parks despite possibly needing them the most"
              },
              {
                "letter": "B",
                "text": "Their lack of parks is what makes land so expensive"
              },
              {
                "letter": "C",
                "text": "They are not interested in using parks or gardens"
              },
              {
                "letter": "D",
                "text": "Parks need money for watering plants and collecting rubbish"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t218-p1-p4s4",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 cho biết một số khu nghèo có rất ít công viên và cư dân ở đó thường không có vườn riêng nên ít cơ hội tiếp cận thiên nhiên nhất; từ đó suy ra họ thiếu công viên dù có thể cần chúng nhất."
          },
          {
            "id": "t218-q8",
            "num": 8,
            "statement": "According to the passage, what has Singapore done?",
            "options": [
              {
                "letter": "A",
                "text": "It has asked residents to pay for park maintenance"
              },
              {
                "letter": "B",
                "text": "It has turned all its railway lines into parks"
              },
              {
                "letter": "C",
                "text": "It has banned the building of new car parks"
              },
              {
                "letter": "D",
                "text": "It has grown plants on many walls and rooftops"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p1-p5s2",
            "location": "Đoạn 5",
            "explain": "Đoạn 5 lấy Singapore làm ví dụ về việc đưa cây xanh lên tường và mái của nhiều tòa nhà (\"added plants to the walls and roofs of many buildings\"), khớp với đáp án D."
          },
          {
            "id": "t218-q9",
            "num": 9,
            "statement": "The word \"maintenance\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "upkeep"
              },
              {
                "letter": "B",
                "text": "construction"
              },
              {
                "letter": "C",
                "text": "main entrance"
              },
              {
                "letter": "D",
                "text": "rebuilding"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p1-p4s3",
            "location": "Đoạn 4",
            "explain": "Ở Đoạn 4, \"maintenance\" được minh họa bằng các việc tưới cây, cắt cỏ và dọn rác, tức công việc bảo dưỡng công viên, gần nghĩa nhất với \"upkeep\"."
          },
          {
            "id": "t218-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To describe Singapore's government and its environmental laws"
              },
              {
                "letter": "B",
                "text": "To criticise builders for destroying parks in poor areas"
              },
              {
                "letter": "C",
                "text": "To explain the value of green spaces in cities"
              },
              {
                "letter": "D",
                "text": "To persuade readers to move from cities to the countryside"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p1-p1s2",
            "location": "Đoạn 1",
            "explain": "Xuyên suốt từ Đoạn 1 đến Đoạn 5, tác giả lập luận rằng không gian xanh là yếu tố thiết yếu cho thành phố khỏe mạnh qua lợi ích về nhiệt độ, sức khỏe và cộng đồng, tức nhằm giải thích giá trị của không gian xanh đô thị."
          }
        ],
        "supportVocab": [
          {
            "word": "luxury",
            "meaning": "thứ xa xỉ"
          },
          {
            "word": "absorb",
            "meaning": "hấp thụ"
          },
          {
            "word": "surrounding",
            "meaning": "xung quanh"
          },
          {
            "word": "maintenance",
            "meaning": "việc bảo trì, duy tu"
          },
          {
            "word": "protest",
            "meaning": "phản đối, biểu tình"
          },
          {
            "word": "developer",
            "meaning": "nhà phát triển bất động sản"
          }
        ],
        "keywordTable": [
          {
            "q": "absorb",
            "p": "take in",
            "vi": "hấp thụ, thu vào",
            "ipa": "/əbˈzɔːrb/"
          },
          {
            "q": "maintenance",
            "p": "upkeep",
            "vi": "sự bảo trì, duy tu",
            "ipa": "/ˈmeɪntənəns/"
          },
          {
            "q": "release it later",
            "p": "release it slowly at night",
            "vi": "tỏa nhiệt ra chậm vào ban đêm",
            "ipa": "/rɪˈliːs/"
          },
          {
            "q": "small homes with little space",
            "p": "small apartments",
            "vi": "căn hộ nhỏ chật hẹp",
            "ipa": "/əˈpɑːrtmənt/"
          },
          {
            "q": "walls and rooftops",
            "p": "walls and roofs",
            "vi": "tường và mái nhà",
            "ipa": "/ruːf/"
          }
        ]
      },
      {
        "id": "t218-p2",
        "testId": "vstep-reading-04",
        "testNumber": "04",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "Plastic: A Useful Material with a Lasting Problem",
        "titleVi": "Nhựa: Vật liệu hữu ích đi kèm vấn đề kéo dài",
        "scanTerms": [
          "Arctic",
          "China",
          "2018",
          "2022",
          "Asia",
          "400"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t218-p2-p1s1",
                "en": "Few materials have transformed modern life as thoroughly as plastic.",
                "vi": "Ít vật liệu nào làm biến đổi đời sống hiện đại triệt để như nhựa."
              },
              {
                "id": "t218-p2-p1s2",
                "en": "Since mass production began in the mid-twentieth century, global output has risen from around two million tonnes a year to more than 400 million.",
                "vi": "Kể từ khi sản xuất hàng loạt bắt đầu vào giữa thế kỷ hai mươi, sản lượng toàn cầu đã tăng từ khoảng hai triệu tấn mỗi năm lên hơn 400 triệu tấn."
              },
              {
                "id": "t218-p2-p1s3",
                "en": "Its appeal is easy to understand: plastic is cheap, light, durable and can be moulded into almost any shape, qualities that have made it indispensable in packaging, medicine, construction and transport.",
                "vi": "Sức hấp dẫn của nó rất dễ hiểu: nhựa rẻ, nhẹ, bền và có thể đúc thành hầu như mọi hình dạng — những đặc tính giúp nó trở nên không thể thiếu trong đóng gói, y học, xây dựng và giao thông."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t218-p2-p2s1",
                "en": "Yet the very durability that makes plastic so useful also makes it difficult to dispose of.",
                "vi": "Thế nhưng chính độ bền giúp nhựa hữu ích đến vậy lại cũng khiến việc xử lý thải bỏ nó trở nên khó khăn."
              },
              {
                "id": "t218-p2-p2s2",
                "en": "Most conventional plastics do not biodegrade in any meaningful timeframe; instead, they gradually break into smaller and smaller fragments.",
                "vi": "Hầu hết các loại nhựa thông thường không phân hủy sinh học trong khoảng thời gian có ý nghĩa; thay vào đó, chúng dần vỡ thành những mảnh ngày càng nhỏ hơn."
              },
              {
                "id": "t218-p2-p2s3",
                "en": "Estimates suggest that only around nine percent of all plastic ever produced has been recycled, while the majority has accumulated in landfills or the natural environment.",
                "vi": "Các ước tính cho thấy chỉ khoảng chín phần trăm tổng lượng nhựa từng được sản xuất được tái chế, trong khi phần lớn đã tích tụ tại các bãi chôn lấp hoặc trong môi trường tự nhiên."
              },
              {
                "id": "t218-p2-p2s4",
                "en": "Millions of tonnes are thought to enter the oceans each year, where they can entangle or be swallowed by marine animals.",
                "vi": "Hàng triệu tấn được cho là trôi ra đại dương mỗi năm, nơi chúng có thể quấn mắc hoặc bị các loài động vật biển nuốt phải."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t218-p2-p3s1",
                "en": "Increasing attention has turned to microplastics, particles smaller than five millimetres.",
                "vi": "Sự chú ý ngày càng tăng đã hướng về vi nhựa, những hạt có kích thước nhỏ hơn năm milimét."
              },
              {
                "id": "t218-p2-p3s2",
                "en": "These have been detected almost everywhere scientists have looked, from deep ocean sediments and Arctic snow to drinking water and human blood.",
                "vi": "Chúng đã được phát hiện ở hầu như mọi nơi các nhà khoa học tìm kiếm, từ trầm tích đáy biển sâu và tuyết Bắc Cực cho đến nước uống và máu người."
              },
              {
                "id": "t218-p2-p3s3",
                "en": "Their effects on human health remain uncertain.",
                "vi": "Tác động của chúng lên sức khỏe con người vẫn chưa chắc chắn."
              },
              {
                "id": "t218-p2-p3s4",
                "en": "Laboratory studies suggest that some particles may cause inflammation or carry harmful chemicals, but researchers caution that measuring exposure accurately is difficult and that evidence of actual harm in people is still limited.",
                "vi": "Các nghiên cứu phòng thí nghiệm gợi ý một số hạt có thể gây viêm hoặc mang theo hóa chất độc hại, nhưng các nhà nghiên cứu cảnh báo việc đo lường chính xác mức độ phơi nhiễm rất khó và bằng chứng về tác hại thực tế ở người vẫn còn hạn chế."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t218-p2-p4s1",
                "en": "Recycling is often presented as the solution, but its capacity is more limited than many consumers assume.",
                "vi": "Tái chế thường được giới thiệu như giải pháp, nhưng năng lực của nó hạn chế hơn nhiều so với điều nhiều người tiêu dùng lầm tưởng."
              },
              {
                "id": "t218-p2-p4s2",
                "en": "Plastics come in many chemically distinct types, and mixing them, or contaminating them with food residue, can make recycling impractical.",
                "vi": "Nhựa có nhiều loại khác biệt về mặt hóa học, và việc trộn lẫn chúng hoặc làm nhiễm bẩn bởi cặn thức ăn có thể khiến việc tái chế trở nên bất khả thi trên thực tế."
              },
              {
                "id": "t218-p2-p4s3",
                "en": "Each time plastic is recycled, its quality typically declines, so most recycled material is turned into lower-value products rather than new packaging.",
                "vi": "Mỗi lần nhựa được tái chế, chất lượng của nó thường suy giảm, nên phần lớn vật liệu tái chế được biến thành các sản phẩm có giá trị thấp hơn thay vì bao bì mới."
              },
              {
                "id": "t218-p2-p4s4",
                "en": "For years, many wealthy countries also exported large quantities of plastic waste to Asia, until China restricted such imports in 2018.",
                "vi": "Trong nhiều năm, các nước giàu cũng xuất khẩu lượng lớn rác thải nhựa sang châu Á, cho đến khi Trung Quốc hạn chế hoạt động nhập khẩu này vào năm 2018."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t218-p2-p5s1",
                "en": "Alternatives exist but involve compromises of their own.",
                "vi": "Các lựa chọn thay thế có tồn tại nhưng cũng đi kèm những sự đánh đổi riêng."
              },
              {
                "id": "t218-p2-p5s2",
                "en": "So-called bioplastics, made from plant materials, are often promoted as environmentally friendly; however, many require industrial composting facilities to break down and may persist almost as long as conventional plastics if they end up in the sea.",
                "vi": "Cái gọi là nhựa sinh học, được làm từ nguyên liệu thực vật, thường được quảng bá là thân thiện môi trường; tuy nhiên, nhiều loại cần cơ sở ủ phân công nghiệp mới phân hủy được và có thể tồn tại gần như lâu ngang nhựa thông thường nếu trôi ra biển."
              },
              {
                "id": "t218-p2-p5s3",
                "en": "Paper and glass avoid some problems but can carry higher carbon footprints because of the energy needed to produce and transport them.",
                "vi": "Giấy và thủy tinh tránh được một số vấn đề nhưng có thể mang dấu chân carbon cao hơn do năng lượng cần thiết để sản xuất và vận chuyển chúng."
              },
              {
                "id": "t218-p2-p5s4",
                "en": "Simply swapping one material for another, it seems, may not be enough.",
                "vi": "Xem ra chỉ đơn thuần thay vật liệu này bằng vật liệu khác có lẽ là chưa đủ."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t218-p2-p6s1",
                "en": "Governments have begun to act.",
                "vi": "Các chính phủ đã bắt đầu hành động."
              },
              {
                "id": "t218-p2-p6s2",
                "en": "Many countries have banned or taxed single-use plastic bags, and some have extended bans to straws, cutlery and certain containers.",
                "vi": "Nhiều quốc gia đã cấm hoặc đánh thuế túi nhựa dùng một lần, và một số nước mở rộng lệnh cấm sang ống hút, dao dĩa nhựa và một vài loại hộp đựng."
              },
              {
                "id": "t218-p2-p6s3",
                "en": "Since 2022, negotiators from around the world have been working towards a global treaty on plastic pollution, but disagreements over whether to limit production, rather than focus only on waste, have slowed progress.",
                "vi": "Từ năm 2022, các nhà đàm phán trên khắp thế giới đã nỗ lực hướng tới một hiệp ước toàn cầu về ô nhiễm nhựa, nhưng bất đồng về việc liệu có nên giới hạn sản lượng hay chỉ tập trung vào rác thải đã làm chậm tiến trình."
              },
              {
                "id": "t218-p2-p6s4",
                "en": "Some oil-producing nations have strongly resisted production caps.",
                "vi": "Một số quốc gia sản xuất dầu mỏ đã phản đối mạnh mẽ việc áp trần sản lượng."
              },
              {
                "id": "t218-p2-p6s5",
                "en": "They argue that such measures would harm economic development.",
                "vi": "Họ lập luận rằng những biện pháp như vậy sẽ gây tổn hại cho phát triển kinh tế."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t218-p2-p7s1",
                "en": "Most experts agree that no single measure will solve the problem.",
                "vi": "Hầu hết các chuyên gia đồng ý rằng không một biện pháp đơn lẻ nào có thể giải quyết vấn đề."
              },
              {
                "id": "t218-p2-p7s2",
                "en": "Reducing unnecessary use, designing products that are easier to recycle and improving waste collection in countries that lack it are all likely to be part of any lasting solution.",
                "vi": "Giảm việc sử dụng không cần thiết, thiết kế sản phẩm dễ tái chế hơn và cải thiện thu gom rác tại những quốc gia còn thiếu đều có khả năng là một phần của bất kỳ giải pháp lâu dài nào."
              },
              {
                "id": "t218-p2-p7s3",
                "en": "The challenge lies not in abandoning plastic altogether, which would be neither possible nor desirable, but in using it far more carefully.",
                "vi": "Thách thức không nằm ở việc từ bỏ hoàn toàn nhựa — điều vừa bất khả thi vừa không đáng mong muốn — mà ở việc sử dụng nó cẩn trọng hơn nhiều."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t218-q11",
            "num": 11,
            "statement": "According to the passage, what has happened to most plastic ever produced?",
            "options": [
              {
                "letter": "A",
                "text": "It has built up in landfills or natural surroundings"
              },
              {
                "letter": "B",
                "text": "It has been swallowed by animals in the oceans"
              },
              {
                "letter": "C",
                "text": "It has been recycled into new packaging materials"
              },
              {
                "letter": "D",
                "text": "It has fully biodegraded within a few decades"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p2-p2s3",
            "location": "Đoạn 2",
            "explain": "Đoạn 2 cho biết chỉ khoảng 9% lượng nhựa từng sản xuất được tái chế, còn phần lớn đã tích tụ tại các bãi rác hoặc trong môi trường tự nhiên (\"accumulated in landfills or the natural environment\"), khớp với đáp án A."
          },
          {
            "id": "t218-q12",
            "num": 12,
            "statement": "The word \"indispensable\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "inexpensive"
              },
              {
                "letter": "B",
                "text": "disposable"
              },
              {
                "letter": "C",
                "text": "unbreakable"
              },
              {
                "letter": "D",
                "text": "essential"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p2-p1s3",
            "location": "Đoạn 1",
            "explain": "Trong câu ở Đoạn 1 (\"qualities that have made it indispensable in packaging, medicine...\"), \"indispensable\" có nghĩa là không thể thiếu, đồng nghĩa với \"essential\"."
          },
          {
            "id": "t218-q13",
            "num": 13,
            "statement": "What can be inferred from paragraph 3 about microplastics and human health?",
            "options": [
              {
                "letter": "A",
                "text": "Concern is reasonable, but conclusive evidence of harm is lacking"
              },
              {
                "letter": "B",
                "text": "They have been proven to cause serious illness in humans"
              },
              {
                "letter": "C",
                "text": "Inflammation in the body attracts microplastics into the blood"
              },
              {
                "letter": "D",
                "text": "They have been found in Arctic snow and drinking water"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t218-p2-p3s3",
            "location": "Đoạn 3",
            "explain": "Đoạn 3 nêu các nghiên cứu phòng thí nghiệm gợi ý vi nhựa có thể gây viêm hoặc mang chất độc, nhưng bằng chứng về tác hại thực tế ở người vẫn còn hạn chế (\"evidence of actual harm in people is still limited\"), cho thấy sự lo ngại là hợp lý nhưng chưa có bằng chứng kết luận chắc chắn."
          },
          {
            "id": "t218-q14",
            "num": 14,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Recycling can solve plastic pollution if consumers sort waste properly"
              },
              {
                "letter": "B",
                "text": "Plastic's usefulness creates complex problems requiring several combined responses"
              },
              {
                "letter": "C",
                "text": "Plastic should be completely replaced by paper and glass"
              },
              {
                "letter": "D",
                "text": "Microplastics are now the greatest threat to human health"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p2-p1s1",
            "location": "Đoạn 1",
            "explain": "Bài đọc trình bày sự hữu ích của nhựa (Đoạn 1), những vấn đề phức tạp từ rác thải, tái chế và vật liệu thay thế (Đoạn 2–5), rồi kết luận cần nhiều giải pháp kết hợp (Đoạn 6–7), khớp với đáp án B."
          },
          {
            "id": "t218-q15",
            "num": 15,
            "statement": "The word \"They\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "oil-producing nations"
              },
              {
                "letter": "B",
                "text": "negotiators"
              },
              {
                "letter": "C",
                "text": "single-use bags"
              },
              {
                "letter": "D",
                "text": "production caps"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t218-p2-p6s5",
            "location": "Đoạn 6",
            "explain": "Trong Đoạn 6, câu liền trước viết \"Some oil-producing nations have strongly resisted production caps\", nên đại từ \"They\" ở đầu câu sau quy chiếu về \"oil-producing nations\"."
          },
          {
            "id": "t218-q16",
            "num": 16,
            "statement": "According to the passage, why does most recycled plastic become low-value products?",
            "options": [
              {
                "letter": "A",
                "text": "Its quality usually falls each time it is recycled"
              },
              {
                "letter": "B",
                "text": "Consumers prefer to buy packaging made from new plastic"
              },
              {
                "letter": "C",
                "text": "China now refuses to buy any recycled plastic products"
              },
              {
                "letter": "D",
                "text": "Food residue makes recycled plastic unsafe for any use"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p2-p4s3",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 giải thích mỗi lần nhựa được tái chế, chất lượng của nó thường suy giảm (\"its quality typically declines\"), khiến phần lớn nhựa tái chế trở thành sản phẩm giá trị thấp hơn thay vì bao bì mới."
          },
          {
            "id": "t218-q17",
            "num": 17,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Plastic is used in medicine as well as packaging"
              },
              {
                "letter": "B",
                "text": "Microplastics have been found in human blood"
              },
              {
                "letter": "C",
                "text": "Some countries tax single-use plastic bags"
              },
              {
                "letter": "D",
                "text": "Plastic production has fallen steadily since 2020"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t218-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đoạn 1 chỉ nhắc sản lượng nhựa toàn cầu tăng từ khoảng 2 triệu lên hơn 400 triệu tấn, còn cả bài hoàn toàn không nói sản lượng nhựa giảm đều đặn từ năm 2020."
          },
          {
            "id": "t218-q18",
            "num": 18,
            "statement": "The word \"persist\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "decompose"
              },
              {
                "letter": "B",
                "text": "insist"
              },
              {
                "letter": "C",
                "text": "multiply"
              },
              {
                "letter": "D",
                "text": "continue to exist"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p2-p5s2",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5 (\"may persist almost as long as conventional plastics\"), \"persist\" mang nghĩa tiếp tục tồn tại lâu dài, gần nghĩa nhất với \"continue to exist\"."
          },
          {
            "id": "t218-q19",
            "num": 19,
            "statement": "According to the passage, what is a drawback of many bioplastics?",
            "options": [
              {
                "letter": "A",
                "text": "They are banned in most industrial composting facilities"
              },
              {
                "letter": "B",
                "text": "They produce more carbon than paper or glass"
              },
              {
                "letter": "C",
                "text": "They can last for years in seawater"
              },
              {
                "letter": "D",
                "text": "They cannot be made from any plant materials"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p2-p5s2",
            "location": "Đoạn 5",
            "explain": "Đoạn 5 chỉ ra nhược điểm của nhiều loại nhựa sinh học là cần cơ sở ủ phân công nghiệp và có thể tồn tại lâu gần bằng nhựa thông thường nếu trôi ra biển, tương ứng với đáp án C."
          },
          {
            "id": "t218-q20",
            "num": 20,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To examine plastic's problems and the difficulty of solving them"
              },
              {
                "letter": "B",
                "text": "To praise recycling as the most effective response to waste"
              },
              {
                "letter": "C",
                "text": "To argue that plastic should be banned in all industries"
              },
              {
                "letter": "D",
                "text": "To describe how plastic is manufactured from oil"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p2-p1s1",
            "location": "Đoạn 1",
            "explain": "Xuyên suốt bài viết, tác giả xem xét những hệ lụy của nhựa (tích tụ rác thải, vi nhựa) và lý do việc xử lý chúng (hạn chế tái chế, nhược điểm vật liệu thay thế, bất đồng chính sách) lại đầy thách thức."
          }
        ],
        "supportVocab": [
          {
            "word": "durable",
            "meaning": "bền, lâu hỏng"
          },
          {
            "word": "biodegrade",
            "meaning": "phân hủy sinh học"
          },
          {
            "word": "accumulated",
            "meaning": "tích tụ"
          },
          {
            "word": "entangle",
            "meaning": "làm vướng mắc, quấn vào"
          },
          {
            "word": "inflammation",
            "meaning": "tình trạng viêm"
          },
          {
            "word": "residue",
            "meaning": "cặn dư, phần còn sót lại"
          }
        ],
        "keywordTable": [
          {
            "q": "indispensable",
            "p": "essential",
            "vi": "không thể thiếu, thiết yếu",
            "ipa": "/ˌɪndɪˈspɛnsəbl/"
          },
          {
            "q": "persist",
            "p": "continue to exist",
            "vi": "tồn tại dai dẳng",
            "ipa": "/pərˈsɪst/"
          },
          {
            "q": "built up in landfills",
            "p": "accumulated in landfills",
            "vi": "tích tụ tại các bãi chôn lấp",
            "ipa": "/əˈkjuːmjəleɪtɪd/"
          },
          {
            "q": "quality usually falls",
            "p": "quality typically declines",
            "vi": "chất lượng thường suy giảm",
            "ipa": "/dɪˈklaɪnz/"
          },
          {
            "q": "in seawater",
            "p": "end up in the sea",
            "vi": "trong nước biển / trôi ra biển",
            "ipa": "/ˈsiːwɔːtər/"
          }
        ]
      },
      {
        "id": "t218-p3",
        "testId": "vstep-reading-04",
        "testNumber": "04",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "COVID-19: Lessons from a Pandemic",
        "titleVi": "COVID-19: Những bài học từ một đại dịch",
        "scanTerms": [
          "World Health Organization",
          "COVID-",
          "COVID",
          "March",
          "2020",
          "2023",
          "2025",
          "May",
          "RNA",
          "19"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t218-p3-p1s1",
                "en": "When the World Health Organization declared COVID-19 a pandemic in March 2020, few could have predicted the scale of the disruption that would follow.",
                "vi": "Khi Tổ chức Y tế Thế giới tuyên bố COVID-19 là đại dịch vào tháng 3 năm 2020, ít ai có thể dự đoán quy mô của sự gián đoạn sẽ xảy ra sau đó."
              },
              {
                "id": "t218-p3-p1s2",
                "en": "Within weeks, borders closed, schools shut and entire cities entered lockdown.",
                "vi": "Chỉ trong vài tuần, biên giới đóng cửa, trường học ngừng dạy và cả nhiều thành phố bước vào giai đoạn phong tỏa."
              },
              {
                "id": "t218-p3-p1s3",
                "en": "By the time the organisation ended its declaration of a global health emergency in May 2023, the virus had reshaped economies, health systems and daily life across the world.",
                "vi": "Tính đến thời điểm tổ chức này chấm dứt tuyên bố tình trạng khẩn cấp y tế toàn cầu vào tháng 5 năm 2023, vi-rút đã định hình lại các nền kinh tế, hệ thống y tế và đời sống thường nhật trên toàn thế giới."
              },
              {
                "id": "t218-p3-p1s4",
                "en": "Officially recorded deaths numbered in the millions, and estimates based on excess mortality suggest the true toll was considerably higher.",
                "vi": "Số ca tử vong được ghi nhận chính thức lên tới hàng triệu, và các ước tính dựa trên tỷ lệ tử vong vượt mức cho thấy con số thiệt hại thực tế cao hơn đáng kể."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t218-p3-p2s1",
                "en": "Among the most remarkable achievements of the period was the speed of vaccine development. [1]",
                "vi": "Trong số những thành tựu nổi bật nhất của giai đoạn này là tốc độ phát triển vắc-xin. [1]"
              },
              {
                "id": "t218-p3-p2s2",
                "en": "The first vaccines received emergency authorisation less than a year after the virus's genetic sequence was published, a process that has traditionally taken a decade or more. [2]",
                "vi": "Những loại vắc-xin đầu tiên được cấp phép khẩn cấp chưa đầy một năm sau khi trình tự gien của vi-rút được công bố — một quy trình vốn theo truyền thống mất cả thập kỷ hoặc lâu hơn. [2]"
              },
              {
                "id": "t218-p3-p2s3",
                "en": "This speed, however, did not come from nowhere. [3]",
                "vi": "Tuy nhiên, tốc độ này không tự nhiên mà có. [3]"
              },
              {
                "id": "t218-p3-p2s4",
                "en": "The messenger RNA technology behind several leading vaccines had been developed over decades of research that, for much of that time, attracted little attention or funding. [4]",
                "vi": "Công nghệ ARN thông tin đứng sau một số loại vắc-xin hàng đầu đã được phát triển qua nhiều thập kỷ nghiên cứu mà trong phần lớn thời gian đó ít thu hút được sự chú ý hay tài trợ. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t218-p3-p3s1",
                "en": "The distribution of those vaccines, by contrast, exposed deep inequalities.",
                "vi": "Ngược lại, việc phân phối những loại vắc-xin đó lại phơi bày những bất bình đẳng sâu sắc."
              },
              {
                "id": "t218-p3-p3s2",
                "en": "Wealthy countries secured large supplies early, in some cases ordering several times as many doses as their populations required, while many low-income countries waited months longer for their first shipments.",
                "vi": "Các nước giàu sớm thu mua được nguồn cung lớn, trong một số trường hợp đặt hàng số liều gấp nhiều lần nhu cầu dân số của họ, trong khi nhiều nước thu nhập thấp phải chờ thêm nhiều tháng mới nhận được những lô hàng đầu tiên."
              },
              {
                "id": "t218-p3-p3s3",
                "en": "An international initiative intended to ensure fair access delivered substantial numbers of doses but fell short of its early goals, hampered by export restrictions and the purchasing power of richer nations.",
                "vi": "Một sáng kiến quốc tế nhằm đảm bảo tiếp cận công bằng đã phân phối được số lượng liều đáng kể nhưng không đạt mục tiêu ban đầu do bị cản trở bởi các hạn chế xuất khẩu và sức mua của các quốc gia giàu hơn."
              },
              {
                "id": "t218-p3-p3s4",
                "en": "Some analysts argue that this imbalance not only cost lives but may also have prolonged the pandemic by giving the virus more opportunity to spread and mutate.",
                "vi": "Một số nhà phân tích lập luận rằng sự mất cân đối này không chỉ cướp đi nhiều sinh mạng mà còn có thể đã kéo dài đại dịch do tạo cho vi-rút thêm cơ hội lây lan và biến đổi."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t218-p3-p4s1",
                "en": "Public health measures provoked intense debate.",
                "vi": "Các biện pháp y tế công cộng đã gây ra tranh luận gay gắt."
              },
              {
                "id": "t218-p3-p4s2",
                "en": "Lockdowns and school closures probably slowed transmission at critical moments, particularly before vaccines were available, but they also carried substantial costs.",
                "vi": "Phong tỏa và đóng cửa trường học có lẽ đã làm chậm sự lây truyền vào những thời điểm then chốt, đặc biệt trước khi có vắc-xin, nhưng chúng cũng kéo theo những cái giá đáng kể."
              },
              {
                "id": "t218-p3-p4s3",
                "en": "Many studies have documented learning losses among children, especially those from disadvantaged backgrounds, as well as increases in reported anxiety and depression.",
                "vi": "Nhiều nghiên cứu đã ghi nhận sự hụt hẫng học tập ở trẻ em, nhất là các em có hoàn cảnh khó khăn, cũng như sự gia tăng các báo cáo về lo âu và trầm cảm."
              },
              {
                "id": "t218-p3-p4s4",
                "en": "Assessing whether particular measures were justified remains difficult, since outcomes depended heavily on timing and local conditions.",
                "vi": "Việc đánh giá liệu các biện pháp cụ thể có hợp lý hay không vẫn rất khó khăn, vì kết quả phụ thuộc nặng nề vào thời điểm và điều kiện địa phương."
              },
              {
                "id": "t218-p3-p4s5",
                "en": "Much also depended on public compliance, as they were only as effective as people's willingness to follow them.",
                "vi": "Phần lớn hiệu quả cũng phụ thuộc vào sự tuân thủ của công chúng, bởi chúng chỉ hiệu quả ngang mức sự sẵn lòng làm theo của người dân."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t218-p3-p5s1",
                "en": "For some individuals, the pandemic's effects have also outlasted the acute illness.",
                "vi": "Đối với một số cá nhân, ảnh hưởng của đại dịch cũng đã kéo dài vượt qua giai đoạn bệnh cấp tính."
              },
              {
                "id": "t218-p3-p5s2",
                "en": "A proportion of people infected, including some who were only mildly ill, report symptoms such as fatigue, breathlessness and difficulty concentrating that persist for months.",
                "vi": "Một tỷ lệ người từng nhiễm, kể cả những người chỉ mắc bệnh nhẹ, báo cáo các triệu chứng như mệt mỏi, khó thở và khó tập trung kéo dài nhiều tháng."
              },
              {
                "id": "t218-p3-p5s3",
                "en": "Estimates of how common this condition, often called long COVID, actually is vary widely, partly because definitions differ and many symptoms are not specific to the disease.",
                "vi": "Các ước tính về mức độ phổ biến thực sự của tình trạng này, thường gọi là COVID kéo dài, dao động rất rộng, một phần do định nghĩa khác nhau và nhiều triệu chứng không đặc hiệu riêng cho căn bệnh."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t218-p3-p6s1",
                "en": "Another lesson concerned information.",
                "vi": "Một bài học khác liên quan đến thông tin."
              },
              {
                "id": "t218-p3-p6s2",
                "en": "During the pandemic, false or misleading claims about the virus, treatments and vaccines spread rapidly online, sometimes faster than reliable guidance.",
                "vi": "Trong suốt đại dịch, những tuyên bố sai lệch hoặc gây hiểu lầm về vi-rút, phương pháp điều trị và vắc-xin lan truyền nhanh chóng trên mạng, đôi khi còn nhanh hơn hướng dẫn đáng tin cậy."
              },
              {
                "id": "t218-p3-p6s3",
                "en": "Public trust in health authorities varied markedly between countries and appears to have influenced how willingly people accepted vaccination and other measures.",
                "vi": "Niềm tin của công chúng vào cơ quan y tế khác biệt rõ rệt giữa các quốc gia và dường như đã ảnh hưởng tới mức độ sẵn lòng tiêm chủng và chấp nhận các biện pháp khác của người dân."
              },
              {
                "id": "t218-p3-p6s4",
                "en": "Rebuilding that trust, many experts argue, is as important to preparedness as stockpiling equipment.",
                "vi": "Nhiều chuyên gia cho rằng việc gây dựng lại niềm tin đó cũng quan trọng đối với sự chuẩn bị ứng phó ngang với việc dự trữ trang thiết bị."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t218-p3-p7s1",
                "en": "In 2025, member states of the World Health Organization adopted an agreement intended to improve cooperation in future pandemics.",
                "vi": "Năm 2025, các quốc gia thành viên của Tổ chức Y tế Thế giới đã thông qua một thỏa thuận nhằm cải thiện sự hợp tác trong các đại dịch tương lai."
              },
              {
                "id": "t218-p3-p7s2",
                "en": "Whether such commitments will hold under the pressure of a real emergency remains to be seen.",
                "vi": "Liệu những cam kết như vậy có đứng vững trước sức ép của một tình huống khẩn cấp thực sự hay không vẫn còn phải chờ xem."
              },
              {
                "id": "t218-p3-p7s3",
                "en": "What COVID-19 demonstrated, above all, is that scientific capacity alone is not enough: how quickly and fairly its benefits reach people may matter just as much.",
                "vi": "Điều mà COVID-19 chứng minh, trên hết, là năng lực khoa học đơn thuần không đủ: thành quả của nó đến với người dân nhanh chóng và công bằng ra sao có thể cũng quan trọng tương đương."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t218-q21",
            "num": 21,
            "statement": "According to the passage, what do estimates based on excess mortality suggest?",
            "options": [
              {
                "letter": "A",
                "text": "Most deaths occurred after the emergency declaration had ended"
              },
              {
                "letter": "B",
                "text": "Official death counts exaggerated the real impact of the virus"
              },
              {
                "letter": "C",
                "text": "Lockdowns caused more deaths than the virus itself did"
              },
              {
                "letter": "D",
                "text": "The real death toll exceeded officially recorded figures"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t218-p3-p1s4",
            "location": "Đoạn 1",
            "explain": "Đoạn 1 nêu số ca tử vong ghi nhận chính thức ở mức hàng triệu, còn ước tính dựa trên tỷ lệ tử vong vượt mức cho thấy con số thực tế cao hơn đáng kể (\"true toll was considerably higher\"), khớp với đáp án D."
          },
          {
            "id": "t218-q22",
            "num": 22,
            "statement": "The word \"hampered\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "funded"
              },
              {
                "letter": "B",
                "text": "hindered"
              },
              {
                "letter": "C",
                "text": "stopped completely"
              },
              {
                "letter": "D",
                "text": "packed"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p3-p3s3",
            "location": "Đoạn 3",
            "explain": "Trong Đoạn 3 (\"hampered by export restrictions and the purchasing power...\"), \"hampered\" có nghĩa là bị cản trở hoặc gây trở ngại, đồng nghĩa với \"hindered\"."
          },
          {
            "id": "t218-q23",
            "num": 23,
            "statement": "What can be inferred from paragraph 2 about the rapid development of vaccines?",
            "options": [
              {
                "letter": "A",
                "text": "It proves vaccines can now always be made within a year"
              },
              {
                "letter": "B",
                "text": "Faster approval was what made mRNA research receive more funding"
              },
              {
                "letter": "C",
                "text": "The first vaccines were authorised less than a year later"
              },
              {
                "letter": "D",
                "text": "It depended heavily on earlier research that was long overlooked"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t218-p3-p2s4",
            "location": "Đoạn 2",
            "explain": "Đoạn 2 giải thích tốc độ phát triển vắc-xin nhanh nhờ công nghệ mRNA đã được nghiên cứu hàng thập kỷ dù phần lớn thời gian ít nhận được sự chú ý hay tài trợ (\"attracted little attention or funding\"), suy ra nó phụ thuộc nhiều vào nghiên cứu trước đó từng bị xem nhẹ."
          },
          {
            "id": "t218-q24",
            "num": 24,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "The pandemic showed science's strengths but also gaps in fairness and trust"
              },
              {
                "letter": "B",
                "text": "Long COVID has become the pandemic's most serious lasting consequence"
              },
              {
                "letter": "C",
                "text": "Vaccine development was too rapid to be considered safe"
              },
              {
                "letter": "D",
                "text": "Lockdowns were the most effective response to the COVID-19 pandemic"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t218-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Bài đọc ghi nhận thành tựu khoa học phát triển vắc-xin nhanh chóng (Đoạn 2), nhưng nhấn mạnh các lỗ hổng về phân phối công bằng và niềm tin công chúng (Đoạn 3, 6, 7), khớp với đáp án A."
          },
          {
            "id": "t218-q25",
            "num": 25,
            "statement": "The word \"they\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "outcomes"
              },
              {
                "letter": "B",
                "text": "local conditions"
              },
              {
                "letter": "C",
                "text": "particular measures"
              },
              {
                "letter": "D",
                "text": "learning losses"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t218-p3-p4s2",
            "location": "Đoạn 4",
            "explain": "Trong Đoạn 4, câu ngay trước bàn về \"particular measures\", nên đại từ \"they\" ở câu kế tiếp (\"they were only as effective as people's willingness to follow them\") quy chiếu về các biện pháp cụ thể này."
          },
          {
            "id": "t218-q26",
            "num": 26,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'Two of the scientists behind that work were later awarded a Nobel Prize for their contribution.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t218-p3-p2s4",
            "location": "Đoạn 2",
            "explain": "Câu cần chèn nhắc đến hai nhà khoa học đứng sau công trình đó (\"behind that work\") về sau được trao giải Nobel, nối tiếp trực tiếp câu cuối Đoạn 2 về hàng thập kỷ nghiên cứu công nghệ mRNA tại vị trí [4]."
          },
          {
            "id": "t218-q27",
            "num": 27,
            "statement": "According to the passage, why did the international initiative fall short of its goals?",
            "options": [
              {
                "letter": "A",
                "text": "Export limits and richer nations' buying power held it back"
              },
              {
                "letter": "B",
                "text": "It ordered several times more doses than were needed"
              },
              {
                "letter": "C",
                "text": "The vaccines it delivered were less effective than others"
              },
              {
                "letter": "D",
                "text": "Low-income countries refused to accept the vaccines it offered"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p3-p3s3",
            "location": "Đoạn 3",
            "explain": "Đoạn 3 cho biết sáng kiến quốc tế không đạt mục tiêu ban đầu vì bị kìm hãm bởi các hạn chế xuất khẩu và sức mua của những nước giàu có (\"export restrictions and the purchasing power of richer nations\"), đúng với đáp án A."
          },
          {
            "id": "t218-q28",
            "num": 28,
            "statement": "The word \"outlasted\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "got worse"
              },
              {
                "letter": "B",
                "text": "continued beyond"
              },
              {
                "letter": "C",
                "text": "outrun"
              },
              {
                "letter": "D",
                "text": "replaced"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p3-p5s1",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5 (\"the pandemic's effects have also outlasted the acute illness\"), \"outlasted\" có nghĩa là kéo dài vượt qua giai đoạn bệnh cấp tính, đồng nghĩa với \"continued beyond\"."
          },
          {
            "id": "t218-q29",
            "num": 29,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Children from disadvantaged backgrounds experienced learning losses"
              },
              {
                "letter": "B",
                "text": "Some wealthy countries ordered more doses than they needed"
              },
              {
                "letter": "C",
                "text": "Masks were proven to be the most effective protective measure"
              },
              {
                "letter": "D",
                "text": "False claims about vaccines sometimes spread faster than reliable advice"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t218-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Bài đọc nhắc tới đóng cửa biên giới, phong tỏa, đóng cửa trường học, vắc-xin và thông tin sai lệch, nhưng hoàn toàn không đề cập việc khẩu trang được chứng minh là biện pháp bảo vệ hiệu quả nhất."
          },
          {
            "id": "t218-q30",
            "num": 30,
            "statement": "What is the writer's overall attitude towards the world's response to COVID-19?",
            "options": [
              {
                "letter": "A",
                "text": "Appreciative of scientific success but concerned about unequal benefits"
              },
              {
                "letter": "B",
                "text": "Entirely positive, since vaccines ended the pandemic quickly"
              },
              {
                "letter": "C",
                "text": "Strongly critical of all public health measures taken"
              },
              {
                "letter": "D",
                "text": "Indifferent to questions of fairness between countries"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t218-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Xuyên suốt bài và đặc biệt ở Đoạn 7, tác giả trân trọng thành công khoa học nhưng quan ngại về việc tiếp cận thiếu công bằng và tầm quan trọng của niềm tin cộng đồng, tương ứng với đáp án A."
          }
        ],
        "supportVocab": [
          {
            "word": "disruption",
            "meaning": "sự gián đoạn, xáo trộn"
          },
          {
            "word": "authorisation",
            "meaning": "sự cấp phép, phê duyệt"
          },
          {
            "word": "inequality",
            "meaning": "sự bất bình đẳng"
          },
          {
            "word": "mutate",
            "meaning": "biến đổi, đột biến"
          },
          {
            "word": "transmission",
            "meaning": "sự lây truyền"
          },
          {
            "word": "preparedness",
            "meaning": "sự sẵn sàng ứng phó"
          }
        ],
        "keywordTable": [
          {
            "q": "hampered",
            "p": "hindered",
            "vi": "bị cản trở, kìm hãm",
            "ipa": "/ˈhæmpərd/"
          },
          {
            "q": "outlasted",
            "p": "continued beyond",
            "vi": "kéo dài lâu hơn, vượt qua",
            "ipa": "/ˌaʊtˈlɑːstɪd/"
          },
          {
            "q": "real death toll exceeded officially recorded figures",
            "p": "true toll was considerably higher",
            "vi": "số tử vong thực tế cao hơn thống kê chính thức",
            "ipa": "/təʊl/"
          },
          {
            "q": "long overlooked",
            "p": "attracted little attention or funding",
            "vi": "bị bỏ qua trong thời gian dài",
            "ipa": "/ˌəʊvərˈlʊkt/"
          },
          {
            "q": "export limits and richer nations' buying power",
            "p": "export restrictions and the purchasing power of richer nations",
            "vi": "hạn chế xuất khẩu và sức mua của nước giàu",
            "ipa": "/ˈpɜːrtʃəsɪŋ/"
          }
        ]
      },
      {
        "id": "t218-p4",
        "testId": "vstep-reading-04",
        "testNumber": "04",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Agarwood: The Price of a Precious Scent",
        "titleVi": "Trầm hương: Cái giá của một mùi hương quý hiếm",
        "scanTerms": [
          "Southeast Asia",
          "Middle East",
          "Vietnamese",
          "Aquilaria",
          "East Asia",
          "Indonesia",
          "Khánh Hòa",
          "Malaysia",
          "Vietnam",
          "Arabic",
          "South",
          "2004"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t218-p4-p1s1",
                "en": "Few natural products command prices as extraordinary as agarwood.",
                "vi": "Hiếm có sản phẩm tự nhiên nào đạt được mức giá phi thường như trầm hương."
              },
              {
                "id": "t218-p4-p1s2",
                "en": "Known in Arabic as oud and in Vietnamese as trầm hương, this dark, fragrant wood has been burned as incense, distilled into perfume and used in traditional medicine for well over a thousand years.",
                "vi": "Được gọi trong tiếng Ả Rập là oud và trong tiếng Việt là trầm hương, loại gỗ sẫm màu thơm ngát này đã được đốt làm hương, chưng cất thành nước hoa và dùng trong y học cổ truyền suốt hơn một nghìn năm."
              },
              {
                "id": "t218-p4-p1s3",
                "en": "The finest grades have reportedly sold for more than their weight in gold, and demand, particularly from the Middle East and East Asia, shows little sign of declining.",
                "vi": "Những loại thượng hạng được cho là đã bán với giá cao hơn cả trọng lượng tương ứng bằng vàng, và nhu cầu — đặc biệt từ Trung Đông và Đông Á — chưa có dấu hiệu sụt giảm."
              },
              {
                "id": "t218-p4-p1s4",
                "en": "In Vietnam, the coastal province of Khánh Hòa has long been associated with some of the highest grades.",
                "vi": "Tại Việt Nam, tỉnh ven biển Khánh Hòa từ lâu đã gắn liền với một số loại trầm hương chất lượng cao nhất."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t218-p4-p2s1",
                "en": "Paradoxically, the substance that gives agarwood its value is the product of injury.",
                "vi": "Nghịch lý thay, chất tạo nên giá trị cho trầm hương lại là sản phẩm của tổn thương."
              },
              {
                "id": "t218-p4-p2s2",
                "en": "It forms in the heartwood of trees belonging mainly to the genus Aquilaria, native to South and Southeast Asia.",
                "vi": "Nó hình thành trong lõi gỗ của các loài cây chủ yếu thuộc chi Aquilaria (dó bầu), bản địa ở Nam Á và Đông Nam Á."
              },
              {
                "id": "t218-p4-p2s3",
                "en": "A healthy tree contains none of the prized material.",
                "vi": "Một cây khỏe mạnh không hề chứa thứ nguyên liệu quý giá này."
              },
              {
                "id": "t218-p4-p2s4",
                "en": "Only when the tree is wounded, whether by lightning, insects or fungal infection, does it begin to produce a dark, aromatic resin as a defence, gradually saturating the surrounding wood.",
                "vi": "Chỉ khi cây bị thương, dù bởi sét đánh, côn trùng hay nhiễm nấm, nó mới bắt đầu tiết ra một loại nhựa sẫm màu có mùi thơm để tự vệ, dần dần thấm đẫm phần gỗ xung quanh."
              },
              {
                "id": "t218-p4-p2s5",
                "en": "The process can take years or even decades, and it occurs naturally in only a small proportion of wild trees.",
                "vi": "Quá trình này có thể mất nhiều năm hoặc thậm chí hàng thập kỷ, và chỉ xảy ra tự nhiên ở một tỷ lệ nhỏ cây mọc hoang."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t218-p4-p3s1",
                "en": "This unpredictability has had serious consequences.",
                "vi": "Tính khó đoán định này đã dẫn đến những hệ quả nghiêm trọng."
              },
              {
                "id": "t218-p4-p3s2",
                "en": "Because harvesters cannot easily tell from the outside whether a tree contains resin, many trees have historically been cut down in the hope of finding it, with a large proportion yielding little or nothing.",
                "vi": "Do người thu hái không dễ nhận biết từ bên ngoài xem cây có chứa nhựa hay không, nhiều cây trong lịch sử đã bị đốn hạ với hy vọng tìm thấy nhựa, trong đó tỷ lệ lớn chẳng cho thu hoạch bao nhiêu hoặc không có gì."
              },
              {
                "id": "t218-p4-p3s3",
                "en": "Combined with rising demand, such practices have led to severe declines in wild populations across much of the trees' range.",
                "vi": "Cộng hưởng với nhu cầu gia tăng, những cách làm như vậy đã khiến quần thể tự nhiên suy giảm nghiêm trọng trên phần lớn vùng phân bố của loài cây."
              },
              {
                "id": "t218-p4-p3s4",
                "en": "Since 2004, all species of Aquilaria have been listed under an international convention regulating trade in endangered species, requiring permits for export, though illegal harvesting reportedly continues in some areas.",
                "vi": "Từ năm 2004, mọi loài thuộc chi Aquilaria đều được đưa vào danh mục của một công ước quốc tế kiểm soát buôn bán các loài nguy cấp, yêu cầu giấy phép xuất khẩu, dù việc khai thác trái phép được báo cáo vẫn tiếp diễn ở một số khu vực."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t218-p4-p4s1",
                "en": "Cultivation has emerged as the most promising response.",
                "vi": "Việc gây trồng đã nổi lên như giải pháp triển vọng nhất."
              },
              {
                "id": "t218-p4-p4s2",
                "en": "Plantations of Aquilaria have expanded considerably in countries such as Vietnam, Indonesia and Malaysia, and growers have developed techniques to trigger resin formation deliberately, for example by drilling holes in the trunk or introducing fungi or chemical agents.",
                "vi": "Các đồn điền trồng cây dó bầu đã mở rộng đáng kể ở những nước như Việt Nam, Indonesia và Malaysia, và người trồng đã phát triển các kỹ thuật chủ động kích thích tạo nhựa, chẳng hạn bằng cách khoan lỗ vào thân cây hoặc đưa nấm hay tác nhân hóa học vào."
              },
              {
                "id": "t218-p4-p4s3",
                "en": "Such methods can produce resin within a few years rather than decades, offering farmers a source of income and potentially reducing pressure on wild trees.",
                "vi": "Những phương pháp như vậy có thể tạo nhựa trong vòng vài năm thay vì hàng thập kỷ, mang lại nguồn thu nhập cho nông dân và có khả năng giảm áp lực lên cây tự nhiên."
              },
              {
                "id": "t218-p4-p4s4",
                "en": "Some farmers now grow the trees alongside other crops.",
                "vi": "Một số nông dân hiện nay trồng loại cây này xen canh cùng các cây trồng khác."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t218-p4-p5s1",
                "en": "Whether cultivated agarwood can fully substitute for the wild product, however, is disputed.",
                "vi": "Tuy nhiên, liệu trầm hương trồng nhân tạo có thể thay thế hoàn toàn sản phẩm tự nhiên hay không vẫn còn gây tranh cãi."
              },
              {
                "id": "t218-p4-p5s2",
                "en": "Many traders and connoisseurs insist that resin formed slowly over decades develops a complexity of scent that induced resin cannot match, and wild agarwood continues to command a substantial price premium.",
                "vi": "Nhiều thương lái và người sành sỏi khẳng định rằng nhựa hình thành chậm rãi qua nhiều thập kỷ phát triển được độ phức hợp hương thơm mà nhựa kích thích nhân tạo không thể sánh bằng, và trầm hương tự nhiên tiếp tục bán được với mức chênh lệch giá đáng kể."
              },
              {
                "id": "t218-p4-p5s3",
                "en": "As long as this remains the case, the incentive to search for and illegally harvest the remaining wild trees may persist even as plantations flourish.",
                "vi": "Chừng nào điều này còn đúng, động cơ tìm kiếm và khai thác trái phép những cây tự nhiên còn sót lại có thể vẫn tồn tại ngay cả khi các đồn điền phát triển mạnh."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t218-p4-p6s1",
                "en": "Verification presents a further difficulty.",
                "vi": "Việc kiểm định đặt ra thêm một khó khăn nữa."
              },
              {
                "id": "t218-p4-p6s2",
                "en": "Distinguishing high-grade natural agarwood from cultivated, treated or even counterfeit products can be challenging, since wood may be soaked in oils or dyed to imitate genuine resin.",
                "vi": "Phân biệt trầm hương tự nhiên cao cấp với sản phẩm trồng nhân tạo, đã qua xử lý hoặc thậm chí hàng giả có thể rất thách thức, bởi gỗ có thể bị ngâm dầu hoặc nhuộm màu để bắt chước nhựa thật."
              },
              {
                "id": "t218-p4-p6s3",
                "en": "Scientists have explored chemical analysis to identify the origin and quality of samples, but such techniques are not yet widely used at the point of sale, leaving buyers dependent largely on the reputation of sellers.",
                "vi": "Các nhà khoa học đã tìm hiểu phân tích hóa học nhằm xác định nguồn gốc và chất lượng mẫu vật, nhưng các kỹ thuật như vậy vẫn chưa được sử dụng rộng rãi tại điểm bán, khiến người mua phần lớn phải phụ thuộc vào uy tín của người bán."
              },
              {
                "id": "t218-p4-p6s4",
                "en": "Grading itself is partly subjective, relying on colour, density and the judgement of experienced traders.",
                "vi": "Bản thân việc phân hạng cũng mang phần chủ quan, dựa trên màu sắc, độ đặc và đánh giá của các thương lái giàu kinh nghiệm."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t218-p4-p7s1",
                "en": "The story of agarwood thus illustrates a broader tension in the trade of rare natural products.",
                "vi": "Câu chuyện của trầm hương qua đó minh họa một giằng co rộng lớn hơn trong hoạt động buôn bán các sản phẩm tự nhiên quý hiếm."
              },
              {
                "id": "t218-p4-p7s2",
                "en": "Cultivation can relieve pressure on wild species, but only if markets accept the cultivated alternative and regulators can reliably distinguish it from illegally harvested material.",
                "vi": "Việc gây trồng có thể giảm bớt áp lực lên loài hoang dã, nhưng chỉ khi thị trường chấp nhận sản phẩm trồng thay thế và cơ quan quản lý có thể phân biệt đáng tin cậy nó với nguồn khai thác trái phép."
              },
              {
                "id": "t218-p4-p7s3",
                "en": "Without both conditions, the very scarcity that makes wild agarwood so valuable may continue to drive it towards extinction.",
                "vi": "Nếu thiếu cả hai điều kiện đó, chính sự khan hiếm làm cho trầm hương tự nhiên đắt giá đến vậy có thể sẽ tiếp tục đẩy loài cây này tới bờ vực tuyệt chủng."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t218-q31",
            "num": 31,
            "statement": "According to the passage, how does agarwood resin form?",
            "options": [
              {
                "letter": "A",
                "text": "Fungi produce the resin themselves inside the tree's leaves"
              },
              {
                "letter": "B",
                "text": "It builds up naturally in every Aquilaria tree as it ages"
              },
              {
                "letter": "C",
                "text": "It develops only in trees struck by lightning"
              },
              {
                "letter": "D",
                "text": "The tree produces it defensively after being damaged in some way"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Đoạn 2 giải thích cây khỏe mạnh không có trầm, chỉ khi bị thương do sét đánh, côn trùng hay nấm thì cây mới tiết ra nhựa thơm để tự vệ (\"produce a dark, aromatic resin as a defence\"), khớp với đáp án D."
          },
          {
            "id": "t218-q32",
            "num": 32,
            "statement": "The word \"command\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "reduce"
              },
              {
                "letter": "B",
                "text": "fetch"
              },
              {
                "letter": "C",
                "text": "order"
              },
              {
                "letter": "D",
                "text": "guarantee"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p4-p1s1",
            "location": "Đoạn 1",
            "explain": "Trong cụm \"command prices as extraordinary as agarwood\" ở Đoạn 1, \"command\" mang nghĩa bán được hoặc thu về mức giá cao phi thường, đồng nghĩa với \"fetch\"."
          },
          {
            "id": "t218-q33",
            "num": 33,
            "statement": "What can be inferred from paragraph 3 about traditional harvesting?",
            "options": [
              {
                "letter": "A",
                "text": "Export permits caused harvesters to cut down more trees"
              },
              {
                "letter": "B",
                "text": "It was wasteful because resin-free trees were often felled too"
              },
              {
                "letter": "C",
                "text": "It completely wiped out wild Aquilaria trees across Asia"
              },
              {
                "letter": "D",
                "text": "All Aquilaria species have been listed since 2004"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t218-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đoạn 3 nêu do không thể nhìn ngoài vỏ để biết cây có nhựa hay không, nhiều cây đã bị đốn hạ nhưng phần lớn chẳng có gì hoặc rất ít nhựa—suy ra cách thu hái truyền thống rất lãng phí vì cả cây không có nhựa cũng bị chặt."
          },
          {
            "id": "t218-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Agarwood has been used in medicine for over a thousand years"
              },
              {
                "letter": "B",
                "text": "Wild agarwood smells exactly the same as cultivated agarwood"
              },
              {
                "letter": "C",
                "text": "Agarwood's value endangers wild trees; cultivation helps only conditionally"
              },
              {
                "letter": "D",
                "text": "Plantations have now completely solved the agarwood supply problem"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p4-p2s1",
            "location": "Đoạn 2",
            "explain": "Bài đọc chỉ ra giá trị cao đe dọa cây tự nhiên (Đoạn 1–3) và việc trồng nhân tạo chỉ giúp giảm áp lực nếu thỏa mãn điều kiện thị trường chấp nhận và cơ quan chức năng kiểm định được (Đoạn 4–7), khớp với đáp án C."
          },
          {
            "id": "t218-q35",
            "num": 35,
            "statement": "The word \"this\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "the price premium"
              },
              {
                "letter": "B",
                "text": "complexity of scent"
              },
              {
                "letter": "C",
                "text": "induced resin"
              },
              {
                "letter": "D",
                "text": "the wild product"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t218-p4-p5s3",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5, câu ngay trước kết thúc bằng việc trầm hương tự nhiên tiếp tục giữ mức chênh lệch giá lớn (\"command a substantial price premium\"), nên \"this\" ở câu sau quy chiếu về mức chênh lệch giá đó."
          },
          {
            "id": "t218-q36",
            "num": 36,
            "statement": "According to the passage, what advantage do induced-resin techniques offer?",
            "options": [
              {
                "letter": "A",
                "text": "They shorten the time resin takes to form"
              },
              {
                "letter": "B",
                "text": "They allow harvesters to identify wild trees containing resin"
              },
              {
                "letter": "C",
                "text": "They produce resin identical in scent to wild agarwood"
              },
              {
                "letter": "D",
                "text": "They remove the need for any international export permits"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p4-p4s2",
            "location": "Đoạn 4",
            "explain": "Đoạn 4 cho biết các kỹ thuật kích thích tạo nhựa nhân tạo có thể tạo nhựa trong vài năm thay vì hàng thập kỷ (\"within a few years rather than decades\"), tức rút ngắn thời gian hình thành nhựa."
          },
          {
            "id": "t218-q37",
            "num": 37,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Some trees are drilled to encourage resin to form"
              },
              {
                "letter": "B",
                "text": "Agarwood oil is commonly used to treat skin infections"
              },
              {
                "letter": "C",
                "text": "Demand for agarwood is strong in the Middle East"
              },
              {
                "letter": "D",
                "text": "Wood is sometimes soaked in oils to imitate real resin"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t218-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đoạn 1 chỉ nói chung trầm hương dùng đốt hương, làm nước hoa và trong y học cổ truyền, hoàn toàn không đề cập tinh dầu trầm hương thường dùng chữa nhiễm trùng da."
          },
          {
            "id": "t218-q38",
            "num": 38,
            "statement": "The word \"connoisseurs\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "conspirators"
              },
              {
                "letter": "B",
                "text": "wealthy buyers"
              },
              {
                "letter": "C",
                "text": "expert enthusiasts"
              },
              {
                "letter": "D",
                "text": "plantation owners"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t218-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Trong Đoạn 5 (\"Many traders and connoisseurs insist...\"), \"connoisseurs\" dùng để chỉ những người am hiểu sành sỏi về trầm hương, gần nghĩa nhất với \"expert enthusiasts\"."
          },
          {
            "id": "t218-q39",
            "num": 39,
            "statement": "According to the passage, why must buyers often rely on sellers' reputations?",
            "options": [
              {
                "letter": "A",
                "text": "Genuine agarwood is always cheaper than counterfeit products"
              },
              {
                "letter": "B",
                "text": "Regulations forbid buyers from testing agarwood themselves"
              },
              {
                "letter": "C",
                "text": "Chemical analysis has proved unable to identify agarwood's origin"
              },
              {
                "letter": "D",
                "text": "Testing methods are rarely available where agarwood is sold"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p4-p6s3",
            "location": "Đoạn 6",
            "explain": "Đoạn 6 giải thích các phương pháp phân tích hóa học chưa được dùng rộng rãi tại điểm bán (\"not yet widely used at the point of sale\"), khiến người mua chủ yếu phải tin vào uy tín của người bán."
          },
          {
            "id": "t218-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By explaining agarwood's origins, threats and the conditions for conservation"
              },
              {
                "letter": "B",
                "text": "By comparing agarwood prices across several Asian countries"
              },
              {
                "letter": "C",
                "text": "By praising plantations as the complete answer to overharvesting"
              },
              {
                "letter": "D",
                "text": "By describing agarwood's religious uses in different cultures"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t218-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Tác giả triển khai bài viết theo mạch: giải thích nguồn gốc và giá trị trầm hương (Đoạn 1–2), các mối đe dọa với cây hoang dã (Đoạn 3) và những điều kiện cần thiết để việc gây trồng góp phần bảo tồn (Đoạn 4–7)."
          }
        ],
        "supportVocab": [
          {
            "word": "fragrant",
            "meaning": "thơm ngát"
          },
          {
            "word": "saturating",
            "meaning": "thấm đẫm, bão hòa"
          },
          {
            "word": "unpredictability",
            "meaning": "tính khó đoán định"
          },
          {
            "word": "cultivation",
            "meaning": "việc trồng trọt, gây trồng"
          },
          {
            "word": "counterfeit",
            "meaning": "giả mạo, làm giả"
          },
          {
            "word": "scarcity",
            "meaning": "sự khan hiếm"
          }
        ],
        "keywordTable": [
          {
            "q": "command",
            "p": "fetch",
            "vi": "đạt được mức giá, bán được giá",
            "ipa": "/kəˈmɑːnd/"
          },
          {
            "q": "connoisseurs",
            "p": "expert enthusiasts",
            "vi": "người sành sỏi, giới mộ điệu",
            "ipa": "/ˌkɒnəˈsɜːrz/"
          },
          {
            "q": "produces it defensively",
            "p": "produce a dark, aromatic resin as a defence",
            "vi": "tiết nhựa thơm để tự vệ",
            "ipa": "/ˈrɛzɪn/"
          },
          {
            "q": "shorten the time resin takes to form",
            "p": "produce resin within a few years rather than decades",
            "vi": "rút ngắn thời gian tạo nhựa",
            "ipa": "/ˈdɛkeɪdz/"
          },
          {
            "q": "rarely available where agarwood is sold",
            "p": "not yet widely used at the point of sale",
            "vi": "chưa phổ biến tại nơi bán",
            "ipa": "/əˈveɪləbl/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-05",
    "testNumber": "05",
    "title": "Đề VSTEP Reading 05",
    "sourceFile": "vstep-owl-de-reading-219.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t219-p1",
        "testId": "vstep-reading-05",
        "testNumber": "05",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Mathematics in Everyday Life",
        "titleVi": "Toán học trong đời sống hằng ngày",
        "scanTerms": [
          "67"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t219-p1-p1s1",
                "en": "Many students ask the same question in maths lessons: \"When will I ever use this?\"",
                "vi": "Nhiều học sinh đặt cùng một câu hỏi trong giờ học toán: \"Em sẽ dùng kiến thức này vào lúc nào?\""
              },
              {
                "id": "t219-p1-p1s2",
                "en": "For some, mathematics seems like a collection of rules and formulas that have little to do with real life.",
                "vi": "Với một số em, toán học dường như chỉ là tập hợp các quy tắc và công thức ít liên quan đến đời thực."
              },
              {
                "id": "t219-p1-p1s3",
                "en": "However, mathematics is all around us, and we use it every day, often without noticing.",
                "vi": "Tuy nhiên, toán học hiện diện ở khắp mọi nơi quanh ta, và chúng ta sử dụng nó mỗi ngày, thường mà không hề nhận ra."
              },
              {
                "id": "t219-p1-p1s4",
                "en": "In fact, many of the decisions we make each day, from buying food to planning our time, depend on simple calculations.",
                "vi": "Thực tế, nhiều quyết định chúng ta đưa ra hằng ngày, từ việc mua thực phẩm đến sắp xếp thời gian, đều dựa vào những phép tính đơn giản."
              },
              {
                "id": "t219-p1-p1s5",
                "en": "Understanding these connections can make maths feel much more meaningful.",
                "vi": "Hiểu được những mối liên hệ này có thể giúp môn toán trở nên ý nghĩa hơn nhiều."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t219-p1-p2s1",
                "en": "Shopping is a good example.",
                "vi": "Việc mua sắm là một ví dụ điển hình."
              },
              {
                "id": "t219-p1-p2s2",
                "en": "When we compare prices, calculate discounts or check whether we have enough money to pay, we are using basic arithmetic.",
                "vi": "Khi so sánh giá cả, tính mức giảm giá hay kiểm tra xem mình có đủ tiền trả hay không, chúng ta đang dùng số học cơ bản."
              },
              {
                "id": "t219-p1-p2s3",
                "en": "A shopper who knows that \"buy two, get one free\" means paying about 67 percent of the normal price for each item can make smarter decisions.",
                "vi": "Một người mua sắm biết rằng \"mua hai tặng một\" đồng nghĩa với việc trả khoảng 67 phần trăm giá thông thường cho mỗi món hàng sẽ đưa ra được những quyết định khôn ngoan hơn."
              },
              {
                "id": "t219-p1-p2s4",
                "en": "Even choosing between a large and a small packet of rice involves comparing the price per kilogram.",
                "vi": "Ngay cả việc chọn giữa một túi gạo lớn và một túi nhỏ cũng đòi hỏi so sánh giá trên mỗi ki-lô-gam."
              },
              {
                "id": "t219-p1-p2s5",
                "en": "Similarly, understanding percentages helps people avoid being misled by advertisements that make small savings sound large.",
                "vi": "Tương tự, việc hiểu tỷ lệ phần trăm giúp mọi người tránh bị đánh lừa bởi những quảng cáo thổi phồng khoản tiết kiệm nhỏ thành lớn."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t219-p1-p3s1",
                "en": "Mathematics is also important in managing money over longer periods.",
                "vi": "Toán học cũng rất quan trọng trong việc quản lý tiền bạc về lâu dài."
              },
              {
                "id": "t219-p1-p3s2",
                "en": "People who understand how interest works can see why a credit card debt can grow quickly if it is not paid off, or why saving a small amount regularly can produce a much larger sum after many years.",
                "vi": "Những người hiểu cách thức hoạt động của lãi suất có thể thấy vì sao nợ thẻ tín dụng lại tăng nhanh nếu không được thanh toán dứt điểm, hoặc vì sao việc tiết kiệm đều đặn một khoản nhỏ có thể tạo ra số tiền lớn hơn nhiều sau nhiều năm."
              },
              {
                "id": "t219-p1-p3s3",
                "en": "Surveys in many countries have found that a large number of adults struggle with simple questions about interest and inflation, which can lead to poor financial choices.",
                "vi": "Các cuộc khảo sát ở nhiều quốc gia cho thấy một lượng lớn người trưởng thành gặp khó khăn với những câu hỏi đơn giản về lãi suất và lạm phát, điều có thể dẫn đến những lựa chọn tài chính kém."
              },
              {
                "id": "t219-p1-p3s4",
                "en": "Some schools have therefore started teaching basic financial skills, such as making a budget, as part of their maths lessons.",
                "vi": "Do đó, một số trường học đã bắt đầu giảng dạy các kỹ năng tài chính cơ bản, chẳng hạn như lập ngân sách, như một phần trong chương trình học toán."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t219-p1-p4s1",
                "en": "Even everyday activities such as cooking, travelling and playing sports involve maths.",
                "vi": "Ngay cả những hoạt động thường nhật như nấu ăn, đi lại và chơi thể thao cũng có sự góp mặt của toán học."
              },
              {
                "id": "t219-p1-p4s2",
                "en": "A cook who doubles a recipe must multiply every ingredient correctly.",
                "vi": "Một người nấu ăn khi nhân đôi công thức phải nhân đúng tỷ lệ từng nguyên liệu."
              },
              {
                "id": "t219-p1-p4s3",
                "en": "A driver planning a long journey needs to estimate distance, speed and time, as well as the cost of fuel.",
                "vi": "Một tài xế lên kế hoạch cho chuyến đi dài cần ước tính quãng đường, tốc độ và thời gian, cũng như chi phí nhiên liệu."
              },
              {
                "id": "t219-p1-p4s4",
                "en": "Even a simple task like deciding when to leave home to arrive on time requires some mental arithmetic.",
                "vi": "Ngay cả một việc đơn giản như quyết định lúc nào rời nhà để đến nơi đúng giờ cũng cần đến việc tính nhẩm."
              },
              {
                "id": "t219-p1-p4s5",
                "en": "In sport, coaches and fans use statistics to compare players and plan tactics.",
                "vi": "Trong thể thao, huấn luyện viên và người hâm mộ sử dụng số liệu thống kê để so sánh các vận động viên và vạch ra chiến thuật."
              },
              {
                "id": "t219-p1-p4s6",
                "en": "Many modern jobs, from nursing to building, also require accurate calculations, and small mistakes can sometimes have serious consequences.",
                "vi": "Nhiều ngành nghề hiện đại, từ điều dưỡng đến xây dựng, cũng đòi hỏi các phép tính chính xác, và những sai sót nhỏ đôi khi có thể gây ra hậu quả nghiêm trọng."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t219-p1-p5s1",
                "en": "Some teachers believe that students would enjoy mathematics more if lessons were connected to real situations.",
                "vi": "Một số giáo viên tin rằng học sinh sẽ yêu thích toán học hơn nếu bài học được gắn với các tình huống thực tế."
              },
              {
                "id": "t219-p1-p5s2",
                "en": "Instead of only solving abstract problems, students might plan a budget for a class trip or analyse data from a school survey.",
                "vi": "Thay vì chỉ giải các bài toán trừu tượng, học sinh có thể lập ngân sách cho một chuyến dã ngoại của lớp hoặc phân tích dữ liệu từ một cuộc khảo sát ở trường."
              },
              {
                "id": "t219-p1-p5s3",
                "en": "Supporters say that this helps students see the purpose of what they are learning.",
                "vi": "Những người ủng hộ cho rằng cách này giúp học sinh thấy được mục đích của những gì các em đang học."
              },
              {
                "id": "t219-p1-p5s4",
                "en": "Some schools also invite engineers, shop owners and bankers to explain how they use maths at work.",
                "vi": "Một số trường còn mời kỹ sư, chủ cửa hàng và nhân viên ngân hàng đến chia sẻ cách họ ứng dụng toán học trong công việc."
              },
              {
                "id": "t219-p1-p5s5",
                "en": "Others warn, however, that abstract thinking is also valuable, because it trains the mind to solve problems logically.",
                "vi": "Tuy nhiên, những người khác lại cảnh báo rằng tư duy trừu tượng cũng rất giá trị, vì nó rèn luyện trí óc giải quyết vấn đề một cách logic."
              },
              {
                "id": "t219-p1-p5s6",
                "en": "In the end, both approaches may be needed to help young people understand the true value of mathematics.",
                "vi": "Sau cùng, cả hai cách tiếp cận đều có thể cần thiết để giúp người trẻ hiểu được giá trị đích thực của toán học."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t219-q1",
            "num": 1,
            "statement": "According to the passage, how can understanding percentages help shoppers?",
            "options": [
              {
                "letter": "A",
                "text": "They can always find the cheapest shop in their area"
              },
              {
                "letter": "B",
                "text": "They no longer need to check prices before paying"
              },
              {
                "letter": "C",
                "text": "They can tell when small savings are made to sound big"
              },
              {
                "letter": "D",
                "text": "They can get one item free whenever they buy two"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p1-p2s5",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là C. Theo câu cuối Đoạn 2, hiểu tỷ lệ phần trăm giúp mọi người tránh bị đánh lừa bởi các quảng cáo thổi phồng những khoản tiết kiệm nhỏ nghe có vẻ lớn."
          },
          {
            "id": "t219-q2",
            "num": 2,
            "statement": "The word \"misled\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "robbed"
              },
              {
                "letter": "B",
                "text": "encouraged"
              },
              {
                "letter": "C",
                "text": "lost"
              },
              {
                "letter": "D",
                "text": "deceived"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p1-p2s5",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là D. Trong ngữ cảnh Đoạn 2, \"misled\" (bị dẫn dắt sai, đánh lừa bởi quảng cáo) đồng nghĩa với \"deceived\" (bị lừa dối)."
          },
          {
            "id": "t219-q3",
            "num": 3,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "Why students find mathematics lessons boring and difficult"
              },
              {
                "letter": "B",
                "text": "How maths is used daily and how it might be taught"
              },
              {
                "letter": "C",
                "text": "Why abstract mathematics is more useful than practical maths"
              },
              {
                "letter": "D",
                "text": "How to manage credit card debt and avoid interest"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t219-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án đúng là B. Toàn bài (từ Đoạn 1 đến Đoạn 5) trình bày cách toán học được ứng dụng hằng ngày và cách môn học này có thể được giảng dạy gắn với thực tế hơn."
          },
          {
            "id": "t219-q4",
            "num": 4,
            "statement": "According to the passage, what have surveys in many countries found?",
            "options": [
              {
                "letter": "A",
                "text": "Credit card debts are rising faster than ever before"
              },
              {
                "letter": "B",
                "text": "Inflation has made saving money almost impossible"
              },
              {
                "letter": "C",
                "text": "Most adults save money regularly for many years"
              },
              {
                "letter": "D",
                "text": "Many adults find simple questions about interest difficult"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p1-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là D. Đoạn 3 nêu rõ các cuộc khảo sát ở nhiều nước phát hiện nhiều người trưởng thành gặp khó khăn (\"struggle with\") trước các câu hỏi đơn giản về lãi suất và lạm phát."
          },
          {
            "id": "t219-q5",
            "num": 5,
            "statement": "The word \"this\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "abstract problems"
              },
              {
                "letter": "B",
                "text": "real-world lessons"
              },
              {
                "letter": "C",
                "text": "a school survey"
              },
              {
                "letter": "D",
                "text": "a class trip"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t219-p1-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là B. Trong Đoạn 5, câu trước đề cập việc lập ngân sách hay phân tích dữ liệu khảo sát thay vì chỉ giải bài tập trừu tượng, nên \"this\" chỉ các bài học gắn với thực tế (\"real-world lessons\")."
          },
          {
            "id": "t219-q6",
            "num": 6,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Children who enjoy maths earn higher salaries as adults"
              },
              {
                "letter": "B",
                "text": "Nurses need to make accurate calculations at work"
              },
              {
                "letter": "C",
                "text": "Coaches use statistics to compare players and plan tactics"
              },
              {
                "letter": "D",
                "text": "Doubling a recipe requires multiplying each ingredient"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t219-p1-p4s5",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Bài đọc có nói về thể thao, các công việc cần tính toán và hứng thú học toán, nhưng không hề đề cập rằng trẻ thích toán sẽ kiếm được lương cao hơn khi trưởng thành."
          },
          {
            "id": "t219-q7",
            "num": 7,
            "statement": "What can be inferred from paragraph 4 about mathematical mistakes at work?",
            "options": [
              {
                "letter": "A",
                "text": "In some jobs, accuracy with numbers can really matter"
              },
              {
                "letter": "B",
                "text": "Serious consequences are what cause workers to make mistakes"
              },
              {
                "letter": "C",
                "text": "Every mistake at work leads to a serious accident"
              },
              {
                "letter": "D",
                "text": "Coaches and fans use statistics to plan tactics"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t219-p1-p4s6",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Câu cuối Đoạn 4 cho biết nhiều nghề như điều dưỡng hay xây dựng cần tính toán chính xác và sai sót nhỏ có thể gây hậu quả nghiêm trọng, suy ra độ chính xác với các con số thực sự rất quan trọng."
          },
          {
            "id": "t219-q8",
            "num": 8,
            "statement": "According to the passage, why do some people think abstract maths is valuable?",
            "options": [
              {
                "letter": "A",
                "text": "It makes lessons more connected to students' real lives"
              },
              {
                "letter": "B",
                "text": "It trains people to think through problems logically"
              },
              {
                "letter": "C",
                "text": "It helps students organise class trips and school surveys"
              },
              {
                "letter": "D",
                "text": "It is easier for teachers to plan than real problems"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p1-p5s5",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là B. Đoạn 5 dẫn ý kiến cho rằng tư duy trừu tượng có giá trị vì nó rèn luyện trí óc giải quyết vấn đề một cách logic."
          },
          {
            "id": "t219-q9",
            "num": 9,
            "statement": "The word \"estimate\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "roughly calculate"
              },
              {
                "letter": "B",
                "text": "respect"
              },
              {
                "letter": "C",
                "text": "pay for"
              },
              {
                "letter": "D",
                "text": "measure exactly"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p1-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Trong Đoạn 4, động từ \"estimate\" (ước tính quãng đường, tốc độ, thời gian) gần nghĩa nhất với \"roughly calculate\" (tính toán ước lượng)."
          },
          {
            "id": "t219-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To explain why shoppers are often cheated by advertisements"
              },
              {
                "letter": "B",
                "text": "To teach readers how to calculate interest on loans"
              },
              {
                "letter": "C",
                "text": "To show how maths is part of daily life"
              },
              {
                "letter": "D",
                "text": "To argue that schools should stop teaching abstract maths"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p1-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là C. Xuyên suốt bài viết từ Đoạn 1 đến Đoạn 4, mục đích chính của tác giả là chỉ ra toán học hiện diện và gắn bó với đời sống hằng ngày như thế nào."
          }
        ],
        "supportVocab": [
          {
            "word": "arithmetic",
            "meaning": "số học, phép tính cơ bản"
          },
          {
            "word": "inflation",
            "meaning": "lạm phát"
          },
          {
            "word": "budget",
            "meaning": "ngân sách"
          },
          {
            "word": "statistics",
            "meaning": "số liệu thống kê"
          },
          {
            "word": "abstract",
            "meaning": "trừu tượng"
          },
          {
            "word": "consequence",
            "meaning": "hậu quả, kết quả"
          }
        ],
        "keywordTable": [
          {
            "q": "misled",
            "p": "deceived",
            "vi": "bị đánh lừa, lừa dối",
            "ipa": "/ˌmɪsˈled/ — /dɪˈsiːvd/"
          },
          {
            "q": "estimate",
            "p": "roughly calculate",
            "vi": "ước tính, tính sơ bộ",
            "ipa": "/ˈestɪmeɪt/ — /ˈrʌfli ˈkælkjuleɪt/"
          },
          {
            "q": "struggle with",
            "p": "find ... difficult",
            "vi": "gặp khó khăn với",
            "ipa": "/ˈstrʌɡl wɪð/ — /faɪnd ˈdɪfɪkəlt/"
          },
          {
            "q": "real situations",
            "p": "real-world lessons",
            "vi": "tình huống thực tế / bài học thực tiễn",
            "ipa": "/rɪəl ˌsɪtʃuˈeɪʃnz/ — /ˌrɪəl ˈwɜːld ˈlesnz/"
          },
          {
            "q": "serious consequences",
            "p": "accuracy ... can really matter",
            "vi": "hậu quả nghiêm trọng / độ chính xác rất quan trọng",
            "ipa": "/ˈsɪəriəs ˈkɒnsɪkwənsɪz/ — /ˈækjərəsi/"
          }
        ]
      },
      {
        "id": "t219-p2",
        "testId": "vstep-reading-05",
        "testNumber": "05",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "The Korean Wave: How Much Did Government Investment Matter?",
        "titleVi": "Làn sóng Hàn Quốc: Đầu tư của chính phủ đóng vai trò đến đâu?",
        "scanTerms": [
          "United Kingdom",
          "Academy Award",
          "Latin America",
          "Best Picture",
          "Korean Wave",
          "Middle East",
          "South Korea",
          "Hollywood",
          "Hallyu's",
          "Parasite",
          "Thailand",
          "Hallyu",
          "Korean",
          "Asian",
          "K-pop",
          "1997",
          "2009",
          "2016",
          "2020"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t219-p2-p1s1",
                "en": "In little more than two decades, South Korea has transformed itself into one of the world's most influential exporters of popular culture.",
                "vi": "Chỉ trong hơn hai thập kỷ, Hàn Quốc đã chuyển mình thành một trong những nước xuất khẩu văn hóa đại chúng có tầm ảnh hưởng lớn nhất thế giới."
              },
              {
                "id": "t219-p2-p1s2",
                "en": "K-pop groups fill stadiums on every continent, Korean dramas attract audiences from Latin America to the Middle East, and in 2020 Parasite became the first film not in English to win the Academy Award for Best Picture.",
                "vi": "Các nhóm nhạc K-pop lấp đầy sân vận động ở mọi châu lục, phim truyền hình Hàn Quốc thu hút khán giả từ Mỹ Latinh đến Trung Đông, và vào năm 2020, bộ phim Ký sinh trùng trở thành tác phẩm không nói tiếng Anh đầu tiên giành giải Oscar cho Phim xuất sắc nhất."
              },
              {
                "id": "t219-p2-p1s3",
                "en": "This phenomenon, widely known as the Korean Wave, or Hallyu, is often presented as a triumph of deliberate government strategy.",
                "vi": "Hiện tượng này, thường được gọi là Làn sóng Hàn Quốc hay Hallyu, thường được ca ngợi như một thắng lợi của chiến lược nhà nước có chủ đích."
              },
              {
                "id": "t219-p2-p1s4",
                "en": "The reality, however, is somewhat more complicated.",
                "vi": "Tuy nhiên, thực tế lại có phần phức tạp hơn."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t219-p2-p2s1",
                "en": "Government interest in culture as an industry is usually traced to the 1990s.",
                "vi": "Sự quan tâm của chính phủ đối với văn hóa như một ngành công nghiệp thường được truy nguồn từ thập niên 1990."
              },
              {
                "id": "t219-p2-p2s2",
                "en": "A frequently cited government report observed that the profits of a single Hollywood blockbuster equalled the revenue from exporting well over a million Korean cars, a comparison that reportedly helped persuade officials that entertainment could be a serious economic sector.",
                "vi": "Một báo cáo chính phủ thường được trích dẫn nhận xét rằng lợi nhuận của một bộ phim bom tấn Hollywood tương đương doanh thu từ việc xuất khẩu hơn một triệu chiếc ô tô Hàn Quốc, một sự so sánh được cho là đã góp phần thuyết phục giới chức rằng giải trí có thể trở thành một lĩnh vực kinh tế thực thụ."
              },
              {
                "id": "t219-p2-p2s3",
                "en": "After the 1997 Asian financial crisis exposed weaknesses in the country's heavy reliance on manufacturing, the government expanded support for cultural industries, increasing funding and easing the censorship that had long restricted filmmakers.",
                "vi": "Sau khi cuộc khủng hoảng tài chính châu Á năm 1997 bộc lộ những điểm yếu trong sự phụ thuộc quá mức vào ngành sản xuất, chính phủ đã mở rộng hỗ trợ cho các ngành công nghiệp văn hóa, tăng nguồn vốn và nới lỏng kiểm duyệt vốn từ lâu đã hạn chế các nhà làm phim."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t219-p2-p3s1",
                "en": "Subsequent administrations built on this foundation.",
                "vi": "Các chính quyền kế nhiệm đã tiếp tục phát triển trên nền tảng này."
              },
              {
                "id": "t219-p2-p3s2",
                "en": "Public agencies were created to fund production, train talent and promote Korean content abroad, culminating in the establishment of a dedicated content agency in 2009.",
                "vi": "Các cơ quan công lập được thành lập để tài trợ sản xuất, đào tạo nhân lực và quảng bá nội dung Hàn Quốc ra nước ngoài, đỉnh điểm là việc lập ra một cơ quan chuyên trách về nội dung vào năm 2009."
              },
              {
                "id": "t219-p2-p3s3",
                "en": "The government has also financed infrastructure, offered tax incentives and loans to production companies, and supported overseas marketing through embassies and cultural centres.",
                "vi": "Chính phủ cũng tài trợ cơ sở hạ tầng, cung cấp ưu đãi thuế và các khoản vay cho các công ty sản xuất, đồng thời hỗ trợ tiếp thị ở nước ngoài thông qua các đại sứ quán và trung tâm văn hóa."
              },
              {
                "id": "t219-p2-p3s4",
                "en": "Such investment, supporters argue, helped small domestic firms compete against far larger foreign rivals.",
                "vi": "Những người ủng hộ lập luận rằng sự đầu tư như vậy đã giúp các doanh nghiệp nội địa nhỏ cạnh tranh với những đối thủ nước ngoài lớn hơn nhiều."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t219-p2-p4s1",
                "en": "Yet attributing Hallyu's success primarily to government planning risks overlooking other factors.",
                "vi": "Tuy nhiên, việc quy thành công của Hallyu chủ yếu cho kế hoạch của chính phủ có nguy cơ bỏ qua các yếu tố khác."
              },
              {
                "id": "t219-p2-p4s2",
                "en": "The most commercially successful K-pop agencies are private companies that developed their own rigorous training systems, in which aspiring performers spend years learning singing, dancing and languages before debuting.",
                "vi": "Những công ty K-pop thành công nhất về mặt thương mại là các doanh nghiệp tư nhân đã tự xây dựng hệ thống đào tạo khắc nghiệt riêng, nơi các thực tập sinh dành nhiều năm học hát, nhảy và ngoại ngữ trước khi ra mắt."
              },
              {
                "id": "t219-p2-p4s3",
                "en": "The rise of global streaming and social media platforms, meanwhile, allowed Korean content to reach international audiences without relying on traditional distributors.",
                "vi": "Trong khi đó, sự trỗi dậy của các nền tảng phát trực tuyến toàn cầu và mạng xã hội đã giúp nội dung Hàn Quốc tiếp cận khán giả quốc tế mà không cần phụ thuộc vào các nhà phân phối truyền thống."
              },
              {
                "id": "t219-p2-p4s4",
                "en": "Some scholars argue that state support accelerated a process driven largely by private creativity and technological change, rather than creating it.",
                "vi": "Một số học giả cho rằng sự hỗ trợ của nhà nước đã thúc đẩy nhanh hơn một tiến trình vốn chủ yếu được dẫn dắt bởi sức sáng tạo tư nhân và thay đổi công nghệ, chứ không phải tạo ra nó."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t219-p2-p5s1",
                "en": "Government involvement has not been without controversy.",
                "vi": "Sự can dự của chính phủ không phải lúc nào cũng êm ả mà còn gây nhiều tranh cãi."
              },
              {
                "id": "t219-p2-p5s2",
                "en": "In 2016, it emerged that officials had compiled a blacklist of thousands of artists considered critical of the government, many of whom were allegedly denied public funding.",
                "vi": "Năm 2016, người ta phát hiện các quan chức đã lập một danh sách đen gồm hàng nghìn nghệ sĩ bị cho là chỉ trích chính phủ, nhiều người trong số đó bị cáo buộc đã bị từ chối cấp kinh phí công."
              },
              {
                "id": "t219-p2-p5s3",
                "en": "The scandal raised uncomfortable questions about the risks of state influence over culture.",
                "vi": "Vụ bê bối này đã làm dấy lên những câu hỏi đáng lo ngại về rủi ro của sự chi phối từ nhà nước đối với văn hóa."
              },
              {
                "id": "t219-p2-p5s4",
                "en": "Critics also point to the demanding conditions faced by many young trainees and performers.",
                "vi": "Giới phê bình cũng chỉ ra những điều kiện khắc nghiệt mà nhiều thực tập sinh và nghệ sĩ trẻ phải đối mặt."
              },
              {
                "id": "t219-p2-p5s5",
                "en": "They argue that the industry's glossy global image has sometimes hidden problems of intense pressure, long working hours and restrictive contracts.",
                "vi": "Họ lập luận rằng hình ảnh hào nhoáng trên toàn cầu của ngành công nghiệp này đôi khi che khuất các vấn đề về áp lực nặng nề, giờ làm việc kéo dài và những hợp đồng bó buộc."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t219-p2-p6s1",
                "en": "Other countries have taken note.",
                "vi": "Nhiều quốc gia khác đã chú ý đến hiện tượng này."
              },
              {
                "id": "t219-p2-p6s2",
                "en": "Governments from Thailand to the United Kingdom have studied the Korean model in the hope of boosting their own creative industries.",
                "vi": "Chính phủ từ Thái Lan đến Vương quốc Anh đã nghiên cứu mô hình Hàn Quốc với hy vọng thúc đẩy các ngành công nghiệp sáng tạo của riêng mình."
              },
              {
                "id": "t219-p2-p6s3",
                "en": "Whether it can be replicated, however, is uncertain.",
                "vi": "Tuy vậy, liệu mô hình đó có thể được sao chép hay không vẫn còn là điều chưa chắc chắn."
              },
              {
                "id": "t219-p2-p6s4",
                "en": "Korea's success reflected a particular combination of circumstances, including a highly connected domestic audience, intense competition among firms and a period of rapid technological change, that may be difficult to reproduce elsewhere.",
                "vi": "Thành công của Hàn Quốc phản ánh sự kết hợp đặc thù của nhiều hoàn cảnh, bao gồm một thị trường khán giả trong nước kết nối cao, sự cạnh tranh gay gắt giữa các công ty và một giai đoạn biến đổi công nghệ nhanh chóng, những yếu tố khó có thể tái tạo ở nơi khác."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t219-p2-p7s1",
                "en": "The Korean Wave thus offers a nuanced lesson.",
                "vi": "Vì thế, Làn sóng Hàn Quốc mang lại một bài học nhiều sắc thái."
              },
              {
                "id": "t219-p2-p7s2",
                "en": "Government investment appears to have played a meaningful supporting role, particularly in the early stages, but it was most effective when it complemented, rather than directed, the work of private creators.",
                "vi": "Đầu tư của chính phủ dường như đã đóng vai trò hỗ trợ đáng kể, nhất là ở giai đoạn đầu, nhưng nó phát huy hiệu quả nhất khi bổ trợ cho hoạt động của các nhà sáng tạo tư nhân thay vì chỉ đạo họ."
              },
              {
                "id": "t219-p2-p7s3",
                "en": "Sustaining that success may depend less on further funding than on preserving the creative freedom that allowed Korean culture to flourish.",
                "vi": "Việc duy trì thành công đó có thể phụ thuộc ít hơn vào việc rót thêm ngân sách mà nhiều hơn vào việc bảo vệ quyền tự do sáng tạo đã giúp văn hóa Hàn Quốc nở rộ."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t219-q11",
            "num": 11,
            "statement": "According to the passage, what was significant about the frequently cited government report?",
            "options": [
              {
                "letter": "A",
                "text": "It blamed the 1997 crisis on the entertainment industry"
              },
              {
                "letter": "B",
                "text": "It recommended banning Hollywood films from Korean cinemas"
              },
              {
                "letter": "C",
                "text": "It showed that Korean cars were more profitable than films"
              },
              {
                "letter": "D",
                "text": "It helped convince officials that entertainment could earn serious money"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p2-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là D. Đoạn 2 cho biết báo cáo so sánh lợi nhuận một phim bom tấn Hollywood ngang với xuất khẩu hơn một triệu ô tô Hàn Quốc, giúp thuyết phục giới chức rằng giải trí có thể mang lại nguồn thu kinh tế lớn."
          },
          {
            "id": "t219-q12",
            "num": 12,
            "statement": "The word \"rigorous\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "strict"
              },
              {
                "letter": "B",
                "text": "expensive"
              },
              {
                "letter": "C",
                "text": "cruel"
              },
              {
                "letter": "D",
                "text": "energetic"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p2-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Trong Đoạn 4, \"rigorous\" (hệ thống đào tạo khắc nghiệt, nghiêm ngặt nhiều năm trước khi ra mắt) gần nghĩa nhất với \"strict\"."
          },
          {
            "id": "t219-q13",
            "num": 13,
            "statement": "What can be inferred from paragraph 4 about the government's role in Hallyu?",
            "options": [
              {
                "letter": "A",
                "text": "Private agencies developed their own demanding training systems"
              },
              {
                "letter": "B",
                "text": "It likely amplified success rather than being its main source"
              },
              {
                "letter": "C",
                "text": "It had no effect whatsoever on Korean cultural exports"
              },
              {
                "letter": "D",
                "text": "Streaming platforms were created because of government support"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t219-p2-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là B. Đoạn 4 nêu rằng sự hỗ trợ của nhà nước chỉ thúc đẩy nhanh hơn một tiến trình do sáng tạo tư nhân và công nghệ dẫn dắt chứ không tạo ra nó, suy ra chính phủ chỉ khuếch đại thành công chứ không phải nguồn gốc chính."
          },
          {
            "id": "t219-q14",
            "num": 14,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "The 2016 blacklist scandal damaged Korea's entertainment industry permanently"
              },
              {
                "letter": "B",
                "text": "Other countries can easily copy Korea's model of cultural investment"
              },
              {
                "letter": "C",
                "text": "State support aided Hallyu, but private creativity and technology were crucial"
              },
              {
                "letter": "D",
                "text": "Government planning alone created the global success of Korean culture"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p2-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là C. Cả bài (nhấn mạnh ở Đoạn 4 và Đoạn 7) kết luận rằng hỗ trợ nhà nước có giúp sức cho Hallyu, nhưng sức sáng tạo của khu vực tư nhân và công nghệ mới đóng vai trò then chốt."
          },
          {
            "id": "t219-q15",
            "num": 15,
            "statement": "The word \"They\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "government officials"
              },
              {
                "letter": "B",
                "text": "critics"
              },
              {
                "letter": "C",
                "text": "thousands of artists"
              },
              {
                "letter": "D",
                "text": "young trainees"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t219-p2-p5s5",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là B. Trong Đoạn 5, câu ngay trước nhắc tới \"Critics\" (giới phê bình), nên đại từ \"They\" ở đầu câu tiếp theo thay thế cho \"critics\"."
          },
          {
            "id": "t219-q16",
            "num": 16,
            "statement": "According to the passage, what did supporters believe government investment achieved?",
            "options": [
              {
                "letter": "A",
                "text": "It replaced private companies with state-owned production studios"
              },
              {
                "letter": "B",
                "text": "It helped small Korean firms compete with bigger foreign ones"
              },
              {
                "letter": "C",
                "text": "It made Korean films cheaper than Hollywood productions"
              },
              {
                "letter": "D",
                "text": "It allowed the government to control the content of dramas"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p2-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là B. Câu cuối Đoạn 3 ghi rõ những người ủng hộ cho rằng đầu tư công giúp các công ty nội địa nhỏ cạnh tranh với những đối thủ nước ngoài lớn hơn nhiều."
          },
          {
            "id": "t219-q17",
            "num": 17,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Korean dramas are now required viewing in some foreign schools"
              },
              {
                "letter": "B",
                "text": "Officials compiled a list of artists critical of the government"
              },
              {
                "letter": "C",
                "text": "Parasite won the Academy Award for Best Picture"
              },
              {
                "letter": "D",
                "text": "Censorship of filmmakers was eased after the 1997 crisis"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t219-p2-p1s2",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là A. Đoạn 1 có nhắc tới K-pop, phim truyền hình Hàn Quốc và giải Oscar của Parasite, nhưng cả bài không hề đề cập phim truyền hình Hàn Quốc là tài liệu xem bắt buộc ở các trường học nước ngoài."
          },
          {
            "id": "t219-q18",
            "num": 18,
            "statement": "The word \"accelerated\" in paragraph 4 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "sped up"
              },
              {
                "letter": "B",
                "text": "caused"
              },
              {
                "letter": "C",
                "text": "accepted"
              },
              {
                "letter": "D",
                "text": "funded"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p2-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Trong Đoạn 4, động từ \"accelerated\" (đẩy nhanh, làm tăng tốc tiến trình) đồng nghĩa với \"sped up\"."
          },
          {
            "id": "t219-q19",
            "num": 19,
            "statement": "According to the passage, why might the Korean model be difficult to copy?",
            "options": [
              {
                "letter": "A",
                "text": "Thailand and the United Kingdom lack streaming platforms"
              },
              {
                "letter": "B",
                "text": "Other governments refuse to invest money in creative industries"
              },
              {
                "letter": "C",
                "text": "It relied on a specific mix of local conditions"
              },
              {
                "letter": "D",
                "text": "Korean companies do not allow foreign firms to study them"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là C. Đoạn 6 giải thích thành công của Hàn Quốc bắt nguồn từ sự kết hợp đặc thù của các điều kiện bản địa (khán giả kết nối cao, cạnh tranh gay gắt, công nghệ thay đổi nhanh) nên khó sao chép ở nơi khác."
          },
          {
            "id": "t219-q20",
            "num": 20,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To describe the training system used by K-pop agencies"
              },
              {
                "letter": "B",
                "text": "To compare Korean films with major Hollywood blockbusters"
              },
              {
                "letter": "C",
                "text": "To assess how much government investment explains Hallyu's success"
              },
              {
                "letter": "D",
                "text": "To praise the Korean government as the sole creator of Hallyu"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p2-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là C. Từ tiêu đề đến các lập luận trong Đoạn 1, 4 và 7, mục đích chính của tác giả là đánh giá mức độ đóng góp của đầu tư chính phủ vào thành công của Hallyu."
          }
        ],
        "supportVocab": [
          {
            "word": "censorship",
            "meaning": "sự kiểm duyệt"
          },
          {
            "word": "infrastructure",
            "meaning": "cơ sở hạ tầng"
          },
          {
            "word": "aspiring",
            "meaning": "đầy hoài bão, khát khao thành danh"
          },
          {
            "word": "controversy",
            "meaning": "sự tranh cãi"
          },
          {
            "word": "replicate",
            "meaning": "sao chép, tái tạo"
          },
          {
            "word": "nuanced",
            "meaning": "đa chiều, có sắc thái tinh tế"
          }
        ],
        "keywordTable": [
          {
            "q": "rigorous",
            "p": "strict",
            "vi": "nghiêm ngặt, khắc nghiệt",
            "ipa": "/ˈrɪɡərəs/ — /strɪkt/"
          },
          {
            "q": "accelerated",
            "p": "sped up",
            "vi": "thúc đẩy nhanh, đẩy nhanh",
            "ipa": "/əkˈseləreɪtɪd/ — /sped ʌp/"
          },
          {
            "q": "serious economic sector",
            "p": "earn serious money",
            "vi": "lĩnh vực kinh tế trọng yếu / mang lại nguồn thu lớn",
            "ipa": "/ˈsɪəriəs ˌekəˈnɒmɪk ˈsektə(r)/ — /ɜːn ˈsɪəriəs ˈmʌni/"
          },
          {
            "q": "domestic firms ... foreign rivals",
            "p": "Korean firms ... bigger foreign ones",
            "vi": "doanh nghiệp nội địa và đối thủ nước ngoài",
            "ipa": "/dəˈmestɪk fɜːmz/ — /ˈfɒrən ˈraɪvlz/"
          },
          {
            "q": "particular combination of circumstances",
            "p": "specific mix of local conditions",
            "vi": "tổ hợp điều kiện đặc thù tại địa phương",
            "ipa": "/pəˈtɪkjələ(r) ˌkɒmbɪˈneɪʃn/ — /spəˈsɪfɪk mɪks/"
          }
        ]
      },
      {
        "id": "t219-p3",
        "testId": "vstep-reading-05",
        "testNumber": "05",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "The Race After School: Academic Pressure in East Asia",
        "titleVi": "Cuộc đua sau giờ học: Áp lực học tập ở Đông Á",
        "scanTerms": [
          "South Korea",
          "East Asia",
          "Taiwan",
          "China",
          "Japan",
          "Korea",
          "2021"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t219-p3-p1s1",
                "en": "In many parts of East Asia, the school day does not end when classes finish.",
                "vi": "Ở nhiều nơi tại Đông Á, ngày học không hề kết thúc khi tiếng trống tan trường vang lên."
              },
              {
                "id": "t219-p3-p1s2",
                "en": "After regular lessons, millions of students head to private tutoring centres, known as hagwons in South Korea, juku in Japan and buxiban in Taiwan, where they may study until late in the evening.",
                "vi": "Sau giờ học chính khóa, hàng triệu học sinh lại đổ đến các trung tâm dạy thêm tư nhân, được gọi là hagwon ở Hàn Quốc, juku ở Nhật Bản và buxiban ở Đài Loan, nơi các em có thể học đến tận tối muộn."
              },
              {
                "id": "t219-p3-p1s3",
                "en": "For these students, education is less a series of lessons than a long and intensely competitive race, with university entrance examinations as the finish line.",
                "vi": "Với những học sinh này, giáo dục không hẳn là chuỗi bài học mà giống một cuộc đua dài đầy cạnh tranh khốc liệt, với kỳ thi tuyển sinh đại học là vạch đích."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t219-p3-p2s1",
                "en": "The stakes attached to these examinations help account for such intensity.",
                "vi": "Mức độ quan trọng gắn với các kỳ thi này giúp lý giải sự căng thẳng đó."
              },
              {
                "id": "t219-p3-p2s2",
                "en": "In South Korea, the national college entrance exam is treated as an event of national importance: on the day it is held, office hours are adjusted to ease traffic and flights are briefly halted during the English listening section.",
                "vi": "Tại Hàn Quốc, kỳ thi đại học quốc gia được xem là sự kiện tầm cỡ quốc gia: vào ngày thi, giờ làm việc công sở được điều chỉnh để giảm ùn tắc và các chuyến bay tạm dừng ngắn trong phần thi nghe tiếng Anh."
              },
              {
                "id": "t219-p3-p2s3",
                "en": "A place at a prestigious university is widely believed to shape not only a student's career prospects but also social standing and even marriage opportunities.",
                "vi": "Một suất vào trường đại học danh tiếng được tin là không chỉ định hình triển vọng nghề nghiệp mà còn cả địa vị xã hội và thậm chí cơ hội hôn nhân của một học sinh."
              },
              {
                "id": "t219-p3-p2s4",
                "en": "Under such conditions, families understandably view educational investment as essential rather than optional.",
                "vi": "Trong bối cảnh đó, các gia đình dễ hiểu là coi việc đầu tư cho giáo dục là điều thiết yếu chứ không phải lựa chọn tùy ý."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t219-p3-p3s1",
                "en": "Parental expectations play a central role. [1]",
                "vi": "Kỳ vọng của phụ huynh đóng vai trò trung tâm. [1]"
              },
              {
                "id": "t219-p3-p3s2",
                "en": "Many parents, particularly those who themselves experienced rapid social change and economic hardship, regard education as the most reliable path to security. [2]",
                "vi": "Nhiều bậc cha mẹ, đặc biệt là những người từng trải qua biến đổi xã hội nhanh chóng và khó khăn kinh tế, xem giáo dục là con đường đáng tin cậy nhất dẫn đến sự ổn định. [2]"
              },
              {
                "id": "t219-p3-p3s3",
                "en": "Some families devote a large share of their income to private tutoring, and spending on private education in South Korea has reached record levels even as the number of students has declined. [3]",
                "vi": "Một số gia đình dành phần lớn thu nhập cho việc học thêm, và chi tiêu cho giáo dục tư nhân tại Hàn Quốc đã đạt mức kỷ lục ngay cả khi số lượng học sinh sụt giảm. [3]"
              },
              {
                "id": "t219-p3-p3s4",
                "en": "Researchers caution, however, against treating such parents simply as sources of pressure.",
                "vi": "Tuy nhiên, các nhà nghiên cứu khuyến cáo không nên xem những phụ huynh này đơn thuần là nguồn gây áp lực."
              },
              {
                "id": "t219-p3-p3s5",
                "en": "Many act out of a rational fear that their children will fall behind in a system where others are already paying for extra lessons. [4]",
                "vi": "Nhiều người hành động xuất phát từ nỗi lo hợp lý rằng con mình sẽ tụt hậu trong một hệ thống mà ai cũng đang chi tiền cho các lớp học thêm. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t219-p3-p4s1",
                "en": "The consequences for students' wellbeing are a matter of growing concern.",
                "vi": "Những hệ lụy đối với sức khỏe tinh thần và thể chất của học sinh đang trở thành mối quan ngại ngày càng lớn."
              },
              {
                "id": "t219-p3-p4s2",
                "en": "Surveys frequently report high levels of stress, insufficient sleep and limited time for exercise or leisure among secondary students in the region.",
                "vi": "Các cuộc khảo sát thường xuyên ghi nhận mức độ căng thẳng cao, thiếu ngủ và ít thời gian vận động hay giải trí ở học sinh trung học trong khu vực."
              },
              {
                "id": "t219-p3-p4s3",
                "en": "While causal links are difficult to establish, some researchers have associated intense academic pressure with anxiety and depression.",
                "vi": "Dù khó xác lập mối quan hệ nhân quả trực tiếp, một số nhà nghiên cứu đã liên hệ áp lực học tập nặng nề với chứng lo âu và trầm cảm."
              },
              {
                "id": "t219-p3-p4s4",
                "en": "Others point out that the same systems also produce consistently strong results in international assessments, raising the question of whether high achievement necessarily requires such costs.",
                "vi": "Những người khác chỉ ra rằng chính các hệ thống này cũng liên tục tạo ra thành tích nổi bật trong các kỳ đánh giá quốc tế, làm dấy lên câu hỏi liệu thành tích cao có nhất thiết phải đánh đổi bằng cái giá như vậy hay không."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t219-p3-p5s1",
                "en": "Governments have attempted to intervene, with mixed results.",
                "vi": "Các chính phủ đã tìm cách can thiệp, nhưng kết quả thu được khá trái chiều."
              },
              {
                "id": "t219-p3-p5s2",
                "en": "In 2021, China introduced sweeping restrictions on for-profit tutoring in core school subjects, aiming to lighten both the financial burden on families and the workload on students.",
                "vi": "Năm 2021, Trung Quốc ban hành các lệnh hạn chế sâu rộng đối với hoạt động dạy thêm vì lợi nhuận ở các môn học cốt lõi, nhằm giảm bớt cả gánh nặng tài chính cho gia đình lẫn khối lượng bài vở cho học sinh."
              },
              {
                "id": "t219-p3-p5s3",
                "en": "Reports since then suggest that demand has not disappeared; some tutoring has reportedly moved underground or into disguised forms.",
                "vi": "Các báo cáo từ đó đến nay cho thấy nhu cầu vẫn chưa biến mất; một số hoạt động dạy thêm được cho là đã chuyển sang hoạt động ngầm hoặc dưới các hình thức trá hình."
              },
              {
                "id": "t219-p3-p5s4",
                "en": "South Korea has long imposed curfews on tutoring centres in some regions, yet these have done little to diminish the overall appetite for private education.",
                "vi": "Hàn Quốc từ lâu đã áp đặt giờ giới nghiêm đối với các trung tâm dạy thêm ở một số khu vực, song biện pháp này chẳng làm suy giảm bao nhiêu nhu cầu học thêm nói chung."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t219-p3-p6s1",
                "en": "Critics argue that such measures address symptoms rather than causes.",
                "vi": "Giới phê bình cho rằng những biện pháp như vậy chỉ giải quyết phần ngọn chứ không chạm tới nguyên nhân gốc rễ."
              },
              {
                "id": "t219-p3-p6s2",
                "en": "As long as access to desirable universities and jobs depends heavily on a single examination, they contend, families will continue to seek any available advantage.",
                "vi": "Họ lập luận rằng chừng nào cơ hội vào các trường đại học và công việc đáng mơ ước còn phụ thuộc nặng nề vào một kỳ thi duy nhất, các gia đình sẽ tiếp tục tìm kiếm mọi lợi thế có thể."
              },
              {
                "id": "t219-p3-p6s3",
                "en": "Reforms that broaden admissions criteria or narrow the economic gap between prestigious and less prestigious career paths might do more to ease pressure, although such changes are politically and socially difficult.",
                "vi": "Những cải cách mở rộng tiêu chí tuyển sinh hoặc thu hẹp khoảng cách kinh tế giữa các con đường sự nghiệp danh giá và ít danh giá hơn có thể giúp giảm áp lực hiệu quả hơn, dù những thay đổi ấy rất khó khăn về mặt chính trị và xã hội."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t219-p3-p7s1",
                "en": "It would be misleading to portray the region's students solely as victims.",
                "vi": "Sẽ là sai lệch nếu khắc họa học sinh trong khu vực chỉ như những nạn nhân."
              },
              {
                "id": "t219-p3-p7s2",
                "en": "Many value the discipline and knowledge they acquire, and some research suggests that students' own aspirations, not merely parental demands, drive their efforts.",
                "vi": "Nhiều em trân trọng tính kỷ luật và kiến thức mình tích lũy được, và một số nghiên cứu gợi ý rằng chính khát vọng của bản thân học sinh, chứ không chỉ đòi hỏi của cha mẹ, mới là động lực thúc đẩy nỗ lực của các em."
              },
              {
                "id": "t219-p3-p7s3",
                "en": "Nonetheless, the question of how to sustain high standards without sacrificing young people's wellbeing remains one of the most pressing challenges facing education systems in the region.",
                "vi": "Dù vậy, làm thế nào để duy trì tiêu chuẩn cao mà không hy sinh sức khỏe toàn diện của người trẻ vẫn là một trong những thách thức cấp bách nhất đối với các hệ thống giáo dục trong khu vực."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t219-q21",
            "num": 21,
            "statement": "According to the passage, why do families see educational investment as essential?",
            "options": [
              {
                "letter": "A",
                "text": "The government pays families who send children to tutoring"
              },
              {
                "letter": "B",
                "text": "Universities require students to attend private tutoring centres"
              },
              {
                "letter": "C",
                "text": "Flights are halted during the English listening section"
              },
              {
                "letter": "D",
                "text": "Admission to top universities is believed to shape many life outcomes"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p3-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là D. Đoạn 2 giải thích việc đỗ vào đại học danh tiếng được tin là định hình triển vọng nghề nghiệp, địa vị xã hội và cả cơ hội hôn nhân, nên các gia đình coi đầu tư giáo dục là điều thiết yếu."
          },
          {
            "id": "t219-q22",
            "num": 22,
            "statement": "The word \"sweeping\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "wide-ranging"
              },
              {
                "letter": "B",
                "text": "temporary"
              },
              {
                "letter": "C",
                "text": "unpopular"
              },
              {
                "letter": "D",
                "text": "cleaning"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p3-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là A. Trong Đoạn 5, \"sweeping\" (các lệnh hạn chế sâu rộng đối với dạy thêm vì lợi nhuận) gần nghĩa nhất với \"wide-ranging\" (rộng khắp)."
          },
          {
            "id": "t219-q23",
            "num": 23,
            "statement": "What can be inferred from paragraph 3 about parents who pay for tutoring?",
            "options": [
              {
                "letter": "A",
                "text": "They care more about status than about their children's happiness"
              },
              {
                "letter": "B",
                "text": "Their spending may reflect competitive fear, not just ambition"
              },
              {
                "letter": "C",
                "text": "Falling student numbers caused them to spend more on tutoring"
              },
              {
                "letter": "D",
                "text": "They are certain tutoring guarantees entry to top universities"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t219-p3-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là B. Hai câu cuối Đoạn 3 chỉ ra nhiều phụ huynh chi tiền học thêm vì nỗi lo hợp lý rằng con mình sẽ tụt hậu khi mọi người khác đều học thêm, suy ra khoản chi này phản ánh nỗi sợ cạnh tranh chứ không chỉ là tham vọng."
          },
          {
            "id": "t219-q24",
            "num": 24,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Intense academic competition in East Asia has complex causes and costs"
              },
              {
                "letter": "B",
                "text": "Government bans have successfully ended private tutoring across East Asia"
              },
              {
                "letter": "C",
                "text": "East Asian parents force their children to study against their will"
              },
              {
                "letter": "D",
                "text": "Cram schools produce better results than regular schools do"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t219-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án đúng là A. Toàn bài (từ Đoạn 1 đến Đoạn 7) trình bày cuộc cạnh tranh học thuật gay gắt ở Đông Á cùng các nguyên nhân phức tạp và những tổn hại đi kèm đối với học sinh."
          },
          {
            "id": "t219-q25",
            "num": 25,
            "statement": "The word \"these\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "some regions"
              },
              {
                "letter": "B",
                "text": "curfews"
              },
              {
                "letter": "C",
                "text": "tutoring centres"
              },
              {
                "letter": "D",
                "text": "disguised forms"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t219-p3-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là B. Trong Đoạn 5, câu văn nói Hàn Quốc áp đặt giờ giới nghiêm (\"curfews\") lên các trung tâm dạy thêm nhưng \"these\" không làm giảm nhu cầu học thêm, vì vậy \"these\" chỉ \"curfews\"."
          },
          {
            "id": "t219-q26",
            "num": 26,
            "statement": "According to the passage, what has happened since China's 2021 restrictions?",
            "options": [
              {
                "letter": "A",
                "text": "Students' overall workload has been reduced by half"
              },
              {
                "letter": "B",
                "text": "Families now spend more on tutoring abroad"
              },
              {
                "letter": "C",
                "text": "Some tutoring seems to continue in hidden forms"
              },
              {
                "letter": "D",
                "text": "Demand for private tutoring has disappeared almost completely"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p3-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là C. Đoạn 5 cho biết sau lệnh hạn chế năm 2021 của Trung Quốc, nhu cầu không biến mất mà một số hoạt động dạy thêm đã chuyển sang hoạt động ngầm hoặc dưới hình thức trá hình (\"continue in hidden forms\")."
          },
          {
            "id": "t219-q27",
            "num": 27,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'In this sense, tutoring resembles an arms race: each family spends more largely because every other family does.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t219-p3-p3s5",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là D ([4]). Câu cần chèn ví việc học thêm như một cuộc chạy đua khi mỗi gia đình chi nhiều hơn chủ yếu vì nhà khác cũng làm vậy, nối tiếp trực tiếp ý nỗi sợ con tụt hậu vì người khác trả tiền học thêm ngay trước vị trí [4] ở Đoạn 3."
          },
          {
            "id": "t219-q28",
            "num": 28,
            "statement": "The word \"diminish\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "explain"
              },
              {
                "letter": "B",
                "text": "regulate"
              },
              {
                "letter": "C",
                "text": "eliminate"
              },
              {
                "letter": "D",
                "text": "reduce"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p3-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là D. Trong Đoạn 5, động từ \"diminish\" (làm suy giảm nhu cầu giáo dục tư nhân) đồng nghĩa với \"reduce\"."
          },
          {
            "id": "t219-q29",
            "num": 29,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Some regions limit how late tutoring centres can operate"
              },
              {
                "letter": "B",
                "text": "Secondary students often report getting too little sleep"
              },
              {
                "letter": "C",
                "text": "Students in the region perform well in international assessments"
              },
              {
                "letter": "D",
                "text": "Many students in the region now prefer online universities abroad"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t219-p3-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là D. Đoạn 4 có đề cập căng thẳng, thiếu ngủ, lo âu và trầm cảm, nhưng cả bài không hề nhắc đến việc nhiều học sinh trong khu vực hiện thích học đại học trực tuyến ở nước ngoài."
          },
          {
            "id": "t219-q30",
            "num": 30,
            "statement": "What is the writer's overall attitude towards academic pressure in the region?",
            "options": [
              {
                "letter": "A",
                "text": "Confident that tutoring bans will soon solve the problem"
              },
              {
                "letter": "B",
                "text": "Hostile towards parents who pay for extra lessons"
              },
              {
                "letter": "C",
                "text": "Concerned yet balanced, recognising both costs and genuine motivations"
              },
              {
                "letter": "D",
                "text": "Approving, since high pressure is necessary for strong results"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t219-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án đúng là C. Ở Đoạn 7 và xuyên suốt bài viết, tác giả thể hiện thái độ lo ngại về sức khỏe học sinh nhưng vẫn cân bằng khi ghi nhận tính kỷ luật, kiến thức và khát vọng tự thân của các em."
          }
        ],
        "supportVocab": [
          {
            "word": "prestigious",
            "meaning": "danh giá, có uy tín"
          },
          {
            "word": "wellbeing",
            "meaning": "sức khỏe toàn diện, sự an lạc"
          },
          {
            "word": "intervene",
            "meaning": "can thiệp"
          },
          {
            "word": "restriction",
            "meaning": "sự hạn chế, lệnh cấm"
          },
          {
            "word": "curfew",
            "meaning": "giờ giới nghiêm"
          },
          {
            "word": "aspiration",
            "meaning": "khát vọng, hoài bão"
          }
        ],
        "keywordTable": [
          {
            "q": "sweeping",
            "p": "wide-ranging",
            "vi": "sâu rộng, trên diện rộng",
            "ipa": "/ˈswiːpɪŋ/ — /ˌwaɪd ˈreɪndʒɪŋ/"
          },
          {
            "q": "diminish",
            "p": "reduce",
            "vi": "làm suy giảm, giảm bớt",
            "ipa": "/dɪˈmɪnɪʃ/ — /rɪˈdjuːs/"
          },
          {
            "q": "shape ... career prospects, social standing",
            "p": "shape many life outcomes",
            "vi": "định hình nhiều kết quả cuộc đời",
            "ipa": "/ʃeɪp/ — /laɪf ˈaʊtkʌmz/"
          },
          {
            "q": "rational fear that ... fall behind",
            "p": "competitive fear",
            "vi": "nỗi sợ tụt hậu do cạnh tranh",
            "ipa": "/ˈræʃnəl fɪə(r)/ — /kəmˈpetətɪv fɪə(r)/"
          },
          {
            "q": "underground or into disguised forms",
            "p": "continue in hidden forms",
            "vi": "tiếp diễn dưới dạng ngầm, trá hình",
            "ipa": "/ˈʌndəɡraʊnd/ — /ˈhɪdn fɔːmz/"
          }
        ]
      },
      {
        "id": "t219-p4",
        "testId": "vstep-reading-05",
        "testNumber": "05",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Organic Goes Mainstream: Supermarkets and Shoppers",
        "titleVi": "Thực phẩm hữu cơ bước vào thị trường đại chúng: Siêu thị và người tiêu dùng",
        "scanTerms": [
          "Western Europe",
          "United States",
          "Asia"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t219-p4-p1s1",
                "en": "Not long ago, organic food was largely confined to specialist shops, farmers' markets and the shelves of health-conscious grocers.",
                "vi": "Cách đây chưa lâu, thực phẩm hữu cơ phần lớn chỉ xuất hiện ở các cửa hàng chuyên doanh, chợ nông sản và trên kệ của những tiệm thực phẩm chú trọng sức khỏe."
              },
              {
                "id": "t219-p4-p1s2",
                "en": "Today it occupies a prominent place in mainstream supermarkets, including discount chains that once built their reputations on low prices alone.",
                "vi": "Ngày nay, nó chiếm một vị trí nổi bật trong các siêu thị đại chúng, bao gồm cả những chuỗi cửa hàng giảm giá vốn từng xây dựng danh tiếng chỉ dựa trên mức giá rẻ."
              },
              {
                "id": "t219-p4-p1s3",
                "en": "Many supermarkets now devote entire aisles to organic produce, dairy and packaged goods.",
                "vi": "Nhiều siêu thị hiện dành trọn cả dãy kệ cho nông sản, sản phẩm từ sữa và hàng đóng gói hữu cơ."
              },
              {
                "id": "t219-p4-p1s4",
                "en": "Global retail sales of organic products have grown substantially over the past two decades, with the largest markets in the United States and Western Europe, though demand is also rising in parts of Asia.",
                "vi": "Doanh số bán lẻ các sản phẩm hữu cơ trên toàn cầu đã tăng trưởng đáng kể trong hai thập kỷ qua, với các thị trường lớn nhất nằm ở Hoa Kỳ và Tây Âu, dù nhu cầu cũng đang gia tăng ở một số khu vực tại châu Á."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t219-p4-p2s1",
                "en": "Supermarkets have been central to this expansion.",
                "vi": "Các siêu thị giữ vai trò trung tâm trong sự mở rộng này."
              },
              {
                "id": "t219-p4-p2s2",
                "en": "By introducing their own-brand organic ranges, large retailers have reduced prices and made organic products available to shoppers who would never have visited a specialist store.",
                "vi": "Bằng cách tung ra các dòng sản phẩm hữu cơ mang nhãn hiệu riêng, các nhà bán lẻ lớn đã hạ giá thành và đưa sản phẩm hữu cơ đến với những người mua sắm vốn không bao giờ ghé qua cửa hàng chuyên doanh."
              },
              {
                "id": "t219-p4-p2s3",
                "en": "Not only has this broadened the market, but it has also changed its character.",
                "vi": "Điều này không chỉ mở rộng thị trường mà còn làm thay đổi bản chất của nó."
              },
              {
                "id": "t219-p4-p2s4",
                "en": "Some scholars describe a process of \"conventionalisation,\" in which organic farming increasingly resembles the industrial agriculture it once defined itself against: large-scale, specialised and dependent on long supply chains.",
                "vi": "Một số học giả mô tả quá trình \"thông thường hóa\", trong đó nông nghiệp hữu cơ ngày càng giống với nền nông nghiệp công nghiệp mà nó từng đối lập: quy mô lớn, chuyên môn hóa và phụ thuộc vào các chuỗi cung ứng dài."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t219-p4-p3s1",
                "en": "Why do consumers choose organic products?",
                "vi": "Vì sao người tiêu dùng lại lựa chọn sản phẩm hữu cơ?"
              },
              {
                "id": "t219-p4-p3s2",
                "en": "Surveys across many countries consistently identify health as the most commonly cited motive, followed by concerns about the environment, animal welfare and, for some, taste.",
                "vi": "Các cuộc khảo sát ở nhiều quốc gia luôn xác định sức khỏe là động cơ được nhắc đến nhiều nhất, theo sau là mối quan tâm về môi trường, phúc lợi động vật và với một số người là hương vị."
              },
              {
                "id": "t219-p4-p3s3",
                "en": "When asked directly, respondents frequently express the belief that organic food is more nutritious or safer, although the scientific evidence for nutritional superiority remains limited.",
                "vi": "Khi được hỏi trực tiếp, người tham gia thường bày tỏ niềm tin rằng thực phẩm hữu cơ bổ dưỡng hoặc an toàn hơn, dù bằng chứng khoa học về sự vượt trội dinh dưỡng vẫn còn hạn chế."
              },
              {
                "id": "t219-p4-p3s4",
                "en": "Others describe buying organic as a way of supporting farming practices they consider more responsible.",
                "vi": "Những người khác mô tả việc mua đồ hữu cơ là cách ủng hộ các phương thức canh tác mà họ cho là có trách nhiệm hơn."
              },
              {
                "id": "t219-p4-p3s5",
                "en": "Some shoppers also say that organic food simply makes them feel they are making a better choice for their families.",
                "vi": "Một số người mua sắm cũng nói rằng thực phẩm hữu cơ đơn giản giúp họ cảm thấy mình đang lựa chọn điều tốt hơn cho gia đình."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t219-p4-p4s1",
                "en": "Yet stated preferences do not always translate into purchases.",
                "vi": "Tuy nhiên, sở thích được nêu ra không phải lúc nào cũng chuyển hóa thành hành vi mua hàng."
              },
              {
                "id": "t219-p4-p4s2",
                "en": "Many shoppers who express favourable views towards organic food buy it only occasionally, a pattern researchers call the attitude-behaviour gap.",
                "vi": "Nhiều người mua bày tỏ thái độ tích cực với thực phẩm hữu cơ nhưng chỉ mua thỉnh thoảng, một hiện tượng mà các nhà nghiên cứu gọi là khoảng cách thái độ - hành vi."
              },
              {
                "id": "t219-p4-p4s3",
                "en": "Price is the most frequently mentioned barrier, but it is not the only one.",
                "vi": "Giá cả là rào cản được nhắc đến thường xuyên nhất, nhưng đó không phải trở ngại duy nhất."
              },
              {
                "id": "t219-p4-p4s4",
                "en": "Some respondents question whether organic labels can be trusted, particularly for imported products, while others report that organic options are not consistently available where they shop.",
                "vi": "Một số người nghi ngờ liệu các nhãn mác hữu cơ có đáng tin cậy hay không, đặc biệt với hàng nhập khẩu, trong khi những người khác phản ánh rằng lựa chọn hữu cơ không phải lúc nào cũng có sẵn ở nơi họ mua sắm."
              },
              {
                "id": "t219-p4-p4s5",
                "en": "A minority express outright scepticism, regarding the organic premium as little more than a marketing strategy.",
                "vi": "Một thiểu số bày tỏ sự hoài nghi thẳng thắn, coi mức giá chênh lệch của đồ hữu cơ chẳng khác nào một chiêu thức tiếp thị."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t219-p4-p5s1",
                "en": "Responses also vary considerably between groups.",
                "vi": "Phản hồi cũng khác nhau đáng kể giữa các nhóm đối tượng."
              },
              {
                "id": "t219-p4-p5s2",
                "en": "Younger, more educated and higher-income consumers tend to report more frequent purchases, though the spread of discount ranges may be narrowing this gap.",
                "vi": "Người tiêu dùng trẻ tuổi, có học vấn cao và thu nhập khá hơn thường cho biết họ mua thường xuyên hơn, dù sự phổ biến của các dòng hàng giảm giá có thể đang thu hẹp khoảng cách này."
              },
              {
                "id": "t219-p4-p5s3",
                "en": "Parents of young children often say they buy organic products specifically for their children, even when they rarely buy them for themselves, suggesting that perceived risk shapes choices as much as general preference does.",
                "vi": "Cha mẹ có con nhỏ thường nói họ mua sản phẩm hữu cơ riêng cho con cái, ngay cả khi hiếm khi mua cho bản thân, cho thấy nhận thức về rủi ro định hình lựa chọn nhiều ngang với sở thích chung."
              },
              {
                "id": "t219-p4-p5s4",
                "en": "Older consumers, by contrast, are more likely to cite habit or price as reasons for not buying organic.",
                "vi": "Ngược lại, người tiêu dùng lớn tuổi có xu hướng viện dẫn thói quen hoặc giá cả làm lý do không mua đồ hữu cơ."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t219-p4-p6s1",
                "en": "For farmers, supermarket demand has been a mixed blessing.",
                "vi": "Đối với người nông dân, nhu cầu từ siêu thị là một con dao hai lưỡi."
              },
              {
                "id": "t219-p4-p6s2",
                "en": "Large retailers offer access to vast numbers of consumers, but they also exert strong pressure on prices and require consistent volumes and standards that small producers can struggle to meet.",
                "vi": "Các nhà bán lẻ lớn mang lại khả năng tiếp cận lượng khách hàng khổng lồ, nhưng đồng thời cũng gây áp lực mạnh lên giá bán và đòi hỏi sản lượng cùng tiêu chuẩn ổn định mà các hộ sản xuất nhỏ khó lòng đáp ứng."
              },
              {
                "id": "t219-p4-p6s3",
                "en": "Some small farmers have therefore turned to alternative channels, such as box schemes and direct sales.",
                "vi": "Do đó, một số nông dân quy mô nhỏ đã chuyển sang các kênh thay thế, chẳng hạn như mô hình giao hộp nông sản định kỳ và bán hàng trực tiếp."
              },
              {
                "id": "t219-p4-p6s4",
                "en": "Through these, they retain more control over prices and can communicate their values directly to customers.",
                "vi": "Thông qua các kênh này, họ giữ được nhiều quyền kiểm soát giá cả hơn và có thể truyền đạt trực tiếp giá trị của mình tới khách hàng."
              },
              {
                "id": "t219-p4-p6s5",
                "en": "Others have formed cooperatives to negotiate collectively with large buyers.",
                "vi": "Những người khác đã thành lập hợp tác xã để đàm phán tập thể với các đơn vị thu mua lớn."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t219-p4-p7s1",
                "en": "The mainstreaming of organic food thus presents a paradox.",
                "vi": "Vì thế, việc thực phẩm hữu cơ trở nên phổ biến đại trà đặt ra một nghịch lý."
              },
              {
                "id": "t219-p4-p7s2",
                "en": "Its growth in supermarkets has made organic products more accessible than ever, yet the same process may dilute some of the values that originally distinguished the movement.",
                "vi": "Sự phát triển của nó trong các siêu thị giúp sản phẩm hữu cơ dễ tiếp cận hơn bao giờ hết, nhưng chính quá trình đó có thể làm phai nhạt một số giá trị vốn làm nên bản sắc ban đầu của phong trào này."
              },
              {
                "id": "t219-p4-p7s3",
                "en": "Whether consumers will continue to pay a premium for products that increasingly resemble conventional ones, apart from the label itself, may depend on how far they continue to trust what that label represents.",
                "vi": "Liệu người tiêu dùng có tiếp tục trả giá cao hơn cho những sản phẩm ngày càng giống hàng thông thường ngoài tấm nhãn mác hay không có thể phụ thuộc vào mức độ họ còn tin tưởng vào ý nghĩa đại diện của tấm nhãn đó."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t219-q31",
            "num": 31,
            "statement": "According to the passage, how have supermarkets helped expand the organic market?",
            "options": [
              {
                "letter": "A",
                "text": "By buying out the specialist shops that once sold organic food"
              },
              {
                "letter": "B",
                "text": "Cheaper own-brand lines reached shoppers avoiding specialist stores"
              },
              {
                "letter": "C",
                "text": "By persuading farmers to abandon long supply chains entirely"
              },
              {
                "letter": "D",
                "text": "By convincing shoppers that organic food is more nutritious"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là B. Đoạn 2 nêu rõ bằng cách tung ra các dòng hữu cơ nhãn hiệu riêng, các nhà bán lẻ lớn đã hạ giá thành và tiếp cận được những khách hàng vốn không bao giờ đến cửa hàng chuyên doanh."
          },
          {
            "id": "t219-q32",
            "num": 32,
            "statement": "The word \"confined\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "restricted"
              },
              {
                "letter": "B",
                "text": "displayed"
              },
              {
                "letter": "C",
                "text": "imprisoned"
              },
              {
                "letter": "D",
                "text": "verified"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p4-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là A. Trong Đoạn 1, \"confined\" (trước đây chỉ giới hạn trong các cửa hàng chuyên doanh và chợ nông sản) gần nghĩa nhất với \"restricted\"."
          },
          {
            "id": "t219-q33",
            "num": 33,
            "statement": "What can be inferred from paragraph 2 about \"conventionalisation\"?",
            "options": [
              {
                "letter": "A",
                "text": "Long supply chains caused supermarkets to start selling organic food"
              },
              {
                "letter": "B",
                "text": "Large retailers have reduced the prices of organic products"
              },
              {
                "letter": "C",
                "text": "It proves organic farming is now identical to industrial agriculture"
              },
              {
                "letter": "D",
                "text": "Organic farming's growth may have eroded what originally made it distinctive"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t219-p4-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là D. Đoạn 2 mô tả quá trình \"conventionalisation\" khiến nông nghiệp hữu cơ ngày càng giống nông nghiệp công nghiệp quy mô lớn, suy ra sự tăng trưởng này có thể đã làm phai nhạt những nét đặc trưng ban đầu của nó."
          },
          {
            "id": "t219-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Small organic farmers should stop selling to large supermarkets"
              },
              {
                "letter": "B",
                "text": "Supermarkets have destroyed the organic movement's original values completely"
              },
              {
                "letter": "C",
                "text": "Organic food's supermarket growth brings wider access but raises new tensions"
              },
              {
                "letter": "D",
                "text": "Health is the only reason consumers buy organic food"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p4-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Xuyên suốt bài đọc (từ Đoạn 1-2 đến Đoạn 6-7), luận điểm trung tâm là sự mở rộng ở siêu thị giúp thực phẩm hữu cơ dễ tiếp cận hơn nhưng đồng thời làm nảy sinh nhiều mâu thuẫn mới về giá trị và sản xuất."
          },
          {
            "id": "t219-q35",
            "num": 35,
            "statement": "The word \"they\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "large retailers"
              },
              {
                "letter": "B",
                "text": "alternative channels"
              },
              {
                "letter": "C",
                "text": "direct sales"
              },
              {
                "letter": "D",
                "text": "small farmers"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t219-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là D. Trong Đoạn 6, câu trước nhắc tới \"Some small farmers\" chuyển sang bán hàng trực tiếp, nên \"they\" ở câu sau (\"Through these, they retain more control...\") chỉ \"small farmers\"."
          },
          {
            "id": "t219-q36",
            "num": 36,
            "statement": "According to the passage, which motive do surveys most often identify?",
            "options": [
              {
                "letter": "A",
                "text": "Health, ahead of environmental and other concerns"
              },
              {
                "letter": "B",
                "text": "A preference for the taste of organic food"
              },
              {
                "letter": "C",
                "text": "Support for farming practices considered more responsible"
              },
              {
                "letter": "D",
                "text": "Concern for animal welfare on farms"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là A. Đoạn 3 khẳng định các cuộc khảo sát ở nhiều quốc gia luôn xác định sức khỏe (\"health\") là động cơ được nhắc đến nhiều nhất, đứng trước môi trường, phúc lợi động vật và hương vị."
          },
          {
            "id": "t219-q37",
            "num": 37,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Some consumers doubt whether labels on imported products are reliable"
              },
              {
                "letter": "B",
                "text": "Demand for organic food is growing in parts of Asia"
              },
              {
                "letter": "C",
                "text": "Organic food is cheaper than conventional food in some countries"
              },
              {
                "letter": "D",
                "text": "Box schemes allow farmers to sell directly to customers"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t219-p4-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Bài viết chỉ đề cập mức giá cao hơn (\"organic premium\", rào cản giá cả) của thực phẩm hữu cơ, không hề nói rằng thực phẩm hữu cơ rẻ hơn thực phẩm thông thường ở một số nước."
          },
          {
            "id": "t219-q38",
            "num": 38,
            "statement": "The word \"dilute\" in paragraph 7 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "weaken"
              },
              {
                "letter": "B",
                "text": "delay"
              },
              {
                "letter": "C",
                "text": "promote"
              },
              {
                "letter": "D",
                "text": "destroy"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t219-p4-p7s2",
            "location": "Đoạn 7",
            "explain": "Đáp án đúng là A. Trong Đoạn 7, động từ \"dilute\" (làm phai nhạt một số giá trị cốt lõi của phong trào) đồng nghĩa với \"weaken\" (làm suy yếu)."
          },
          {
            "id": "t219-q39",
            "num": 39,
            "statement": "According to the passage, what is the \"attitude-behaviour gap\"?",
            "options": [
              {
                "letter": "A",
                "text": "Favourable views of organic food not matched by regular buying"
              },
              {
                "letter": "B",
                "text": "The price difference between organic and conventional products"
              },
              {
                "letter": "C",
                "text": "Shoppers' refusal to trust organic labels on any imported product"
              },
              {
                "letter": "D",
                "text": "Supermarkets failing to stock organic products consistently"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t219-p4-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án đúng là A. Đoạn 4 giải thích \"attitude-behaviour gap\" là tình trạng nhiều người mua bày tỏ thái độ tích cực với thực phẩm hữu cơ nhưng chỉ mua thỉnh thoảng chứ không mua thường xuyên."
          },
          {
            "id": "t219-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By arguing that consumers should avoid organic products in supermarkets"
              },
              {
                "letter": "B",
                "text": "By describing how organic food is grown on large farms"
              },
              {
                "letter": "C",
                "text": "By comparing organic sales figures across different continents"
              },
              {
                "letter": "D",
                "text": "By tracing organic food's growth, consumer views and resulting tensions"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t219-p4-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là D. Tác giả phát triển lập luận theo trình tự: mô tả sự phát triển của thực phẩm hữu cơ trong siêu thị (Đoạn 1-2), phân tích quan điểm người tiêu dùng (Đoạn 3-5) và nêu ra các hệ quả, nghịch lý đi kèm (Đoạn 6-7)."
          }
        ],
        "supportVocab": [
          {
            "word": "mainstream",
            "meaning": "phổ thông, đại chúng"
          },
          {
            "word": "conventionalisation",
            "meaning": "sự thông thường hóa (giống sản xuất công nghiệp)"
          },
          {
            "word": "nutritious",
            "meaning": "bổ dưỡng"
          },
          {
            "word": "scepticism",
            "meaning": "sự hoài nghi"
          },
          {
            "word": "collective",
            "meaning": "tập thể, chung"
          },
          {
            "word": "paradox",
            "meaning": "nghịch lý"
          }
        ],
        "keywordTable": [
          {
            "q": "confined",
            "p": "restricted",
            "vi": "bị giới hạn, bó hẹp",
            "ipa": "/kənˈfaɪnd/ — /rɪˈstrɪktɪd/"
          },
          {
            "q": "dilute",
            "p": "weaken",
            "vi": "làm phai nhạt, làm suy yếu",
            "ipa": "/daɪˈluːt/ — /ˈwiːkən/"
          },
          {
            "q": "own-brand organic ranges",
            "p": "cheaper own-brand lines",
            "vi": "dòng sản phẩm hữu cơ nhãn hiệu riêng giá rẻ hơn",
            "ipa": "/ˌəʊn ˈbrænd/ — /ˈtʃiːpə(r) ˈlaɪnz/"
          },
          {
            "q": "resembles the industrial agriculture",
            "p": "eroded what originally made it distinctive",
            "vi": "đánh mất nét khác biệt ban đầu",
            "ipa": "/rɪˈzemblz/ — /ɪˈrəʊdɪd/"
          },
          {
            "q": "express favourable views ... buy occasionally",
            "p": "attitude-behaviour gap",
            "vi": "khoảng cách giữa thái độ và hành vi mua",
            "ipa": "/ˈfeɪvərəbl vjuːz/ — /ˈætɪtjuːd bɪˈheɪvjə(r) ɡæp/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-06",
    "testNumber": "06",
    "title": "Đề VSTEP Reading 06",
    "sourceFile": "vstep-owl-de-reading-220.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t220-p1",
        "testId": "vstep-reading-06",
        "testNumber": "06",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Finding Our Way: Satellite Navigation in Daily Life",
        "titleVi": "Tìm đường: Định vị vệ tinh trong đời sống hằng ngày",
        "scanTerms": [
          "Global Positioning System",
          "Europe's Galileo",
          "China's BeiDou",
          "United States",
          "Earth",
          "GPS"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t220-p1-p1s1",
                "en": "Not so long ago, travellers who wanted to find their way in an unfamiliar place had to rely on paper maps, road signs or directions from local people.",
                "vi": "Cách đây chưa lâu, những người lữ hành muốn tìm đường ở một nơi xa lạ phải dựa vào bản đồ giấy, biển chỉ dẫn hoặc hỏi đường người dân địa phương."
              },
              {
                "id": "t220-p1-p1s2",
                "en": "Paper maps were often difficult to fold and quickly became out of date as new roads were built.",
                "vi": "Bản đồ giấy thường khó gấp và nhanh chóng trở nên lỗi thời khi những con đường mới được xây dựng."
              },
              {
                "id": "t220-p1-p1s3",
                "en": "Today, most people simply take out their phones.",
                "vi": "Ngày nay, hầu hết mọi người chỉ việc rút điện thoại ra."
              },
              {
                "id": "t220-p1-p1s4",
                "en": "Satellite navigation, often called GPS, has become so common that many of us use it every day, whether we are driving to work, walking to a restaurant or ordering a taxi.",
                "vi": "Định vị vệ tinh, thường gọi là GPS, đã trở nên phổ biến đến mức nhiều người trong chúng ta sử dụng nó mỗi ngày, dù đang lái xe đi làm, đi bộ tới nhà hàng hay gọi taxi."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t220-p1-p2s1",
                "en": "GPS stands for Global Positioning System.",
                "vi": "GPS là viết tắt của Hệ thống Định vị Toàn cầu."
              },
              {
                "id": "t220-p1-p2s2",
                "en": "It was developed by the United States military, and the first satellites were launched in the 1970s.",
                "vi": "Nó được phát triển bởi quân đội Hoa Kỳ và các vệ tinh đầu tiên được phóng lên vào thập niên 1970."
              },
              {
                "id": "t220-p1-p2s3",
                "en": "The system became widely available for civilian use in the 1990s.",
                "vi": "Hệ thống bắt đầu được phổ biến rộng rãi cho mục đích dân sự vào thập niên 1990."
              },
              {
                "id": "t220-p1-p2s4",
                "en": "It works using a network of about thirty satellites that circle the Earth.",
                "vi": "Nó hoạt động nhờ một mạng lưới gồm khoảng ba mươi vệ tinh quay quanh Trái Đất."
              },
              {
                "id": "t220-p1-p2s5",
                "en": "A GPS receiver, such as the one inside a smartphone, picks up signals from at least four of these satellites and uses the time each signal takes to arrive to calculate its exact position.",
                "vi": "Một bộ thu GPS, chẳng hạn như bộ thu bên trong điện thoại thông minh, thu nhận tín hiệu từ ít nhất bốn vệ tinh trong số này và sử dụng thời gian mỗi tín hiệu truyền tới để tính toán vị trí chính xác của mình."
              },
              {
                "id": "t220-p1-p2s6",
                "en": "Each satellite carries very accurate clocks, because even tiny timing errors could lead to large mistakes in position.",
                "vi": "Mỗi vệ tinh đều mang theo đồng hồ cực kỳ chính xác, bởi ngay cả những sai lệch thời gian nhỏ nhất cũng có thể dẫn đến sai số lớn về vị trí."
              },
              {
                "id": "t220-p1-p2s7",
                "en": "Other countries and regions have since built similar systems, including Europe's Galileo and China's BeiDou.",
                "vi": "Các quốc gia và khu vực khác từ đó cũng đã xây dựng những hệ thống tương tự, bao gồm Galileo của châu Âu và BeiDou của Trung Quốc."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t220-p1-p3s1",
                "en": "Navigation devices have brought many benefits.",
                "vi": "Các thiết bị dẫn đường đã mang lại nhiều lợi ích."
              },
              {
                "id": "t220-p1-p3s2",
                "en": "Delivery drivers can find addresses quickly, emergency services can locate people who need help, and farmers use satellite positioning to plant crops more accurately.",
                "vi": "Tài xế giao hàng có thể tìm địa chỉ nhanh chóng, lực lượng cứu hộ có thể xác định vị trí người cần giúp đỡ, và nông dân dùng định vị vệ tinh để gieo trồng chính xác hơn."
              },
              {
                "id": "t220-p1-p3s3",
                "en": "For ordinary travellers, apps can suggest the fastest route, warn about traffic jams and even show the location of nearby petrol stations or cafés.",
                "vi": "Với người đi lại thông thường, ứng dụng có thể gợi ý tuyến đường nhanh nhất, cảnh báo tắc đường và thậm chí hiển thị vị trí các trạm xăng hoặc quán cà phê gần đó."
              },
              {
                "id": "t220-p1-p3s4",
                "en": "Hikers and sailors also use special GPS devices that work far from mobile phone networks.",
                "vi": "Người đi bộ đường dài và thủy thủ cũng dùng các thiết bị GPS chuyên dụng hoạt động ở những nơi xa vùng phủ sóng điện thoại di động."
              },
              {
                "id": "t220-p1-p3s5",
                "en": "Many people say they would feel lost, quite literally, without them.",
                "vi": "Nhiều người nói rằng họ sẽ thấy lạc lối, theo đúng nghĩa đen, nếu thiếu chúng."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t220-p1-p4s1",
                "en": "However, some researchers worry that relying too much on GPS may affect our natural sense of direction.",
                "vi": "Tuy nhiên, một số nhà nghiên cứu lo ngại rằng việc phụ thuộc quá nhiều vào GPS có thể ảnh hưởng đến khả năng định hướng tự nhiên của chúng ta."
              },
              {
                "id": "t220-p1-p4s2",
                "en": "In one study, people who followed turn-by-turn instructions remembered less about the route afterwards than those who used a paper map.",
                "vi": "Trong một nghiên cứu, những người làm theo chỉ dẫn từng ngã rẽ nhớ được ít thông tin về lộ trình hơn sau đó so với những người dùng bản đồ giấy."
              },
              {
                "id": "t220-p1-p4s3",
                "en": "Some scientists believe that regularly finding our own way helps to exercise parts of the brain involved in memory.",
                "vi": "Một số nhà khoa học tin rằng việc thường xuyên tự tìm đường giúp rèn luyện các vùng não liên quan đến trí nhớ."
              },
              {
                "id": "t220-p1-p4s4",
                "en": "There are also stories of drivers who followed their devices so closely that they ended up in rivers or on roads that were closed.",
                "vi": "Cũng có những câu chuyện về các tài xế tin theo thiết bị sát sao đến mức lao xuống sông hoặc đi vào những đoạn đường đang đóng."
              },
              {
                "id": "t220-p1-p4s5",
                "en": "Others point out that many people now feel nervous travelling without their phones.",
                "vi": "Những người khác chỉ ra rằng nhiều người hiện cảm thấy lo lắng khi đi đâu mà không có điện thoại."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t220-p1-p5s1",
                "en": "Experts do not suggest that people should stop using navigation devices.",
                "vi": "Các chuyên gia không đề xuất mọi người ngừng sử dụng thiết bị dẫn đường."
              },
              {
                "id": "t220-p1-p5s2",
                "en": "Instead, they recommend using them more carefully.",
                "vi": "Thay vào đó, họ khuyên nên sử dụng chúng một cách thận trọng hơn."
              },
              {
                "id": "t220-p1-p5s3",
                "en": "For example, travellers can look at the whole route on a map before starting their journey, or try to find their way without help on familiar trips.",
                "vi": "Chẳng hạn, người đi đường có thể xem toàn bộ lộ trình trên bản đồ trước khi khởi hành, hoặc thử tự tìm đường trên những chặng quen thuộc."
              },
              {
                "id": "t220-p1-p5s4",
                "en": "Learning to notice landmarks, such as tall buildings or rivers, can also help.",
                "vi": "Học cách để ý các mốc nhận diện, như tòa nhà cao tầng hay dòng sông, cũng có thể giúp ích."
              },
              {
                "id": "t220-p1-p5s5",
                "en": "In this way, they can enjoy the convenience of modern technology while still keeping their own navigation skills sharp.",
                "vi": "Nhờ vậy, họ có thể tận hưởng sự tiện lợi của công nghệ hiện đại mà vẫn giữ cho kỹ năng định hướng của bản thân luôn sắc bén."
              },
              {
                "id": "t220-p1-p5s6",
                "en": "Some parents also encourage children to learn how to read a map, just in case.",
                "vi": "Một số phụ huynh cũng khuyến khích trẻ em học cách đọc bản đồ, đề phòng trường hợp cần dùng đến."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t220-q1",
            "num": 1,
            "statement": "According to the passage, how does a GPS receiver work out its position?",
            "options": [
              {
                "letter": "A",
                "text": "It measures how long signals from several satellites take to arrive"
              },
              {
                "letter": "B",
                "text": "It sends its own signal to a station on the ground"
              },
              {
                "letter": "C",
                "text": "It uses the phone's camera to recognise nearby buildings"
              },
              {
                "letter": "D",
                "text": "It connects to the closest of thirty satellites only"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p1-p2s5",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là A. Đoạn 2 giải thích bộ thu GPS nhận tín hiệu từ ít nhất bốn vệ tinh và dùng thời gian mỗi tín hiệu truyền tới để tính toán vị trí chính xác."
          },
          {
            "id": "t220-q2",
            "num": 2,
            "statement": "The word \"unfamiliar\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "unknown"
              },
              {
                "letter": "B",
                "text": "crowded"
              },
              {
                "letter": "C",
                "text": "dangerous"
              },
              {
                "letter": "D",
                "text": "unfriendly"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p1-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là A. Trong Đoạn 1, \"unfamiliar\" (một nơi xa lạ, chưa từng biết) gần nghĩa nhất với \"unknown\"."
          },
          {
            "id": "t220-q3",
            "num": 3,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "How the US military developed satellites in the 1970s"
              },
              {
                "letter": "B",
                "text": "Why paper maps are better than satellite navigation"
              },
              {
                "letter": "C",
                "text": "How GPS works, its benefits, and why to use it wisely"
              },
              {
                "letter": "D",
                "text": "Why drivers who follow GPS often have accidents"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t220-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án đúng là C. Toàn bài (từ Đoạn 1 đến Đoạn 5) giới thiệu cách GPS hoạt động, các lợi ích thực tế, nguy cơ khi lệ thuộc và cách sử dụng nó một cách khôn ngoan."
          },
          {
            "id": "t220-q4",
            "num": 4,
            "statement": "According to the passage, how do farmers use satellite positioning?",
            "options": [
              {
                "letter": "A",
                "text": "To find the fastest routes to local markets"
              },
              {
                "letter": "B",
                "text": "To plant their crops in more precise positions"
              },
              {
                "letter": "C",
                "text": "To locate workers who need emergency help"
              },
              {
                "letter": "D",
                "text": "To warn other farmers about traffic jams"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là B. Đoạn 3 cho biết nông dân sử dụng định vị vệ tinh để gieo trồng cây cối chính xác hơn (\"plant crops more accurately\")."
          },
          {
            "id": "t220-q5",
            "num": 5,
            "statement": "The word \"they\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "travellers"
              },
              {
                "letter": "B",
                "text": "the experts"
              },
              {
                "letter": "C",
                "text": "navigation devices"
              },
              {
                "letter": "D",
                "text": "tall buildings"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t220-p1-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là A. Trong Đoạn 5, ở câu \"In this way, they can enjoy the convenience...\", đại từ \"they\" thay thế cho \"travellers\" đã được đề cập trước đó trong đoạn."
          },
          {
            "id": "t220-q6",
            "num": 6,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Europe has developed its own satellite navigation system"
              },
              {
                "letter": "B",
                "text": "GPS signals cannot be received inside tall buildings"
              },
              {
                "letter": "C",
                "text": "Some drivers have ended up in rivers by following devices"
              },
              {
                "letter": "D",
                "text": "Navigation apps can warn drivers about traffic jams"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t220-p1-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là B. Đoạn 3 nhắc đến tìm trạm xăng, quán cà phê và thiết bị dùng ngoài vùng phủ sóng di động, nhưng cả bài không hề nói tín hiệu GPS không thể thu được bên trong các tòa nhà cao tầng."
          },
          {
            "id": "t220-q7",
            "num": 7,
            "statement": "What can be inferred from paragraph 4 about people who use paper maps?",
            "options": [
              {
                "letter": "A",
                "text": "Remembering routes well is what makes them choose paper maps"
              },
              {
                "letter": "B",
                "text": "They never get lost when travelling to new places"
              },
              {
                "letter": "C",
                "text": "They may remember a route better than GPS users do"
              },
              {
                "letter": "D",
                "text": "Some scientists believe finding our way exercises the brain"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t220-p1-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là C. Đoạn 4 dẫn nghiên cứu cho thấy người đi theo chỉ dẫn từng ngã rẽ nhớ ít thông tin tuyến đường hơn người dùng bản đồ giấy, suy ra người dùng bản đồ giấy có thể nhớ đường tốt hơn người dùng GPS."
          },
          {
            "id": "t220-q8",
            "num": 8,
            "statement": "According to the passage, who originally developed GPS?",
            "options": [
              {
                "letter": "A",
                "text": "The armed forces of the United States"
              },
              {
                "letter": "B",
                "text": "European scientists working on the Galileo project"
              },
              {
                "letter": "C",
                "text": "Smartphone makers who needed location services"
              },
              {
                "letter": "D",
                "text": "A Chinese company that later built BeiDou"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là A. Câu thứ hai của Đoạn 2 nêu rõ GPS được phát triển bởi quân đội Hoa Kỳ (\"the United States military\")."
          },
          {
            "id": "t220-q9",
            "num": 9,
            "statement": "The word \"locate\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "rescue"
              },
              {
                "letter": "B",
                "text": "contact"
              },
              {
                "letter": "C",
                "text": "move"
              },
              {
                "letter": "D",
                "text": "track down"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là D. Trong Đoạn 3, động từ \"locate\" (xác định vị trí người cần giúp đỡ) đồng nghĩa với \"track down\" (tìm ra vị trí)."
          },
          {
            "id": "t220-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To explain how satellites are launched into space"
              },
              {
                "letter": "B",
                "text": "To persuade readers to stop using navigation apps"
              },
              {
                "letter": "C",
                "text": "To compare Europe's and China's navigation systems"
              },
              {
                "letter": "D",
                "text": "To describe GPS and encourage its careful use"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p1-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là D. Xuyên suốt bài từ Đoạn 1 đến Đoạn 5, tác giả nhằm mục đích mô tả hệ thống GPS và khuyến khích mọi người sử dụng nó một cách thận trọng."
          }
        ],
        "supportVocab": [
          {
            "word": "navigation",
            "meaning": "sự dẫn đường, định vị"
          },
          {
            "word": "civilian",
            "meaning": "dân sự, thường dân"
          },
          {
            "word": "receiver",
            "meaning": "bộ thu (tín hiệu)"
          },
          {
            "word": "turn-by-turn",
            "meaning": "chỉ dẫn từng ngã rẽ / từng bước"
          },
          {
            "word": "landmark",
            "meaning": "mốc địa lý, điểm nhận diện"
          },
          {
            "word": "convenience",
            "meaning": "sự tiện lợi"
          }
        ],
        "keywordTable": [
          {
            "q": "unfamiliar",
            "p": "unknown",
            "vi": "xa lạ, chưa quen biết",
            "ipa": "/ˌʌnfəˈmɪliə(r)/ — /ˌʌnˈnəʊn/"
          },
          {
            "q": "locate",
            "p": "track down",
            "vi": "xác định vị trí, tìm ra",
            "ipa": "/ləʊˈkeɪt/ — /træk daʊn/"
          },
          {
            "q": "United States military",
            "p": "armed forces of the United States",
            "vi": "quân đội Hoa Kỳ",
            "ipa": "/ˈmɪlɪtəri/ — /ɑːmd ˈfɔːsɪz/"
          },
          {
            "q": "plant crops more accurately",
            "p": "in more precise positions",
            "vi": "gieo trồng chính xác hơn",
            "ipa": "/ˈækjərətli/ — /prɪˈsaɪs pəˈzɪʃnz/"
          },
          {
            "q": "use ... more carefully",
            "p": "encourage its careful use",
            "vi": "sử dụng một cách cẩn trọng",
            "ipa": "/ˈkeəfəli/ — /ˈkeəfl juːs/"
          }
        ]
      },
      {
        "id": "t220-p2",
        "testId": "vstep-reading-06",
        "testNumber": "06",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "The Developing Brain: Early Windows and Lifelong Change",
        "titleVi": "Bộ não đang phát triển: Giai đoạn đầu đời và sự thay đổi suốt đời",
        "scanTerms": [
          "Romania",
          "London"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t220-p2-p1s1",
                "en": "At birth, the human brain is remarkably unfinished.",
                "vi": "Khi chào đời, bộ não con người vẫn còn rất chưa hoàn thiện."
              },
              {
                "id": "t220-p2-p1s2",
                "en": "It weighs roughly a quarter of its eventual adult mass, yet by around the age of six it has reached about ninety percent of its final size.",
                "vi": "Nó chỉ nặng khoảng một phần tư khối lượng lúc trưởng thành, nhưng đến khoảng sáu tuổi đã đạt tới khoảng chín mươi phần trăm kích thước cuối cùng."
              },
              {
                "id": "t220-p2-p1s3",
                "en": "This rapid growth reflects not so much the addition of new neurons, most of which are already present at birth, as an explosion in the connections between them.",
                "vi": "Sự tăng trưởng nhanh chóng này không hẳn phản ánh việc bổ sung thêm các tế bào thần kinh mới, vốn phần lớn đã hiện diện sẵn từ lúc sinh, mà là sự bùng nổ của các kết nối giữa chúng."
              },
              {
                "id": "t220-p2-p1s4",
                "en": "By some estimates, a young child's brain may form more than a million new neural connections every second during the earliest years.",
                "vi": "Theo một số ước tính, não của một đứa trẻ nhỏ có thể hình thành hơn một triệu kết nối thần kinh mới mỗi giây trong những năm đầu đời."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t220-p2-p2s1",
                "en": "Not all of these connections survive.",
                "vi": "Không phải tất cả các kết nối này đều tồn tại lâu dài."
              },
              {
                "id": "t220-p2-p2s2",
                "en": "During childhood and adolescence, the brain undergoes a process known as synaptic pruning, in which connections that are used frequently are strengthened while those that are rarely used are gradually eliminated.",
                "vi": "Trong suốt thời thơ ấu và tuổi vị thành niên, bộ não trải qua một quá trình gọi là cắt tỉa khớp thần kinh, trong đó những kết nối được sử dụng thường xuyên sẽ được củng cố còn những kết nối hiếm khi dùng đến sẽ dần bị loại bỏ."
              },
              {
                "id": "t220-p2-p2s3",
                "en": "Often summarised as \"use it or lose it,\" this process allows the brain to become more efficient, shaping itself around the demands of a particular environment.",
                "vi": "Thường được tóm gọn là \"dùng hoặc mất\", quá trình này giúp bộ não trở nên hiệu quả hơn, tự định hình theo những đòi hỏi của một môi trường cụ thể."
              },
              {
                "id": "t220-p2-p2s4",
                "en": "In this sense, the developing brain is not simply following a fixed genetic blueprint but is continually being sculpted by experience.",
                "vi": "Theo nghĩa này, bộ não đang phát triển không chỉ làm theo một bản thiết kế di truyền cố định mà liên tục được nhào nặn bởi trải nghiệm."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t220-p2-p3s1",
                "en": "Certain abilities appear to depend on experience occurring within particular windows of time, often called sensitive periods.",
                "vi": "Một số khả năng dường như phụ thuộc vào việc trải nghiệm diễn ra trong những khoảng thời gian nhất định, thường gọi là giai đoạn nhạy cảm."
              },
              {
                "id": "t220-p2-p3s2",
                "en": "Vision offers a striking example: infants born with cataracts that are not removed early may experience lasting visual impairment even after later surgery.",
                "vi": "Thị giác mang lại một ví dụ rõ rệt: trẻ sơ sinh bị đục thủy tinh thể bẩm sinh nếu không được phẫu thuật sớm có thể bị suy giảm thị lực vĩnh viễn ngay cả khi được mổ về sau."
              },
              {
                "id": "t220-p2-p3s3",
                "en": "Language shows a similar, if less rigid, pattern.",
                "vi": "Ngôn ngữ cũng cho thấy mô hình tương tự, dù ít cứng nhắc hơn."
              },
              {
                "id": "t220-p2-p3s4",
                "en": "Children exposed to a second language early typically acquire native-like pronunciation more easily than those who begin as adults, although older learners often progress faster at first in grammar and vocabulary.",
                "vi": "Trẻ em tiếp xúc sớm với ngôn ngữ thứ hai thường đạt được phát âm giống người bản xứ dễ dàng hơn so với người bắt đầu học khi trưởng thành, mặc dù người học lớn tuổi thường tiến bộ nhanh hơn lúc đầu về ngữ pháp và từ vựng."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t220-p2-p4s1",
                "en": "Research on children raised in severely deprived institutional settings has illustrated how much early environment matters.",
                "vi": "Nghiên cứu về trẻ em lớn lên trong các cơ sở nuôi dưỡng thiếu thốn nghiêm trọng đã minh họa môi trường đầu đời quan trọng đến mức nào."
              },
              {
                "id": "t220-p2-p4s2",
                "en": "In one long-term study in Romania, children who were moved from orphanages into foster families showed better cognitive and emotional outcomes than those who remained, and those placed earlier generally fared better than those placed later.",
                "vi": "Trong một nghiên cứu dài hạn ở Romania, những trẻ được chuyển từ trại trẻ mồ côi sang sống cùng gia đình nhận nuôi có kết quả nhận thức và cảm xúc tốt hơn những trẻ ở lại, và những em được chuyển đi sớm hơn nhìn chung phát triển tốt hơn những em chuyển muộn hơn."
              },
              {
                "id": "t220-p2-p4s3",
                "en": "Such findings have influenced child welfare policies in many countries.",
                "vi": "Những phát hiện như vậy đã tác động đến chính sách phúc lợi trẻ em ở nhiều quốc gia."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t220-p2-p5s1",
                "en": "These insights have also fuelled a popular belief that the first three years of life determine a child's future, and that missing this window causes irreversible damage.",
                "vi": "Những hiểu biết này cũng thổi bùng niềm tin phổ biến rằng ba năm đầu đời quyết định tương lai của một đứa trẻ, và việc bỏ lỡ khoảng thời gian vàng này sẽ gây ra tổn hại không thể đảo ngược."
              },
              {
                "id": "t220-p2-p5s2",
                "en": "Many neuroscientists regard this message as an oversimplification.",
                "vi": "Nhiều nhà khoa học thần kinh xem thông điệp đó là một sự đơn giản hóa quá mức."
              },
              {
                "id": "t220-p2-p5s3",
                "en": "While early experiences are undoubtedly important, the brain continues to develop for decades.",
                "vi": "Dù trải nghiệm đầu đời chắc chắn rất quan trọng, bộ não vẫn tiếp tục phát triển trong nhiều thập kỷ."
              },
              {
                "id": "t220-p2-p5s4",
                "en": "The prefrontal cortex, which supports planning and self-control, is among the last regions to mature, with development continuing into the mid-twenties.",
                "vi": "Vỏ não trước trán, vùng hỗ trợ lập kế hoạch và tự kiểm soát, nằm trong số những khu vực trưởng thành muộn nhất, với quá trình phát triển kéo dài sang độ tuổi giữa hai mươi."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t220-p2-p6s1",
                "en": "Moreover, the adult brain retains a considerable capacity for change, known as neuroplasticity.",
                "vi": "Hơn nữa, bộ não người trưởng thành vẫn giữ được khả năng thay đổi đáng kể, gọi là tính mềm dẻo thần kinh."
              },
              {
                "id": "t220-p2-p6s2",
                "en": "A well-known study of London taxi drivers, who must memorise thousands of streets, found that part of the hippocampus, a region involved in spatial memory, was larger in experienced drivers than in comparison groups.",
                "vi": "Một nghiên cứu nổi tiếng về các tài xế taxi ở London, những người phải ghi nhớ hàng nghìn con phố, phát hiện một phần của hồi hải mã, vùng liên quan đến trí nhớ không gian, lớn hơn ở những tài xế giàu kinh nghiệm so với các nhóm đối chứng."
              },
              {
                "id": "t220-p2-p6s3",
                "en": "Adults who learn new skills, from juggling to musical instruments, have also shown measurable structural changes in the brain.",
                "vi": "Người lớn học các kỹ năng mới, từ tung hứng đến chơi nhạc cụ, cũng cho thấy những thay đổi cấu trúc đo lường được trong não."
              },
              {
                "id": "t220-p2-p6s4",
                "en": "These, however, tend to be more modest than the changes observed in children, and some may fade if the skill is not practised.",
                "vi": "Tuy nhiên, những thay đổi này có xu hướng khiêm tốn hơn so với ở trẻ em, và một số có thể mờ dần nếu kỹ năng không được luyện tập."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t220-p2-p7s1",
                "en": "The emerging picture is one of a brain that is most malleable early in life but never entirely fixed.",
                "vi": "Bức tranh đang hiện ra cho thấy một bộ não dễ uốn nắn nhất ở giai đoạn đầu đời nhưng không bao giờ hoàn toàn cố định."
              },
              {
                "id": "t220-p2-p7s2",
                "en": "For parents and policymakers, this suggests a balanced message: investing in rich early environments is worthwhile, but it is rarely too late for learning to reshape the brain.",
                "vi": "Đối với phụ huynh và các nhà hoạch định chính sách, điều này gợi ý một thông điệp cân bằng: đầu tư vào môi trường đầu đời phong phú là xứng đáng, nhưng hiếm khi quá muộn để việc học tập tái định hình bộ não."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t220-q11",
            "num": 11,
            "statement": "According to the passage, what mainly explains the brain's rapid growth in early childhood?",
            "options": [
              {
                "letter": "A",
                "text": "The brain reaching ninety percent of its size by birth"
              },
              {
                "letter": "B",
                "text": "Growth of the prefrontal cortex during the first year"
              },
              {
                "letter": "C",
                "text": "A dramatic increase in connections between existing neurons"
              },
              {
                "letter": "D",
                "text": "The production of large numbers of new neurons after birth"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p2-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Đoạn 1 giải thích sự phát triển nhanh của não thời thơ ấu chủ yếu không phải do thêm tế bào thần kinh mới mà do sự bùng nổ kết nối giữa các tế bào sẵn có."
          },
          {
            "id": "t220-q12",
            "num": 12,
            "statement": "The word \"sculpted\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "shaped"
              },
              {
                "letter": "B",
                "text": "decorated"
              },
              {
                "letter": "C",
                "text": "damaged"
              },
              {
                "letter": "D",
                "text": "inherited"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p2-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là A. Trong Đoạn 2, từ \"sculpted\" (được nhào nặn, tạo hình bởi trải nghiệm) gần nghĩa nhất với \"shaped\" (được định hình)."
          },
          {
            "id": "t220-q13",
            "num": 13,
            "statement": "What can be inferred from paragraph 3 about learning a second language?",
            "options": [
              {
                "letter": "A",
                "text": "Starting age may affect accent more than overall ability to learn"
              },
              {
                "letter": "B",
                "text": "Older learners often progress faster at first in grammar"
              },
              {
                "letter": "C",
                "text": "Adults can never learn the grammar of a new language"
              },
              {
                "letter": "D",
                "text": "Good pronunciation is what makes children start languages early"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t220-p2-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là A. Đoạn 3 nêu rằng trẻ học sớm dễ đạt phát âm chuẩn như người bản xứ hơn, trong khi người lớn lại tiến bộ nhanh hơn lúc đầu về ngữ pháp và từ vựng, suy ra độ tuổi bắt đầu ảnh hưởng đến giọng phát âm nhiều hơn khả năng học tổng thể."
          },
          {
            "id": "t220-q14",
            "num": 14,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "London taxi drivers have larger brains than most other people"
              },
              {
                "letter": "B",
                "text": "Synaptic pruning damages the brain by removing useful connections"
              },
              {
                "letter": "C",
                "text": "The brain changes most in childhood but remains adaptable throughout life"
              },
              {
                "letter": "D",
                "text": "The first three years of life completely determine a child's future"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p2-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là C. Toàn bài (từ Đoạn 1-2 đến Đoạn 6-7) cho thấy bộ não biến đổi mạnh nhất trong thời thơ ấu nhưng vẫn giữ khả năng thích nghi suốt cuộc đời."
          },
          {
            "id": "t220-q15",
            "num": 15,
            "statement": "The word \"These\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "musical instruments"
              },
              {
                "letter": "B",
                "text": "structural changes"
              },
              {
                "letter": "C",
                "text": "comparison groups"
              },
              {
                "letter": "D",
                "text": "new skills"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t220-p2-p6s4",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là B. Trong Đoạn 6, câu trước nhắc tới \"measurable structural changes in the brain\" ở người lớn học kỹ năng mới, nên đại từ \"These\" ở đầu câu tiếp theo chỉ \"structural changes\"."
          },
          {
            "id": "t220-q16",
            "num": 16,
            "statement": "According to the passage, what did the Romanian study find?",
            "options": [
              {
                "letter": "A",
                "text": "Age of placement made no difference to children's progress"
              },
              {
                "letter": "B",
                "text": "Children who stayed in orphanages developed as well as others"
              },
              {
                "letter": "C",
                "text": "Foster care harmed children's emotional development in most cases"
              },
              {
                "letter": "D",
                "text": "Earlier placement in foster families was generally linked to better outcomes"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p2-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là D. Đoạn 4 cho biết trong nghiên cứu tại Romania, những trẻ được chuyển vào gia đình nhận nuôi sớm hơn nhìn chung đạt kết quả tốt hơn những trẻ chuyển muộn hơn."
          },
          {
            "id": "t220-q17",
            "num": 17,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Learning to juggle can produce changes in adult brains"
              },
              {
                "letter": "B",
                "text": "Sleep is the most important factor in synaptic pruning"
              },
              {
                "letter": "C",
                "text": "Untreated infant cataracts can cause lasting vision problems"
              },
              {
                "letter": "D",
                "text": "Most neurons are already present when a baby is born"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t220-p2-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là B. Đoạn 2 mô tả quá trình cắt tỉa khớp thần kinh, nhưng cả bài không hề đề cập giấc ngủ là yếu tố quan trọng nhất trong quá trình này."
          },
          {
            "id": "t220-q18",
            "num": 18,
            "statement": "The word \"malleable\" in paragraph 7 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "fragile"
              },
              {
                "letter": "B",
                "text": "adaptable"
              },
              {
                "letter": "C",
                "text": "valuable"
              },
              {
                "letter": "D",
                "text": "intelligent"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p2-p7s1",
            "location": "Đoạn 7",
            "explain": "Đáp án đúng là B. Trong Đoạn 7, tính từ \"malleable\" (dễ uốn nắn ở đầu đời nhưng không bao giờ hoàn toàn cố định) gần nghĩa nhất với \"adaptable\"."
          },
          {
            "id": "t220-q19",
            "num": 19,
            "statement": "According to the passage, how do many neuroscientists view the claim about the first three years?",
            "options": [
              {
                "letter": "A",
                "text": "As relevant only to the development of the prefrontal cortex"
              },
              {
                "letter": "B",
                "text": "As completely false, since early experience does not matter"
              },
              {
                "letter": "C",
                "text": "As an oversimplified idea that ignores later brain development"
              },
              {
                "letter": "D",
                "text": "As a proven fact supported by the Romanian research"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p2-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là C. Đoạn 5 nêu nhiều nhà khoa học thần kinh coi quan niệm ba năm đầu quyết định tất cả là một sự đơn giản hóa quá mức vì não vẫn tiếp tục phát triển trong nhiều thập kỷ sau."
          },
          {
            "id": "t220-q20",
            "num": 20,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To warn parents that missing early windows causes permanent harm"
              },
              {
                "letter": "B",
                "text": "To argue that adult learning is more effective than childhood learning"
              },
              {
                "letter": "C",
                "text": "To explain how the brain develops and remains changeable"
              },
              {
                "letter": "D",
                "text": "To describe how London taxi drivers memorise city streets"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p2-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Xuyên suốt bài đọc (từ Đoạn 1 đến Đoạn 7), mục đích chính của tác giả là giải thích cách bộ não phát triển ở tuổi nhỏ và vẫn có thể thay đổi suốt đời."
          }
        ],
        "supportVocab": [
          {
            "word": "neural",
            "meaning": "thuộc về thần kinh"
          },
          {
            "word": "impairment",
            "meaning": "sự suy giảm (chức năng)"
          },
          {
            "word": "deprived",
            "meaning": "thiếu thốn, thiệt thòi"
          },
          {
            "word": "irreversible",
            "meaning": "không thể đảo ngược"
          },
          {
            "word": "neuroplasticity",
            "meaning": "tính mềm dẻo thần kinh"
          },
          {
            "word": "cognitive",
            "meaning": "thuộc về nhận thức"
          }
        ],
        "keywordTable": [
          {
            "q": "sculpted",
            "p": "shaped",
            "vi": "được nhào nặn, định hình",
            "ipa": "/ˈskʌlptɪd/ — /ʃeɪpt/"
          },
          {
            "q": "malleable",
            "p": "adaptable",
            "vi": "dễ uốn nắn, dễ thích nghi",
            "ipa": "/ˈmæliəbl/ — /əˈdæptəbl/"
          },
          {
            "q": "explosion in the connections",
            "p": "dramatic increase in connections",
            "vi": "sự gia tăng bùng nổ các kết nối",
            "ipa": "/ɪkˈspləʊʒn/ — /drəˈmætɪk ˈɪnkriːs/"
          },
          {
            "q": "oversimplification",
            "p": "oversimplified idea",
            "vi": "sự đơn giản hóa quá mức",
            "ipa": "/ˌəʊvəˌsɪmplɪfɪˈkeɪʃn/ — /ˌəʊvəˈsɪmplɪfaɪd/"
          },
          {
            "q": "fared better",
            "p": "linked to better outcomes",
            "vi": "có kết quả phát triển tốt hơn",
            "ipa": "/feəd ˈbetə(r)/ — /ˈbetə(r) ˈaʊtkʌmz/"
          }
        ]
      },
      {
        "id": "t220-p3",
        "testId": "vstep-reading-06",
        "testNumber": "06",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "From Prosperity to Crisis: Europe in the Thirteenth and Fourteenth Centuries",
        "titleVi": "Từ thịnh vượng đến khủng hoảng: Châu Âu thế kỷ XIII và XIV",
        "scanTerms": [
          "English Peasants' Revolt",
          "Eastern Europe",
          "Western Europe",
          "Mediterranean",
          "Great Famine",
          "Black Death",
          "Europe's",
          "England",
          "Europe",
          "France",
          "Gothic",
          "Jewish",
          "1300",
          "1315",
          "1347",
          "1381"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t220-p3-p1s1",
                "en": "The thirteenth century is often regarded as a high point of medieval Europe.",
                "vi": "Thế kỷ XIII thường được xem là thời kỳ đỉnh cao của châu Âu thời trung cổ."
              },
              {
                "id": "t220-p3-p1s2",
                "en": "Populations grew steadily, new towns were founded, trade expanded across the continent and great Gothic cathedrals rose above the rooftops of cities from France to England.",
                "vi": "Dân số tăng đều đặn, nhiều thị trấn mới được thành lập, thương mại mở rộng khắp châu lục và những nhà thờ lớn kiểu Gothic vươn cao trên mái nhà các thành phố từ Pháp đến Anh."
              },
              {
                "id": "t220-p3-p1s3",
                "en": "By around 1300, however, this expansion had begun to reach its limits.",
                "vi": "Tuy nhiên, đến khoảng năm 1300, sự mở rộng này đã bắt đầu chạm tới giới hạn."
              },
              {
                "id": "t220-p3-p1s4",
                "en": "Much of the best farmland was already under cultivation, and many families were attempting to survive on plots too small or too poor to feed them reliably.",
                "vi": "Phần lớn đất nông nghiệp tốt nhất đều đã được canh tác, và nhiều gia đình phải chật vật sinh tồn trên những mảnh đất quá nhỏ hoặc quá cằn cỗi để nuôi sống họ một cách ổn định."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t220-p3-p2s1",
                "en": "The consequences became painfully clear in the second decade of the fourteenth century.",
                "vi": "Những hệ quả trở nên rõ rệt một cách đau thương vào thập niên thứ hai của thế kỷ XIV."
              },
              {
                "id": "t220-p3-p2s2",
                "en": "Beginning in 1315, several years of exceptionally heavy rain ruined harvests across northern Europe, producing what historians call the Great Famine.",
                "vi": "Bắt đầu từ năm 1315, nhiều năm mưa lớn bất thường liên tiếp đã phá hủy mùa màng khắp Bắc Âu, gây ra cái mà các sử gia gọi là Nạn đói lớn."
              },
              {
                "id": "t220-p3-p2s3",
                "en": "Grain prices soared, livestock died of disease, and contemporary chroniclers recorded desperate scenes of hunger.",
                "vi": "Giá ngũ cốc tăng vọt, gia súc chết vì dịch bệnh, và các sử gia đương thời ghi lại những cảnh tượng đói khát tuyệt vọng."
              },
              {
                "id": "t220-p3-p2s4",
                "en": "Estimates suggest that in some regions perhaps a tenth of the population may have died.",
                "vi": "Các ước tính cho thấy tại một số vùng, khoảng một phần mười dân số có thể đã thiệt mạng."
              },
              {
                "id": "t220-p3-p2s5",
                "en": "Some historians link these events to a broader cooling of the climate, though the extent of that change remains debated.",
                "vi": "Một số sử gia liên hệ những biến cố này với sự lạnh đi trên diện rộng của khí hậu, dù mức độ của sự biến đổi đó vẫn còn gây tranh cãi."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t220-p3-p3s1",
                "en": "Worse was to follow. [1]",
                "vi": "Điều tồi tệ hơn còn đang ở phía trước. [1]"
              },
              {
                "id": "t220-p3-p3s2",
                "en": "In 1347, ships arriving in Mediterranean ports carried a disease that would become known as the Black Death, a form of plague spread, it is generally believed, by fleas carried on rats and possibly also directly between people. [2]",
                "vi": "Năm 1347, những con tàu cập các cảng Địa Trung Hải đã mang theo một căn bệnh về sau được gọi là Cái chết Đen, một dạng dịch hạch mà giới chuyên môn thường tin là lây truyền qua bọ chét trên chuột và có thể còn lây trực tiếp giữa người với người. [2]"
              },
              {
                "id": "t220-p3-p3s3",
                "en": "Within four years it had swept across almost the entire continent. [3]",
                "vi": "Chỉ trong vòng bốn năm, dịch bệnh đã quét qua gần như toàn bộ châu lục. [3]"
              },
              {
                "id": "t220-p3-p3s4",
                "en": "Mortality was staggering: historians estimate that between a third and a half of Europe's population died, although figures vary considerably between regions. [4]",
                "vi": "Tỷ lệ tử vong thật kinh hoàng: các sử gia ước tính khoảng từ một phần ba đến một nửa dân số châu Âu đã chết, dù con số có sự khác biệt đáng kể giữa các vùng. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t220-p3-p4s1",
                "en": "The demographic catastrophe had profound economic consequences.",
                "vi": "Thảm họa nhân khẩu học này đã kéo theo những hệ lụy kinh tế sâu sắc."
              },
              {
                "id": "t220-p3-p4s2",
                "en": "With so many workers dead, labour became scarce, and surviving peasants and craftsmen were often able to demand higher wages or better terms from landowners.",
                "vi": "Khi quá nhiều lao động thiệt mạng, nhân công trở nên khan hiếm, và những nông dân cùng thợ thủ công còn sống sót thường có thể đòi hỏi tiền công cao hơn hoặc điều kiện tốt hơn từ giới địa chủ."
              },
              {
                "id": "t220-p3-p4s3",
                "en": "Authorities attempted to resist these changes.",
                "vi": "Nhà chức trách đã tìm cách chống lại những thay đổi này."
              },
              {
                "id": "t220-p3-p4s4",
                "en": "In England, for example, laws were passed to fix wages at their pre-plague levels.",
                "vi": "Chẳng hạn ở Anh, luật pháp được ban hành nhằm ấn định mức lương ở mức trước khi dịch bệnh xảy ra."
              },
              {
                "id": "t220-p3-p4s5",
                "en": "Across much of the country, however, they proved difficult to enforce.",
                "vi": "Tuy nhiên, trên phần lớn đất nước, những đạo luật đó tỏ ra khó thực thi."
              },
              {
                "id": "t220-p3-p4s6",
                "en": "Tensions over wages, taxation and obligations to lords contributed to a series of popular uprisings, including the English Peasants' Revolt of 1381.",
                "vi": "Căng thẳng về tiền công, thuế khóa và nghĩa vụ đối với lãnh chúa đã châm ngòi cho hàng loạt cuộc nổi dậy của dân chúng, bao gồm Cuộc khởi nghĩa Nông dân Anh năm 1381."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t220-p3-p5s1",
                "en": "Historians continue to debate the long-term significance of these upheavals.",
                "vi": "Các sử gia vẫn tiếp tục tranh luận về ý nghĩa lâu dài của những biến động này."
              },
              {
                "id": "t220-p3-p5s2",
                "en": "Some argue that the Black Death hastened the decline of serfdom in Western Europe by strengthening the bargaining position of ordinary labourers.",
                "vi": "Một số người cho rằng Cái chết Đen đã đẩy nhanh sự suy tàn của chế độ nông nô ở Tây Âu bằng cách củng cố vị thế mặc cả của người lao động bình dân."
              },
              {
                "id": "t220-p3-p5s3",
                "en": "Others caution against such sweeping conclusions, noting that in parts of Eastern Europe lords responded to labour shortages by tightening control over peasants rather than loosening it.",
                "vi": "Những người khác cảnh báo không nên đưa ra kết luận vội vàng trên diện rộng như vậy, lưu ý rằng tại nhiều vùng ở Đông Âu, giới lãnh chúa lại ứng phó với tình trạng thiếu lao động bằng cách siết chặt sự kiểm soát đối với nông dân thay vì nới lỏng."
              },
              {
                "id": "t220-p3-p5s4",
                "en": "The same shock, in other words, appears to have produced different outcomes depending on local political and social conditions.",
                "vi": "Nói cách khác, cùng một cú sốc dường như đã tạo ra những kết cục khác nhau tùy thuộc vào điều kiện chính trị và xã hội tại địa phương."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t220-p3-p6s1",
                "en": "The period also left a deep cultural mark.",
                "vi": "Thời kỳ này cũng để lại dấu ấn văn hóa sâu đậm."
              },
              {
                "id": "t220-p3-p6s2",
                "en": "Art and literature of the late fourteenth century frequently dwelt on themes of death and mortality, and religious movements, some of which sought to atone for sins thought to have provoked divine punishment, gained followers.",
                "vi": "Nghệ thuật và văn học cuối thế kỷ XIV thường xoay quanh chủ đề cái chết và sự hữu hạn của kiếp người, và nhiều phong trào tôn giáo, trong đó có những nhóm tìm cách chuộc lại tội lỗi bị cho là đã chuốc lấy sự trừng phạt của thần linh, thu hút được đông đảo tín đồ."
              },
              {
                "id": "t220-p3-p6s3",
                "en": "At the same time, the period saw terrible scapegoating: Jewish communities in many towns were falsely accused of causing the plague and subjected to violent attacks.",
                "vi": "Đồng thời, giai đoạn này chứng kiến nạn đổ lỗi tàn khốc: các cộng đồng Do Thái ở nhiều thị trấn bị vu khống là nguyên nhân gây ra dịch bệnh và phải hứng chịu những cuộc tấn công bạo lực."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t220-p3-p7s1",
                "en": "Seen as a whole, the thirteenth and fourteenth centuries illustrate how quickly prosperity can give way to crisis when a society operates close to its limits.",
                "vi": "Nhìn tổng thể, hai thế kỷ XIII và XIV minh họa sự thịnh vượng có thể nhanh chóng nhường chỗ cho khủng hoảng ra sao khi một xã hội vận hành sát ngưỡng giới hạn của mình."
              },
              {
                "id": "t220-p3-p7s2",
                "en": "Yet they also suggest that disasters, however devastating, can reshape social relationships in ways that are neither uniform nor easily predicted.",
                "vi": "Tuy vậy, chúng cũng gợi ý rằng thảm họa, dù tàn khốc đến đâu, có thể tái định hình các mối quan hệ xã hội theo những cách vừa không đồng nhất vừa khó dự đoán."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t220-q21",
            "num": 21,
            "statement": "According to the passage, what problem had emerged in Europe by around 1300?",
            "options": [
              {
                "letter": "A",
                "text": "Gothic cathedrals had become too expensive for towns to build"
              },
              {
                "letter": "B",
                "text": "Trade between European cities had collapsed almost completely"
              },
              {
                "letter": "C",
                "text": "Much good land was farmed, leaving many on inadequate plots"
              },
              {
                "letter": "D",
                "text": "New towns were drawing farmers away from the countryside"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p3-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Câu cuối Đoạn 1 nêu rõ phần lớn đất canh tác tốt nhất đã được khai phá và nhiều gia đình phải cố gắng sinh tồn trên những mảnh đất quá nhỏ hoặc quá nghèo dinh dưỡng."
          },
          {
            "id": "t220-q22",
            "num": 22,
            "statement": "The word \"staggering\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "astonishing"
              },
              {
                "letter": "B",
                "text": "exaggerated"
              },
              {
                "letter": "C",
                "text": "unsteady"
              },
              {
                "letter": "D",
                "text": "gradual"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p3-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là A. Trong Đoạn 3, tính từ \"staggering\" (tỷ lệ tử vong gây choáng váng khi mất 1/3 đến 1/2 dân số) gần nghĩa nhất với \"astonishing\"."
          },
          {
            "id": "t220-q23",
            "num": 23,
            "statement": "What can be inferred from paragraph 5 about the Black Death's effect on serfdom?",
            "options": [
              {
                "letter": "A",
                "text": "Some lords tightened control over peasants in Eastern Europe"
              },
              {
                "letter": "B",
                "text": "Stronger serfdom in the East caused the plague to spread"
              },
              {
                "letter": "C",
                "text": "It ended serfdom everywhere in Europe within a few decades"
              },
              {
                "letter": "D",
                "text": "Its impact likely depended on how local rulers chose to respond"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t220-p3-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là D. Đoạn 5 đối chiếu việc suy giảm nông nô ở Tây Âu với việc giới lãnh chúa ở Đông Âu siết chặt kiểm soát nông dân, suy ra tác động của dịch bệnh phụ thuộc vào phản ứng của tầng lớp cầm quyền địa phương."
          },
          {
            "id": "t220-q24",
            "num": 24,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "The Black Death permanently ended feudalism across the whole of Europe"
              },
              {
                "letter": "B",
                "text": "Heavy rain was the main cause of Europe's fourteenth-century problems"
              },
              {
                "letter": "C",
                "text": "Expansion gave way to crises whose effects varied by region"
              },
              {
                "letter": "D",
                "text": "Gothic cathedrals represent the greatest achievement of medieval Europe"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t220-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án đúng là C. Toàn bài (từ Đoạn 1 đến Đoạn 7) khái quát sự chuyển biến từ giai đoạn mở rộng thế kỷ XIII sang các cuộc khủng hoảng thế kỷ XIV với những hệ quả khác nhau tùy từng khu vực."
          },
          {
            "id": "t220-q25",
            "num": 25,
            "statement": "The word \"they\" in paragraph 4 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "laws on wages"
              },
              {
                "letter": "B",
                "text": "pre-plague levels"
              },
              {
                "letter": "C",
                "text": "surviving peasants"
              },
              {
                "letter": "D",
                "text": "landowners"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t220-p3-p4s5",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Trong Đoạn 4, câu trước nói về các đạo luật được thông qua để ấn định tiền lương (\"laws were passed to fix wages\"), nên \"they\" ở câu sau chỉ những đạo luật về tiền lương đó."
          },
          {
            "id": "t220-q26",
            "num": 26,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'Some towns lost so many inhabitants that houses stood empty for generations.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t220-p3-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án đúng là D ([4]). Câu cần chèn mô tả việc một số thị trấn mất nhiều cư dân đến mức nhà cửa bỏ trống qua nhiều thế hệ, bổ sung minh họa trực tiếp cho câu về tỷ lệ tử vong khủng khiếp ở ngay trước [4] trong Đoạn 3."
          },
          {
            "id": "t220-q27",
            "num": 27,
            "statement": "According to the passage, what triggered the Great Famine?",
            "options": [
              {
                "letter": "A",
                "text": "Repeated years of extreme rainfall that destroyed crops"
              },
              {
                "letter": "B",
                "text": "A sudden fall in the number of farm workers"
              },
              {
                "letter": "C",
                "text": "Disease among livestock that spread rapidly from the Mediterranean"
              },
              {
                "letter": "D",
                "text": "A sharp rise in grain prices caused by merchants"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p3-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là A. Đoạn 2 ghi rõ từ năm 1315, nhiều năm mưa lớn bất thường liên tiếp đã phá hủy mùa màng khắp Bắc Âu và dẫn đến Nạn đói lớn."
          },
          {
            "id": "t220-q28",
            "num": 28,
            "statement": "The word \"atone\" in paragraph 6 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "be punished"
              },
              {
                "letter": "B",
                "text": "confess publicly"
              },
              {
                "letter": "C",
                "text": "make amends"
              },
              {
                "letter": "D",
                "text": "forget about"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là C. Trong Đoạn 6, động từ \"atone\" (chuộc lại tội lỗi bị cho là gây ra sự trừng phạt) đồng nghĩa với \"make amends\"."
          },
          {
            "id": "t220-q29",
            "num": 29,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Death became a common theme in late medieval art"
              },
              {
                "letter": "B",
                "text": "Universities across Europe closed permanently because of the plague"
              },
              {
                "letter": "C",
                "text": "Laws attempted to keep wages at pre-plague levels"
              },
              {
                "letter": "D",
                "text": "Jewish communities were wrongly blamed for the plague"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t220-p3-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là B. Bài đọc đề cập nạn đói, dịch bệnh, luật tiền lương và các phong trào tôn giáo, nhưng hoàn toàn không nhắc đến việc các trường đại học khắp châu Âu đóng cửa vĩnh viễn vì dịch bệnh."
          },
          {
            "id": "t220-q30",
            "num": 30,
            "statement": "Which of the following best describes the writer's overall approach?",
            "options": [
              {
                "letter": "A",
                "text": "Arguing that disasters always improve conditions for ordinary people"
              },
              {
                "letter": "B",
                "text": "Blaming fourteenth-century rulers for causing the Black Death"
              },
              {
                "letter": "C",
                "text": "Tracing a shift from growth to crisis and its uneven consequences"
              },
              {
                "letter": "D",
                "text": "Celebrating the thirteenth century as a lasting golden age"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p3-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là C. Xuyên suốt bài từ Đoạn 1 đến Đoạn 7, tác giả tiếp cận chủ đề bằng cách lần theo bước chuyển từ tăng trưởng sang khủng hoảng cùng các hệ quả không đồng đều của nó."
          }
        ],
        "supportVocab": [
          {
            "word": "cultivation",
            "meaning": "sự canh tác, trồng trọt"
          },
          {
            "word": "catastrophe",
            "meaning": "thảm họa, tai ương"
          },
          {
            "word": "upheaval",
            "meaning": "biến động lớn"
          },
          {
            "word": "serfdom",
            "meaning": "chế độ nông nô"
          },
          {
            "word": "scapegoating",
            "meaning": "sự đổ lỗi, tìm vật tế thần"
          },
          {
            "word": "mortality",
            "meaning": "tỷ lệ tử vong / kiếp người hữu hạn"
          }
        ],
        "keywordTable": [
          {
            "q": "staggering",
            "p": "astonishing",
            "vi": "kinh hoàng, gây sửng sốt",
            "ipa": "/ˈstæɡərɪŋ/ — /əˈstɒnɪʃɪŋ/"
          },
          {
            "q": "atone",
            "p": "make amends",
            "vi": "chuộc tội, đền bù lỗi lầm",
            "ipa": "/əˈtəʊn/ — /meɪk əˈmendz/"
          },
          {
            "q": "too small or too poor",
            "p": "inadequate plots",
            "vi": "những mảnh đất quá nhỏ, không đủ sống",
            "ipa": "/plɒts/ — /ɪnˈædɪkwət/"
          },
          {
            "q": "exceptionally heavy rain ruined harvests",
            "p": "extreme rainfall that destroyed crops",
            "vi": "mưa lớn kỷ lục phá hủy mùa màng",
            "ipa": "/ˈhevi reɪn/ — /ɪkˈstriːm ˈreɪnfɔːl/"
          },
          {
            "q": "prosperity can give way to crisis",
            "p": "shift from growth to crisis",
            "vi": "chuyển biến từ tăng trưởng sang khủng hoảng",
            "ipa": "/prɒˈsperəti/ — /ˈkraɪsɪs/"
          }
        ]
      },
      {
        "id": "t220-p4",
        "testId": "vstep-reading-06",
        "testNumber": "06",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Living in the Shadow of Volcanoes",
        "titleVi": "Sống dưới bóng núi lửa",
        "scanTerms": [
          "Mount Pinatubo",
          "Philippines",
          "Mount Etna",
          "Colombia",
          "Iceland",
          "20,000",
          "Armero",
          "Nevado",
          "Sicily",
          "Earth",
          "1985",
          "1991",
          "Java",
          "Ruiz",
          "800"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t220-p4-p1s1",
                "en": "Volcanoes are among the most destructive forces on Earth, yet hundreds of millions of people choose, or are compelled, to live in their shadow.",
                "vi": "Núi lửa nằm trong số những lực lượng tàn phá dữ dội nhất trên Trái Đất, thế nhưng hàng trăm triệu người vẫn lựa chọn, hoặc bị buộc phải sống dưới bóng của chúng."
              },
              {
                "id": "t220-p4-p1s2",
                "en": "By one widely cited estimate, roughly 800 million people live within a hundred kilometres of a volcano that has erupted in recent times.",
                "vi": "Theo một ước tính được trích dẫn rộng rãi, khoảng 800 triệu người đang sinh sống trong phạm vi một trăm ki-lô-mét quanh một ngọn núi lửa từng phun trào trong thời gian gần đây."
              },
              {
                "id": "t220-p4-p1s3",
                "en": "To outsiders, such settlement can seem difficult to explain.",
                "vi": "Đối với người ngoài cuộc, sự định cư như vậy có vẻ khó lý giải."
              },
              {
                "id": "t220-p4-p1s4",
                "en": "To those who live there, however, the decision often reflects a careful, if not always fully conscious, weighing of benefits against risks.",
                "vi": "Tuy nhiên, đối với những người sống tại đó, quyết định này thường phản ánh sự cân nhắc kỹ lưỡng giữa lợi ích và rủi ro, dù không phải lúc nào cũng hoàn toàn có ý thức."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t220-p4-p2s1",
                "en": "The most important of these benefits is arguably the soil.",
                "vi": "Lợi ích quan trọng nhất trong số đó có lẽ chính là đất đai."
              },
              {
                "id": "t220-p4-p2s2",
                "en": "Volcanic ash, once weathered, releases minerals such as potassium and phosphorus and develops into soils that retain water well and support exceptionally productive agriculture.",
                "vi": "Tro bụi núi lửa, sau khi bị phong hóa, giải phóng các khoáng chất như kali và phốt pho rồi phát triển thành loại đất giữ nước tốt và nuôi dưỡng nền nông nghiệp đặc biệt trù phú."
              },
              {
                "id": "t220-p4-p2s3",
                "en": "The densely populated island of Java owes much of its agricultural productivity to such soils, and vineyards on the slopes of Mount Etna in Sicily have been cultivated for centuries.",
                "vi": "Hòn đảo đông dân Java có được phần lớn năng suất nông nghiệp nhờ loại đất này, và các vườn nho trên sườn núi Etna ở Sicily đã được canh tác suốt nhiều thế kỷ."
              },
              {
                "id": "t220-p4-p2s4",
                "en": "Not only do these soils sustain local livelihoods, but they have historically supported population densities far higher than surrounding regions could maintain.",
                "vi": "Không chỉ nuôi sống sinh kế địa phương, những vùng đất này trong lịch sử còn nâng đỡ mật độ dân số cao hơn hẳn so với các khu vực lân cận."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t220-p4-p3s1",
                "en": "Volcanic regions offer other resources too.",
                "vi": "Các vùng núi lửa còn mang lại những nguồn tài nguyên khác nữa."
              },
              {
                "id": "t220-p4-p3s2",
                "en": "In Iceland, geothermal energy supplies the great majority of homes with heating and contributes a substantial share of the country's electricity.",
                "vi": "Ở Iceland, năng lượng địa nhiệt cung cấp hệ thống sưởi cho đại đa số hộ gia đình và đóng góp tỷ trọng đáng kể vào nguồn điện của đất nước."
              },
              {
                "id": "t220-p4-p3s3",
                "en": "Volcanic landscapes also attract large numbers of tourists, and minerals deposited by volcanic activity have been mined for centuries.",
                "vi": "Cảnh quan núi lửa cũng thu hút lượng lớn khách du lịch, và các khoáng sản lắng đọng từ hoạt động núi lửa đã được khai thác qua nhiều thế kỷ."
              },
              {
                "id": "t220-p4-p3s4",
                "en": "For many communities, then, the volcano is not merely a threat but a central part of their economic and cultural life.",
                "vi": "Vì vậy, với nhiều cộng đồng, ngọn núi lửa không chỉ là mối đe dọa mà còn là một phần cốt lõi trong đời sống kinh tế và văn hóa của họ."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t220-p4-p4s1",
                "en": "The dangers, nonetheless, are real and varied.",
                "vi": "Dẫu vậy, những hiểm họa vẫn rất thực tế và đa dạng."
              },
              {
                "id": "t220-p4-p4s2",
                "en": "Beyond lava, which usually moves slowly enough for people to escape, eruptions can produce pyroclastic flows, fast-moving currents of hot gas and rock that destroy almost everything in their path.",
                "vi": "Ngoài dung nham vốn thường di chuyển đủ chậm để con người kịp chạy thoát, các vụ phun trào còn có thể tạo ra dòng chảy mảnh vụn núi lửa, những luồng khí nóng và đá di chuyển cực nhanh hủy diệt gần như mọi thứ trên đường đi."
              },
              {
                "id": "t220-p4-p4s3",
                "en": "Lahars, or volcanic mudflows, can travel tens of kilometres from a volcano along river valleys.",
                "vi": "Dòng bùn núi lửa lahar có thể tràn đi hàng chục ki-lô-mét từ ngọn núi dọc theo các thung lũng sông."
              },
              {
                "id": "t220-p4-p4s4",
                "en": "In 1985, a relatively small eruption of Nevado del Ruiz in Colombia generated lahars that buried the town of Armero, killing more than 20,000 people, a tragedy made worse by the fact that warnings had been issued but not acted upon.",
                "vi": "Năm 1985, một vụ phun trào tương đối nhỏ của núi Nevado del Ruiz ở Colombia đã gây ra dòng bùn chôn vùi thị trấn Armero, cướp đi sinh mạng của hơn 20.000 người, một thảm kịch trở nên tồi tệ hơn bởi thực tế là cảnh báo đã được phát đi nhưng không được hành động kịp thời."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t220-p4-p5s1",
                "en": "Advances in monitoring have improved the ability of scientists to anticipate eruptions.",
                "vi": "Những tiến bộ trong công tác quan trắc đã cải thiện khả năng dự báo sớm các vụ phun trào của giới khoa học."
              },
              {
                "id": "t220-p4-p5s2",
                "en": "By tracking small earthquakes, changes in gas emissions and subtle swelling of the ground, volcanologists can often detect signs of rising magma weeks or months in advance.",
                "vi": "Bằng cách theo dõi các trận động đất nhỏ, sự thay đổi lượng khí thải và hiện tượng mặt đất phồng lên tinh vi, các nhà nghiên cứu núi lửa thường có thể phát hiện dấu hiệu mắc-ma dâng lên trước nhiều tuần hoặc nhiều tháng."
              },
              {
                "id": "t220-p4-p5s3",
                "en": "The evacuation ordered before the 1991 eruption of Mount Pinatubo in the Philippines is credited with saving many thousands of lives.",
                "vi": "Lệnh sơ tán được ban hành trước vụ phun trào núi Pinatubo năm 1991 ở Philippines được ghi nhận đã cứu sống hàng nghìn người."
              },
              {
                "id": "t220-p4-p5s4",
                "en": "Precise forecasting nonetheless remains elusive: volcanoes may show signs of unrest for years without erupting, and false alarms can erode public trust in future warnings.",
                "vi": "Tuy thế, dự báo chính xác vẫn là điều khó nắm bắt: núi lửa có thể biểu hiện dấu hiệu bất ổn suốt nhiều năm mà không phun trào, và những báo động giả có thể làm xói mòn niềm tin của công chúng vào các cảnh báo sau này."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t220-p4-p6s1",
                "en": "Even when risks are well understood, residents may be reluctant to leave.",
                "vi": "Ngay cả khi rủi ro được hiểu rõ, cư dân vẫn có thể ngần ngại rời đi."
              },
              {
                "id": "t220-p4-p6s2",
                "en": "Studies of communities near active volcanoes suggest that people's decisions are shaped not only by scientific information but also by economic necessity, attachment to land and ancestors, and previous experience.",
                "vi": "Các nghiên cứu về cộng đồng gần núi lửa đang hoạt động cho thấy quyết định của người dân không chỉ chịu chi phối bởi thông tin khoa học mà còn bởi nhu cầu kinh tế, sự gắn bó với đất đai, tổ tiên và trải nghiệm trước đó."
              },
              {
                "id": "t220-p4-p6s3",
                "en": "Those who have lived through several minor eruptions without harm may come to underestimate the danger of a larger one.",
                "vi": "Những người từng trải qua vài lần phun trào nhỏ mà bình yên vô sự có thể trở nên xem nhẹ mối nguy hiểm của một vụ phun trào lớn hơn."
              },
              {
                "id": "t220-p4-p6s4",
                "en": "Effective risk reduction, researchers argue, therefore depends as much on trust and communication as on technical monitoring.",
                "vi": "Do đó, các nhà nghiên cứu lập luận rằng việc giảm thiểu rủi ro hiệu quả phụ thuộc vào niềm tin và truyền thông không kém gì công tác quan trắc kỹ thuật."
              },
              {
                "id": "t220-p4-p6s5",
                "en": "Without them, even accurate warnings may go unheeded.",
                "vi": "Thiếu những yếu tố đó, ngay cả các cảnh báo chính xác cũng có thể bị phớt lờ."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t220-p4-p7s1",
                "en": "Living near volcanoes thus represents not an irrational gamble but a complex trade-off between tangible, everyday benefits and rare but potentially catastrophic hazards.",
                "vi": "Sống gần núi lửa vì thế không phải là một canh bạc phi lý mà là sự đánh đổi phức tạp giữa những lợi ích hữu hình hằng ngày và những hiểm họa hiếm gặp nhưng có thể mang tính thảm khốc."
              },
              {
                "id": "t220-p4-p7s2",
                "en": "The challenge for scientists and governments is not to persuade everyone to leave, which would be neither feasible nor, in many cases, desirable, but to ensure that when a volcano does awaken, communities are prepared to respond.",
                "vi": "Thách thức đối với các nhà khoa học và chính phủ không phải là thuyết phục tất cả mọi người rời đi, điều vừa bất khả thi vừa trong nhiều trường hợp là không mong muốn, mà là đảm bảo rằng khi núi lửa thức giấc, các cộng đồng đã sẵn sàng ứng phó."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t220-q31",
            "num": 31,
            "statement": "According to the passage, why are volcanic soils so agriculturally valuable?",
            "options": [
              {
                "letter": "A",
                "text": "Weathered ash supplies minerals and helps the soil hold water"
              },
              {
                "letter": "B",
                "text": "They are kept warm by heat rising from underground magma"
              },
              {
                "letter": "C",
                "text": "They contain no minerals that could harm growing crops"
              },
              {
                "letter": "D",
                "text": "They are found only on the slopes of active volcanoes"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là A. Đoạn 2 giải thích tro bụi núi lửa sau khi phong hóa giải phóng các khoáng chất như kali, phốt pho và phát triển thành loại đất giữ nước tốt cho nông nghiệp."
          },
          {
            "id": "t220-q32",
            "num": 32,
            "statement": "The word \"compelled\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "permitted"
              },
              {
                "letter": "B",
                "text": "completed"
              },
              {
                "letter": "C",
                "text": "encouraged"
              },
              {
                "letter": "D",
                "text": "forced"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p4-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án đúng là D. Trong Đoạn 1, \"compelled\" (bị thúc ép/buộc phải sống dưới bóng núi lửa) đồng nghĩa với \"forced\"."
          },
          {
            "id": "t220-q33",
            "num": 33,
            "statement": "What can be inferred from paragraph 4 about the Armero disaster?",
            "options": [
              {
                "letter": "A",
                "text": "Better use of existing warnings might have reduced the death toll"
              },
              {
                "letter": "B",
                "text": "The warnings issued were what caused the lahars to form"
              },
              {
                "letter": "C",
                "text": "Lahars can travel tens of kilometres along river valleys"
              },
              {
                "letter": "D",
                "text": "It proves that small eruptions are always more dangerous than large ones"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t220-p4-p4s4",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là A. Câu cuối Đoạn 4 cho biết thảm kịch Armero trầm trọng hơn vì cảnh báo đã được phát đi nhưng không được hành động theo, suy ra việc tận dụng tốt hơn các cảnh báo sẵn có đã có thể giảm số người chết."
          },
          {
            "id": "t220-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Volcanic soils are the most fertile soils on Earth"
              },
              {
                "letter": "B",
                "text": "Modern monitoring can now predict eruptions with complete precision"
              },
              {
                "letter": "C",
                "text": "Governments should relocate everyone living near active volcanoes"
              },
              {
                "letter": "D",
                "text": "Living near volcanoes involves weighing real benefits against serious risks"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p4-p7s1",
            "location": "Đoạn 7",
            "explain": "Đáp án đúng là D. Câu đầu Đoạn 7 tổng kết luận điểm trung tâm của cả bài: sống gần núi lửa là sự cân nhắc đánh đổi phức tạp giữa những lợi ích thực tế và các rủi ro nghiêm trọng."
          },
          {
            "id": "t220-q35",
            "num": 35,
            "statement": "The word \"them\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "accurate warnings"
              },
              {
                "letter": "B",
                "text": "minor eruptions"
              },
              {
                "letter": "C",
                "text": "researchers"
              },
              {
                "letter": "D",
                "text": "trust and communication"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t220-p4-p6s5",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là D. Trong Đoạn 6, câu trước khẳng định giảm thiểu rủi ro phụ thuộc vào \"trust and communication\", nên đại từ \"them\" trong \"Without them\" ở câu ngay sau chỉ \"trust and communication\"."
          },
          {
            "id": "t220-q36",
            "num": 36,
            "statement": "According to the passage, what remains a limitation of volcano monitoring?",
            "options": [
              {
                "letter": "A",
                "text": "Swelling of the ground happens only after eruptions begin"
              },
              {
                "letter": "B",
                "text": "Monitoring has never actually succeeded in saving lives in practice"
              },
              {
                "letter": "C",
                "text": "Scientists cannot yet measure gas emissions from volcanoes"
              },
              {
                "letter": "D",
                "text": "Unrest signs do not reliably show when eruptions will occur"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p4-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là D. Đoạn 5 nêu rõ hạn chế của công tác quan trắc là núi lửa có thể biểu hiện bất ổn nhiều năm mà không phun trào, tức các dấu hiệu bất ổn không cho biết chắc chắn thời điểm phun trào."
          },
          {
            "id": "t220-q37",
            "num": 37,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Lava usually moves slowly enough for people to escape"
              },
              {
                "letter": "B",
                "text": "Volcanic minerals have been mined for centuries"
              },
              {
                "letter": "C",
                "text": "Most volcanic eruptions occur beneath the ocean floor"
              },
              {
                "letter": "D",
                "text": "False alarms may reduce trust in later warnings"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t220-p4-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án đúng là C. Đoạn 4 nhắc tới dung nham, dòng mảnh vụn nóng và dòng bùn lahar, nhưng cả bài không hề đề cập việc phần lớn các vụ phun trào núi lửa xảy ra dưới đáy đại dương."
          },
          {
            "id": "t220-q38",
            "num": 38,
            "statement": "The word \"elusive\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "expensive"
              },
              {
                "letter": "B",
                "text": "hard to achieve"
              },
              {
                "letter": "C",
                "text": "impossible"
              },
              {
                "letter": "D",
                "text": "imaginary"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t220-p4-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án đúng là B. Trong Đoạn 5, tính từ \"elusive\" (dự báo chính xác vẫn khó nắm bắt) gần nghĩa nhất với \"hard to achieve\" (khó đạt được)."
          },
          {
            "id": "t220-q39",
            "num": 39,
            "statement": "According to the passage, why might some residents underestimate volcanic danger?",
            "options": [
              {
                "letter": "A",
                "text": "Scientists rarely share their monitoring data with local communities"
              },
              {
                "letter": "B",
                "text": "Their ancestors had forbidden them from ever leaving the land"
              },
              {
                "letter": "C",
                "text": "Larger eruptions are generally less dangerous than smaller ones"
              },
              {
                "letter": "D",
                "text": "Surviving earlier minor eruptions unharmed may breed complacency"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p4-p6s3",
            "location": "Đoạn 6",
            "explain": "Đáp án đúng là D. Đoạn 6 giải thích những người từng sống qua nhiều lần phun trào nhỏ mà bình an dễ sinh tâm lý chủ quan và đánh giá thấp nguy cơ của một vụ phun trào lớn hơn."
          },
          {
            "id": "t220-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By arguing that people living near volcanoes behave irrationally"
              },
              {
                "letter": "B",
                "text": "By weighing volcanic benefits against hazards, then stressing preparedness"
              },
              {
                "letter": "C",
                "text": "By comparing volcanic regions in Iceland and the Philippines only"
              },
              {
                "letter": "D",
                "text": "By describing the geology of a single famous volcano"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t220-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án đúng là B. Tác giả phát triển lập luận bằng cách lần lượt nêu lợi ích của vùng núi lửa (Đoạn 2-3), đối chiếu với các hiểm họa thực tế (Đoạn 4), rồi nhấn mạnh tầm quan trọng của quan trắc và sự chuẩn bị ứng phó (Đoạn 5-7)."
          }
        ],
        "supportVocab": [
          {
            "word": "geothermal",
            "meaning": "thuộc địa nhiệt"
          },
          {
            "word": "evacuation",
            "meaning": "sự sơ tán"
          },
          {
            "word": "catastrophic",
            "meaning": "mang tính thảm khốc"
          },
          {
            "word": "unheeded",
            "meaning": "bị phớt lờ, không được chú ý"
          },
          {
            "word": "trade-off",
            "meaning": "sự đánh đổi"
          },
          {
            "word": "tangible",
            "meaning": "hữu hình, rõ ràng"
          }
        ],
        "keywordTable": [
          {
            "q": "compelled",
            "p": "forced",
            "vi": "bị buộc phải, bắt buộc",
            "ipa": "/kəmˈpeld/ — /fɔːst/"
          },
          {
            "q": "elusive",
            "p": "hard to achieve",
            "vi": "khó nắm bắt, khó đạt được",
            "ipa": "/ɪˈluːsɪv/ — /hɑːd tuː əˈtʃiːv/"
          },
          {
            "q": "retain water well",
            "p": "hold water",
            "vi": "giữ nước tốt",
            "ipa": "/rɪˈteɪn ˈwɔːtə(r)/ — /həʊld ˈwɔːtə(r)/"
          },
          {
            "q": "show signs of unrest ... without erupting",
            "p": "do not reliably show when eruptions will occur",
            "vi": "dấu hiệu bất ổn không báo chắc thời điểm phun trào",
            "ipa": "/ʌnˈrest/ — /rɪˈlaɪəbli/"
          },
          {
            "q": "weighing of benefits against risks",
            "p": "complex trade-off",
            "vi": "cân nhắc lợi ích và rủi ro",
            "ipa": "/ˈweɪɪŋ/ — /ˈkɒmpleks ˈtreɪd ɒf/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-07",
    "testNumber": "07",
    "title": "Đề VSTEP Reading 07",
    "sourceFile": "vstep-owl-de-reading-221.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t221-p1",
        "testId": "vstep-reading-07",
        "testNumber": "07",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "The Samurai: Warriors of the Past, Symbols of the Present",
        "titleVi": "Samurai: Chiến binh quá khứ, biểu tượng hiện tại",
        "scanTerms": [
          "Akira Kurosawa",
          "Seven Samurai",
          "Japanese",
          "Japan's",
          "Japan",
          "1192",
          "1868",
          "1876"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t221-p1-p1s1",
                "en": "For more than seven hundred years, the samurai were among the most important people in Japan.",
                "vi": "Trong hơn bảy trăm năm, samurai nằm trong số những tầng lớp quan trọng nhất tại Nhật Bản."
              },
              {
                "id": "t221-p1-p1s2",
                "en": "They first appeared around the tenth century as warriors who protected the land of wealthy families.",
                "vi": "Họ xuất hiện lần đầu vào khoảng thế kỷ thứ mười với tư cách là những chiến binh bảo vệ đất đai cho các gia tộc giàu có."
              },
              {
                "id": "t221-p1-p1s3",
                "en": "Over time, they became a powerful class, and in 1192 a samurai leader became Japan's first shogun, a military ruler who held real power while the emperor remained a symbol of the nation.",
                "vi": "Theo thời gian, họ trở thành một tầng lớp đầy quyền lực, và vào năm 1192 một thủ lĩnh samurai đã trở thành tướng quân (shogun) đầu tiên của Nhật Bản, một nhà cai trị quân sự nắm thực quyền trong khi thiên hoàng vẫn chỉ là biểu tượng của quốc gia."
              },
              {
                "id": "t221-p1-p1s4",
                "en": "For centuries afterwards, shoguns and their samurai controlled most of the country.",
                "vi": "Trong nhiều thế kỷ sau đó, các tướng quân và lực lượng samurai của họ kiểm soát phần lớn đất nước."
              },
              {
                "id": "t221-p1-p1s5",
                "en": "The word samurai itself comes from a Japanese verb meaning \"to serve.\"",
                "vi": "Bản thân từ \"samurai\" bắt nguồn từ một động từ tiếng Nhật có nghĩa là \"phục vụ\"."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t221-p1-p2s1",
                "en": "Samurai were expected to follow a strict code of behaviour, later known as bushido, or \"the way of the warrior.\"",
                "vi": "Các samurai được kỳ vọng phải tuân theo một bộ quy tắc ứng xử nghiêm ngặt, về sau được gọi là Võ sĩ đạo (bushido), hay \"con đường của chiến binh\"."
              },
              {
                "id": "t221-p1-p2s2",
                "en": "This code valued loyalty to one's lord, courage, self-control and honour above personal comfort or even life itself.",
                "vi": "Bộ quy tắc này đề cao lòng trung thành với chủ tướng, lòng dũng cảm, sự tự chủ và danh dự lên trên sự thoải mái cá nhân hay thậm chí cả mạng sống."
              },
              {
                "id": "t221-p1-p2s3",
                "en": "Breaking this code could bring great shame, not only on a samurai but also on his whole family.",
                "vi": "Việc phá vỡ quy tắc này có thể mang lại nỗi ô nhục lớn, không chỉ cho bản thân samurai mà còn cho cả gia đình ông ta."
              },
              {
                "id": "t221-p1-p2s4",
                "en": "Samurai trained for years in sword fighting, archery and horse riding.",
                "vi": "Các samurai phải rèn luyện nhiều năm về kiếm thuật, bắn cung và cưỡi ngựa."
              },
              {
                "id": "t221-p1-p2s5",
                "en": "Many also studied poetry, calligraphy and the tea ceremony, because a good warrior was expected to have a calm and educated mind as well as a strong body.",
                "vi": "Nhiều người còn học thơ ca, thư pháp và trà đạo, bởi một chiến binh giỏi được kỳ vọng phải có tinh thần điềm tĩnh và có học thức bên cạnh một cơ thể cường tráng."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t221-p1-p3s1",
                "en": "Interestingly, during the long period of peace that began in the early 1600s, many samurai had few opportunities to fight.",
                "vi": "Điều thú vị là trong thời kỳ hòa bình kéo dài bắt đầu từ đầu những năm 1600, nhiều samurai có rất ít cơ hội ra trận."
              },
              {
                "id": "t221-p1-p3s2",
                "en": "Instead, they worked as government officials, teachers and managers.",
                "vi": "Thay vào đó, họ làm việc như quan chức chính quyền, giáo viên và nhà quản lý."
              },
              {
                "id": "t221-p1-p3s3",
                "en": "They still carried two swords as a sign of their position, but their daily work often involved paperwork rather than battles.",
                "vi": "Họ vẫn mang theo hai thanh kiếm như dấu hiệu của địa vị, nhưng công việc hằng ngày của họ thường liên quan đến giấy tờ hơn là chiến trận."
              },
              {
                "id": "t221-p1-p3s4",
                "en": "In 1868, Japan began to modernise quickly, and within a few years the new government ended the samurai's special rights.",
                "vi": "Năm 1868, Nhật Bản bắt đầu hiện đại hóa nhanh chóng, và chỉ trong vài năm chính quyền mới đã chấm dứt các đặc quyền của samurai."
              },
              {
                "id": "t221-p1-p3s5",
                "en": "By 1876, they were no longer even allowed to wear swords in public.",
                "vi": "Đến năm 1876, họ thậm chí không còn được phép đeo kiếm ở nơi công cộng nữa."
              },
              {
                "id": "t221-p1-p3s6",
                "en": "Some became farmers or merchants, while others joined the new national army.",
                "vi": "Một số người trở thành nông dân hoặc thương nhân, trong khi những người khác gia nhập quân đội quốc gia mới."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t221-p1-p4s1",
                "en": "Although the samurai class disappeared, its influence can still be seen in modern Japan.",
                "vi": "Mặc dù tầng lớp samurai đã biến mất, ảnh hưởng của nó vẫn có thể được nhìn thấy ở Nhật Bản hiện đại."
              },
              {
                "id": "t221-p1-p4s2",
                "en": "Some businesses talk about the \"samurai spirit\" when they encourage hard work and loyalty to a company.",
                "vi": "Một số doanh nghiệp nhắc đến \"tinh thần samurai\" khi họ khuyến khích sự chăm chỉ và lòng trung thành với công ty."
              },
              {
                "id": "t221-p1-p4s3",
                "en": "Martial arts such as kendo, which uses bamboo swords, and iaido, the art of drawing a sword, are practised by large numbers of people both in Japan and abroad.",
                "vi": "Các môn võ thuật như kendo (kiếm đạo sử dụng kiếm tre) và iaido (nghệ thuật rút kiếm) được đông đảo người dân tập luyện cả ở Nhật Bản lẫn nước ngoài."
              },
              {
                "id": "t221-p1-p4s4",
                "en": "Castles, armour and swords are popular attractions in museums, and several cities hold festivals where people dress as samurai and march through the streets.",
                "vi": "Lâu đài, áo giáp và kiếm là những hiện vật thu hút khách tham quan tại các bảo tàng, và nhiều thành phố tổ chức các lễ hội nơi người dân hóa trang thành samurai và diễu hành trên đường phố."
              },
              {
                "id": "t221-p1-p4s5",
                "en": "Visitors from abroad often buy small copies of swords as souvenirs.",
                "vi": "Du khách nước ngoài thường mua những bản sao kiếm nhỏ làm quà lưu niệm."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t221-p1-p5s1",
                "en": "The samurai also live on in popular culture.",
                "vi": "Hình ảnh samurai cũng tiếp tục sống trong văn hóa đại chúng."
              },
              {
                "id": "t221-p1-p5s2",
                "en": "Films, television dramas, comics and video games often show them as brave heroes.",
                "vi": "Phim ảnh, phim truyền hình, truyện tranh và trò chơi điện tử thường khắc họa họ như những anh hùng dũng cảm."
              },
              {
                "id": "t221-p1-p5s3",
                "en": "Some of the most famous examples are the films of the director Akira Kurosawa, such as Seven Samurai.",
                "vi": "Một số ví dụ nổi tiếng nhất là các bộ phim của đạo diễn Akira Kurosawa, chẳng hạn như Bảy võ sĩ (Seven Samurai)."
              },
              {
                "id": "t221-p1-p5s4",
                "en": "However, historians point out that this image is not always accurate.",
                "vi": "Tuy nhiên, các nhà sử học chỉ ra rằng hình ảnh này không phải lúc nào cũng chính xác."
              },
              {
                "id": "t221-p1-p5s5",
                "en": "Real samurai could be violent and sometimes changed sides when it was useful for them.",
                "vi": "Các samurai ngoài đời thực có thể rất tàn bạo và đôi khi đổi phe khi thấy có lợi cho mình."
              },
              {
                "id": "t221-p1-p5s6",
                "en": "Even so, the ideal of a loyal, disciplined warrior continues to attract people around the world, which helps explain why the samurai remain one of Japan's best-known symbols.",
                "vi": "Dẫu vậy, lý tưởng về một chiến binh trung thành, kỷ luật vẫn tiếp tục thu hút mọi người trên khắp thế giới, điều đó giúp giải thích vì sao samurai vẫn là một trong những biểu tượng nổi tiếng nhất của Nhật Bản."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t221-q1",
            "num": 1,
            "statement": "According to the passage, what was a shogun?",
            "options": [
              {
                "letter": "A",
                "text": "A wealthy family that paid samurai to protect its land"
              },
              {
                "letter": "B",
                "text": "The emperor himself, who led the samurai into every battle"
              },
              {
                "letter": "C",
                "text": "A military ruler with real power in the country"
              },
              {
                "letter": "D",
                "text": "A samurai who served as a symbol of the nation"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án C đúng vì Đoạn 1 định nghĩa trực tiếp \"shogun\" là một nhà cai trị quân sự nắm giữ thực quyền trong khi thiên hoàng chỉ mang tính biểu tượng."
          },
          {
            "id": "t221-q2",
            "num": 2,
            "statement": "The word \"opportunities\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "permissions"
              },
              {
                "letter": "B",
                "text": "chances"
              },
              {
                "letter": "C",
                "text": "duties"
              },
              {
                "letter": "D",
                "text": "weapons"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p1-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì trong ngữ cảnh thời bình ở Đoạn 3 (\"few opportunities to fight\"), \"opportunities\" mang nghĩa là \"cơ hội\", đồng nghĩa với \"chances\"."
          },
          {
            "id": "t221-q3",
            "num": 3,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "The samurai's changing role in Japanese history and their lasting influence"
              },
              {
                "letter": "B",
                "text": "Why the Japanese government ended the samurai class in 1876"
              },
              {
                "letter": "C",
                "text": "How samurai trained in sword fighting and horse riding"
              },
              {
                "letter": "D",
                "text": "Why films and games show samurai as perfect heroes"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t221-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án A đúng vì toàn bài lần lượt trình bày vai trò thay đổi của samurai qua các thời kỳ lịch sử (Đoạn 1–3) và ảnh hưởng bền vững của họ ngày nay (Đoạn 4–5)."
          },
          {
            "id": "t221-q4",
            "num": 4,
            "statement": "According to the passage, why did many samurai study poetry and calligraphy?",
            "options": [
              {
                "letter": "A",
                "text": "Warriors needed educated minds as well as strong bodies"
              },
              {
                "letter": "B",
                "text": "Poetry was a required part of the daily tea ceremony"
              },
              {
                "letter": "C",
                "text": "They needed these skills to work as government officials"
              },
              {
                "letter": "D",
                "text": "Their lords valued these arts more highly than courage in battle"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p1-p2s5",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì Đoạn 2 giải thích nhiều samurai học thơ ca, thư pháp và trà đạo do một chiến binh giỏi cần có tâm trí điềm tĩnh, có học thức song hành với thể lực cường tráng."
          },
          {
            "id": "t221-q5",
            "num": 5,
            "statement": "The word \"they\" in paragraph 3 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "few years"
              },
              {
                "letter": "B",
                "text": "government officials"
              },
              {
                "letter": "C",
                "text": "special rights"
              },
              {
                "letter": "D",
                "text": "the samurai"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t221-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng vì đại từ \"they\" ở câu 2 Đoạn 3 thay thế cho danh từ \"many samurai\" ở câu mở đầu ngay trước đó."
          },
          {
            "id": "t221-q6",
            "num": 6,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Samurai carried two swords to show their status"
              },
              {
                "letter": "B",
                "text": "Kendo is practised with swords made of bamboo"
              },
              {
                "letter": "C",
                "text": "Samurai women also fought in many famous battles"
              },
              {
                "letter": "D",
                "text": "Some samurai switched sides when it benefited them"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t221-p1-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án C đúng vì suốt toàn bộ bài đọc (từ Đoạn 1 đến Đoạn 5) không có thông tin nào nhắc đến việc phụ nữ samurai tham gia chiến đấu trong các trận đánh nổi tiếng."
          },
          {
            "id": "t221-q7",
            "num": 7,
            "statement": "What can be inferred from paragraph 3 about samurai after 1600?",
            "options": [
              {
                "letter": "A",
                "text": "Their office jobs were what caused the long period of peace"
              },
              {
                "letter": "B",
                "text": "Peace changed their main role from fighting to administration"
              },
              {
                "letter": "C",
                "text": "They completely stopped training with swords and other weapons"
              },
              {
                "letter": "D",
                "text": "In 1868, Japan began to modernise very quickly"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t221-p1-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì Đoạn 3 cho biết thời bình từ đầu thập niên 1600 khiến samurai ít ra trận và chuyển sang làm quan chức, giáo viên, quản lý với công việc giấy tờ hằng ngày."
          },
          {
            "id": "t221-q8",
            "num": 8,
            "statement": "According to the passage, how do some businesses use the idea of the samurai spirit?",
            "options": [
              {
                "letter": "A",
                "text": "To encourage staff to work hard and stay loyal"
              },
              {
                "letter": "B",
                "text": "To train workers in kendo and other martial arts"
              },
              {
                "letter": "C",
                "text": "To organise festivals where staff dress up as warriors"
              },
              {
                "letter": "D",
                "text": "To advertise castles and armour to foreign tourists abroad"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p1-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng vì Đoạn 4 nêu rõ một số doanh nghiệp nhắc đến \"tinh thần samurai\" nhằm khích lệ nhân viên làm việc chăm chỉ và trung thành với công ty."
          },
          {
            "id": "t221-q9",
            "num": 9,
            "statement": "The word \"accurate\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "careful"
              },
              {
                "letter": "B",
                "text": "gentle"
              },
              {
                "letter": "C",
                "text": "perfect"
              },
              {
                "letter": "D",
                "text": "correct"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p1-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng vì ở Đoạn 5, \"accurate\" (chính xác) khi nói về hình ảnh lịch sử của samurai đồng nghĩa gần nhất với \"correct\"."
          },
          {
            "id": "t221-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To persuade readers to visit Japanese castles and museums"
              },
              {
                "letter": "B",
                "text": "To describe the samurai's past role and present influence"
              },
              {
                "letter": "C",
                "text": "To explain how to practise kendo and iaido correctly"
              },
              {
                "letter": "D",
                "text": "To criticise films for showing samurai inaccurately"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p1-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng vì mục đích chính xuyên suốt bài viết là mô tả vai trò của samurai trong quá khứ (Đoạn 1–3) cùng ảnh hưởng của họ trong xã hội và văn hóa hiện nay (Đoạn 4–5)."
          }
        ],
        "supportVocab": [
          {
            "word": "loyalty",
            "meaning": "lòng trung thành"
          },
          {
            "word": "self-control",
            "meaning": "sự tự chủ, khả năng kiềm chế bản thân"
          },
          {
            "word": "calligraphy",
            "meaning": "thư pháp"
          },
          {
            "word": "modernise",
            "meaning": "hiện đại hóa"
          },
          {
            "word": "disciplined",
            "meaning": "có kỷ luật"
          },
          {
            "word": "souvenir",
            "meaning": "quà lưu niệm"
          }
        ],
        "keywordTable": [
          {
            "q": "opportunities",
            "p": "chances",
            "vi": "cơ hội",
            "ipa": "/ˌɒp.əˈtjuː.nə.tiz/"
          },
          {
            "q": "accurate",
            "p": "correct",
            "vi": "chính xác, đúng đắn",
            "ipa": "/ˈæk.jə.rət/"
          },
          {
            "q": "military ruler who held real power",
            "p": "shogun",
            "vi": "tướng quân (người cai trị quân sự nắm thực quyền)",
            "ipa": "/ˈʃəʊ.ɡʌn/"
          },
          {
            "q": "strict code of behaviour",
            "p": "bushido",
            "vi": "quy tắc ứng xử nghiêm ngặt (Võ sĩ đạo)",
            "ipa": "/buːˈʃiː.dəʊ/"
          },
          {
            "q": "paperwork rather than battles",
            "p": "administration",
            "vi": "công việc hành chính, giấy tờ",
            "ipa": "/ədˌmɪn.ɪˈstreɪ.ʃən/"
          }
        ]
      },
      {
        "id": "t221-p2",
        "testId": "vstep-reading-07",
        "testNumber": "07",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "Moving On: How Social Media Migrates Across Generations",
        "titleVi": "Dịch chuyển thế hệ trên các nền tảng mạng xã hội",
        "scanTerms": [
          "United States",
          "Instagram",
          "American",
          "Facebook",
          "Snapchat",
          "TikTok",
          "2006",
          "2011",
          "2012"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t221-p2-p1s1",
                "en": "When Facebook opened to the public in 2006, it was overwhelmingly a young person's network.",
                "vi": "Khi Facebook mở cửa cho công chúng vào năm 2006, đây chủ yếu là mạng xã hội dành cho giới trẻ."
              },
              {
                "id": "t221-p2-p1s2",
                "en": "Having begun two years earlier as a site for American university students, it carried an air of exclusivity that made it fashionable among teenagers and twenty-somethings.",
                "vi": "Khởi đầu trước đó hai năm như một trang web dành cho sinh viên đại học Mỹ, nó mang nét độc quyền khiến giới thiếu niên và những người ở độ tuổi đôi mươi rất ưa chuộng."
              },
              {
                "id": "t221-p2-p1s3",
                "en": "Less than two decades later, the picture has been largely reversed.",
                "vi": "Chưa đầy hai thập kỷ sau, bức tranh này phần lớn đã đảo ngược."
              },
              {
                "id": "t221-p2-p1s4",
                "en": "Surveys in the United States suggest that only around a third of teenagers now use Facebook, compared with roughly seven in ten a decade earlier, while the platform's most loyal users are increasingly middle-aged and older.",
                "vi": "Các khảo sát tại Hoa Kỳ cho thấy hiện nay chỉ khoảng một phần ba thanh thiếu niên còn dùng Facebook, so với khoảng bảy trên mười người một thập kỷ trước, trong khi nhóm người dùng trung thành nhất của nền tảng này ngày càng là người trung niên và lớn tuổi."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t221-p2-p2s1",
                "en": "This shift was not caused by a single event but by a gradual process that researchers sometimes describe as generational migration.",
                "vi": "Sự dịch chuyển này không xuất phát từ một sự kiện đơn lẻ mà là một quá trình diễn ra từ từ mà các nhà nghiên cứu đôi khi gọi là sự di cư giữa các thế hệ."
              },
              {
                "id": "t221-p2-p2s2",
                "en": "As parents, teachers and even grandparents joined Facebook in large numbers during the early 2010s, many young users found that the platform no longer felt like their own.",
                "vi": "Khi cha mẹ, thầy cô và thậm chí ông bà gia nhập Facebook với số lượng lớn vào đầu những năm 2010, nhiều người trẻ cảm thấy nền tảng này không còn thực sự thuộc về riêng mình nữa."
              },
              {
                "id": "t221-p2-p2s3",
                "en": "A post intended for friends might now be seen by an aunt or a future employer, a problem known as \"context collapse,\" in which audiences that would normally be kept separate are merged into one.",
                "vi": "Một bài đăng vốn dành cho bạn bè giờ có thể bị cô dì hoặc nhà tuyển dụng tương lai nhìn thấy — một vấn đề được gọi là \"sự sụp đổ ngữ cảnh\" (context collapse), trong đó các nhóm khán giả lẽ ra tách biệt lại bị gộp chung làm một."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t221-p2-p3s1",
                "en": "Younger users responded by moving to services that seemed to offer greater privacy or a different style of communication.",
                "vi": "Người dùng trẻ tuổi đã phản ứng bằng cách chuyển sang các dịch vụ có vẻ mang lại quyền riêng tư cao hơn hoặc một phong cách giao tiếp khác."
              },
              {
                "id": "t221-p2-p3s2",
                "en": "Snapchat, launched in 2011, attracted teenagers partly because messages and images disappeared after being viewed, reducing the pressure of maintaining a permanent online record.",
                "vi": "Snapchat, ra mắt năm 2011, thu hút thanh thiếu niên một phần vì tin nhắn và hình ảnh tự biến mất sau khi được xem, làm giảm áp lực phải duy trì một hồ sơ trực tuyến vĩnh viễn."
              },
              {
                "id": "t221-p2-p3s3",
                "en": "Instagram, centred on photographs, offered a more visual experience, while more recently TikTok has drawn young audiences with short videos selected by an algorithm rather than by a user's existing connections.",
                "vi": "Instagram, tập trung vào hình ảnh, mang lại trải nghiệm trực quan hơn, trong khi gần đây hơn TikTok thu hút khán giả trẻ bằng các video ngắn được thuật toán chọn lọc thay vì dựa vào các mối quan hệ sẵn có của người dùng."
              },
              {
                "id": "t221-p2-p3s4",
                "en": "Each of these platforms, at least initially, felt free of older relatives.",
                "vi": "Ít nhất là trong giai đoạn đầu, mỗi nền tảng này đều tạo cảm giác tách biệt khỏi người thân lớn tuổi."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t221-p2-p4s1",
                "en": "Yet migration is rarely a clean break.",
                "vi": "Tuy nhiên, sự dịch chuyển hiếm khi là một cuộc chia tay dứt khoát."
              },
              {
                "id": "t221-p2-p4s2",
                "en": "Many young people keep accounts on older platforms for specific purposes, such as joining groups or keeping in touch with relatives, while conducting most of their social lives elsewhere.",
                "vi": "Nhiều người trẻ vẫn giữ tài khoản trên các nền tảng cũ cho những mục đích cụ thể, như tham gia hội nhóm hay giữ liên lạc với họ hàng, trong khi sinh hoạt xã hội chính của họ lại diễn ra ở nơi khác."
              },
              {
                "id": "t221-p2-p4s3",
                "en": "Some even maintain separate accounts on the same platform: a public profile suitable for a wide audience and a private one shared only with close friends.",
                "vi": "Một số người thậm chí duy trì các tài khoản riêng biệt trên cùng một nền tảng: một trang cá nhân công khai phù hợp với đông đảo người xem và một tài khoản riêng tư chỉ chia sẻ với bạn thân."
              },
              {
                "id": "t221-p2-p4s4",
                "en": "Such behaviour suggests that users are less abandoning platforms than dividing their online identities among them.",
                "vi": "Hành vi đó cho thấy người dùng không hẳn từ bỏ hoàn toàn các nền tảng mà đang phân chia danh tính trực tuyến của mình giữa chúng."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t221-p2-p5s1",
                "en": "Established companies have tried to adapt rather than lose young audiences altogether.",
                "vi": "Các công ty lâu đời đã cố gắng thích nghi thay vì đánh mất hoàn toàn lượng khán giả trẻ."
              },
              {
                "id": "t221-p2-p5s2",
                "en": "Facebook bought Instagram in 2012 and reportedly offered to buy Snapchat the following year, an offer that was rejected.",
                "vi": "Facebook đã mua lại Instagram vào năm 2012 và được cho là đã đề nghị mua Snapchat vào năm sau đó, nhưng lời đề nghị này bị từ chối."
              },
              {
                "id": "t221-p2-p5s3",
                "en": "The Instagram purchase proved especially shrewd.",
                "vi": "Thương vụ mua Instagram tỏ ra đặc biệt khôn ngoan."
              },
              {
                "id": "t221-p2-p5s4",
                "en": "Even as teenagers drifted away from Facebook itself, it allowed the company to keep their attention within its wider family of apps.",
                "vi": "Ngay cả khi thanh thiếu niên rời xa bản thân Facebook, thương vụ ấy vẫn giúp công ty giữ chân sự chú ý của họ trong hệ sinh thái ứng dụng rộng lớn hơn của mình."
              },
              {
                "id": "t221-p2-p5s5",
                "en": "Several platforms have also copied features from younger rivals, such as disappearing \"stories\" and short-video feeds.",
                "vi": "Một số nền tảng cũng đã sao chép các tính năng từ các đối thủ trẻ hơn, chẳng hạn như \"tin\" (stories) tự biến mất và bảng tin video ngắn."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t221-p2-p6s1",
                "en": "Older adults, meanwhile, have followed a different path.",
                "vi": "Trong khi đó, nhóm người lớn tuổi lại đi theo một hướng khác."
              },
              {
                "id": "t221-p2-p6s2",
                "en": "For many people over fifty, Facebook remains the primary social network, valued for reconnecting with old friends and sharing family news.",
                "vi": "Đối với nhiều người trên năm mươi tuổi, Facebook vẫn là mạng xã hội chính, được trân trọng nhờ khả năng kết nối lại với bạn cũ và chia sẻ tin tức gia đình."
              },
              {
                "id": "t221-p2-p6s3",
                "en": "Because older users tend to be less inclined to switch platforms, their presence may give Facebook a stable, if ageing, user base for years to come.",
                "vi": "Vì người dùng lớn tuổi thường ít có xu hướng đổi nền tảng hơn, sự hiện diện của họ có thể mang lại cho Facebook một tệp người dùng ổn định trong nhiều năm tới, dù đang già hóa."
              },
              {
                "id": "t221-p2-p6s4",
                "en": "Some analysts suggest that the pattern could repeat itself: today's teenagers may one day find that their own children regard TikTok as a place for parents.",
                "vi": "Một số nhà phân tích nhận định rằng quy luật này có thể lặp lại: thanh thiếu niên ngày nay một ngày nào đó có thể thấy chính con cái họ coi TikTok là nơi dành cho các bậc phụ huynh."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t221-p2-p7s1",
                "en": "For marketers and policymakers alike, these shifts carry practical implications.",
                "vi": "Đối với các nhà tiếp thị cũng như các nhà hoạch định chính sách, những dịch chuyển này mang lại nhiều hệ quả thực tế."
              },
              {
                "id": "t221-p2-p7s2",
                "en": "Advertisers must follow audiences across platforms, while regulators concerned about young people's wellbeing face a moving target, since rules designed for one service may matter less once its youngest users have moved on.",
                "vi": "Các nhà quảng cáo phải bám theo khán giả qua từng nền tảng, trong khi các cơ quan quản lý quan tâm đến sức khỏe tinh thần của giới trẻ phải đối mặt với một mục tiêu luôn di chuyển, bởi các quy định thiết kế cho một dịch vụ có thể giảm tác dụng khi nhóm người dùng trẻ nhất đã chuyển đi."
              },
              {
                "id": "t221-p2-p7s3",
                "en": "The history of social media suggests that no platform's popularity among the young is permanent.",
                "vi": "Lịch sử mạng xã hội cho thấy mức độ phổ biến của bất kỳ nền tảng nào trong giới trẻ đều không phải là vĩnh viễn."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t221-q11",
            "num": 11,
            "statement": "According to the passage, what does \"context collapse\" refer to?",
            "options": [
              {
                "letter": "A",
                "text": "Separate audiences being combined so posts reach unintended viewers"
              },
              {
                "letter": "B",
                "text": "The sudden failure of Facebook's systems during the early 2010s"
              },
              {
                "letter": "C",
                "text": "Young users deleting their accounts once their parents joined"
              },
              {
                "letter": "D",
                "text": "Employers refusing to hire people who post on Facebook"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p2-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì câu cuối Đoạn 2 định nghĩa \"context collapse\" là tình trạng các nhóm người xem vốn tách biệt bị gộp chung lại làm một, khiến bài đăng đến mắt những người không mong muốn."
          },
          {
            "id": "t221-q12",
            "num": 12,
            "statement": "The word \"shrewd\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "expensive"
              },
              {
                "letter": "B",
                "text": "dishonest"
              },
              {
                "letter": "C",
                "text": "clever"
              },
              {
                "letter": "D",
                "text": "bad-tempered"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p2-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì trong Đoạn 5, khi nói về việc Facebook mua lại Instagram rất đúng đắn và có tầm nhìn, \"shrewd\" (khôn ngoan) gần nghĩa nhất với \"clever\"."
          },
          {
            "id": "t221-q13",
            "num": 13,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Facebook has lost nearly all of its users to TikTok"
              },
              {
                "letter": "B",
                "text": "Young users shift platforms as older users arrive, reshaping social media"
              },
              {
                "letter": "C",
                "text": "Older adults use social media more than teenagers do"
              },
              {
                "letter": "D",
                "text": "Snapchat succeeded because its messages disappear after viewing"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p2-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng vì toàn bài mô tả quá trình người dùng trẻ chuyển sang các nền tảng khác khi thế hệ lớn tuổi gia nhập, qua đó định hình lại bức tranh mạng xã hội và chiến lược của các công ty."
          },
          {
            "id": "t221-q14",
            "num": 14,
            "statement": "What can be inferred from paragraph 4 about young people's use of older platforms?",
            "options": [
              {
                "letter": "A",
                "text": "Keeping two accounts causes them to join more groups"
              },
              {
                "letter": "B",
                "text": "They have completely deleted their accounts on older services"
              },
              {
                "letter": "C",
                "text": "They use them selectively rather than abandoning them entirely"
              },
              {
                "letter": "D",
                "text": "Some maintain a public profile and a private one"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t221-p2-p4s2",
            "location": "Đoạn 4",
            "explain": "Đáp án C đúng vì Đoạn 4 chỉ ra người trẻ vẫn giữ tài khoản cũ cho vài mục đích riêng (nhóm, họ hàng) hoặc lập nhiều tài khoản, chứng tỏ họ dùng có chọn lọc chứ không từ bỏ hoàn toàn."
          },
          {
            "id": "t221-q15",
            "num": 15,
            "statement": "The word \"it\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "the company"
              },
              {
                "letter": "B",
                "text": "Facebook"
              },
              {
                "letter": "C",
                "text": "the purchase"
              },
              {
                "letter": "D",
                "text": "their attention"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t221-p2-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì đại từ \"it\" ở câu 4 Đoạn 5 nhắc lại cụm \"The Instagram purchase\" (thương vụ mua lại Instagram) ở câu ngay trước đó."
          },
          {
            "id": "t221-q16",
            "num": 16,
            "statement": "According to the passage, why was Snapchat initially attractive to teenagers?",
            "options": [
              {
                "letter": "A",
                "text": "Its content vanished, easing worries about a permanent record"
              },
              {
                "letter": "B",
                "text": "It focused mainly on sharing high-quality photographs"
              },
              {
                "letter": "C",
                "text": "It was created exclusively for American university students"
              },
              {
                "letter": "D",
                "text": "Its algorithm chose videos instead of relying on friends"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p2-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án A đúng vì Đoạn 3 nêu rõ Snapchat thu hút thanh thiếu niên nhờ tin nhắn và ảnh tự biến mất sau khi xem, giảm áp lực lưu giữ dấu vết trực tuyến lâu dài."
          },
          {
            "id": "t221-q17",
            "num": 17,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Facebook was originally created for university students"
              },
              {
                "letter": "B",
                "text": "TikTok has been banned in several European countries"
              },
              {
                "letter": "C",
                "text": "An offer to buy Snapchat was turned down"
              },
              {
                "letter": "D",
                "text": "Some platforms copied features from newer competitors"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t221-p2-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì bài đọc chỉ đề cập TikTok thu hút giới trẻ bằng video ngắn theo thuật toán (Đoạn 3) và có thể bị thế hệ sau coi là mạng của phụ huynh (Đoạn 6), không hề nói về việc bị cấm ở châu Âu."
          },
          {
            "id": "t221-q18",
            "num": 18,
            "statement": "The word \"drifted\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "floated"
              },
              {
                "letter": "B",
                "text": "fled"
              },
              {
                "letter": "C",
                "text": "returned"
              },
              {
                "letter": "D",
                "text": "gradually moved"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p2-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng vì trong cụm \"drifted away from Facebook\" ở Đoạn 5, \"drifted\" diễn tả sự rời bỏ diễn ra từ từ, đồng nghĩa với \"gradually moved\"."
          },
          {
            "id": "t221-q19",
            "num": 19,
            "statement": "According to the passage, what might older users provide for Facebook?",
            "options": [
              {
                "letter": "A",
                "text": "Rapid growth in advertising income from younger family members"
              },
              {
                "letter": "B",
                "text": "An audience that frequently switches to the newest apps"
              },
              {
                "letter": "C",
                "text": "A stable, if ageing, user base for years"
              },
              {
                "letter": "D",
                "text": "A guarantee that teenagers will eventually return to the platform"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p2-p6s3",
            "location": "Đoạn 6",
            "explain": "Đáp án C đúng vì Đoạn 6 khẳng định người dùng lớn tuổi ít đổi nền tảng, giúp Facebook duy trì một tệp người dùng ổn định dù đang già hóa trong nhiều năm tới."
          },
          {
            "id": "t221-q20",
            "num": 20,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To argue that Facebook will soon disappear completely"
              },
              {
                "letter": "B",
                "text": "To explain how and why platform use shifts across generations"
              },
              {
                "letter": "C",
                "text": "To advise parents to keep their children off social media"
              },
              {
                "letter": "D",
                "text": "To compare the advertising strategies of major tech companies"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p2-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì toàn bài giải thích cách thức và nguyên nhân khiến thói quen sử dụng mạng xã hội dịch chuyển qua các thế hệ (từ Đoạn 1 đến Đoạn 6)."
          }
        ],
        "supportVocab": [
          {
            "word": "exclusivity",
            "meaning": "tính độc quyền, sự riêng biệt dành cho một nhóm"
          },
          {
            "word": "migration",
            "meaning": "sự di cư, sự dịch chuyển"
          },
          {
            "word": "algorithm",
            "meaning": "thuật toán"
          },
          {
            "word": "permanent",
            "meaning": "vĩnh viễn, lâu dài"
          },
          {
            "word": "inclined",
            "meaning": "có xu hướng, nghiêng về"
          },
          {
            "word": "implications",
            "meaning": "hệ quả, tác động liên quan"
          }
        ],
        "keywordTable": [
          {
            "q": "shrewd",
            "p": "clever",
            "vi": "khôn ngoan, sắc sảo",
            "ipa": "/ʃruːd/"
          },
          {
            "q": "drifted",
            "p": "gradually moved",
            "vi": "dần rời đi, dịch chuyển từ từ",
            "ipa": "/ˈdrɪf.tɪd/"
          },
          {
            "q": "audiences kept separate are merged",
            "p": "context collapse",
            "vi": "sự gộp chung các nhóm người xem vốn tách biệt",
            "ipa": "/ˈkɒn.tekst kəˈlæps/"
          },
          {
            "q": "disappeared after being viewed",
            "p": "content vanished",
            "vi": "nội dung tự biến mất sau khi xem",
            "ipa": "/ˈvæn.ɪʃt/"
          },
          {
            "q": "keep accounts for specific purposes",
            "p": "use selectively",
            "vi": "sử dụng có chọn lọc (không bỏ hẳn)",
            "ipa": "/sɪˈlek.tɪv.li/"
          }
        ]
      },
      {
        "id": "t221-p3",
        "testId": "vstep-reading-07",
        "testNumber": "07",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "Light, Melatonin and Sleep: Beyond the Screen",
        "titleVi": "Ánh sáng, Melatonin và giấc ngủ: Không chỉ tại màn hình",
        "scanTerms": [],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t221-p3-p1s1",
                "en": "For most of human history, the daily cycle of light and darkness was dictated by the sun.",
                "vi": "Trong phần lớn lịch sử nhân loại, chu kỳ sáng tối hằng ngày do mặt trời quyết định."
              },
              {
                "id": "t221-p3-p1s2",
                "en": "Today, artificial lighting and glowing screens allow us to extend the day almost indefinitely, and researchers have become increasingly concerned that this freedom comes at a physiological cost.",
                "vi": "Ngày nay, ánh sáng nhân tạo và các màn hình phát sáng cho phép chúng ta kéo dài ban ngày gần như vô tận, và các nhà nghiên cứu ngày càng lo ngại rằng sự tự do này phải trả giá bằng sinh lý cơ thể."
              },
              {
                "id": "t221-p3-p1s3",
                "en": "At the centre of their concern is melatonin, a hormone that rises in the evening.",
                "vi": "Tâm điểm trong mối lo ngại của họ là melatonin, một loại hormone tăng cao vào buổi tối."
              },
              {
                "id": "t221-p3-p1s4",
                "en": "It helps signal to the body that night has arrived.",
                "vi": "Nó giúp báo hiệu cho cơ thể biết rằng ban đêm đã đến."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t221-p3-p2s1",
                "en": "Melatonin is produced by the pineal gland, a small structure deep within the brain, under the direction of an internal clock located in the hypothalamus.",
                "vi": "Melatonin được sản sinh bởi tuyến tùng, một cấu trúc nhỏ nằm sâu trong não, dưới sự điều khiển của đồng hồ sinh học bên trong nằm ở vùng dưới đồi."
              },
              {
                "id": "t221-p3-p2s2",
                "en": "This clock takes its cues primarily from light detected by the eyes.",
                "vi": "Chiếc đồng hồ này tiếp nhận tín hiệu chủ yếu từ ánh sáng được mắt phát hiện."
              },
              {
                "id": "t221-p3-p2s3",
                "en": "Crucially, the cells responsible are not the rods and cones used for vision but a specialised set of retinal cells containing a pigment called melanopsin, identified only around the turn of the twenty-first century.",
                "vi": "Điều quan trọng là các tế bào đảm nhận nhiệm vụ này không phải là tế bào que và tế bào nón dùng cho thị giác mà là một nhóm tế bào võng mạc chuyên biệt chứa sắc tố gọi là melanopsin, mới chỉ được phát hiện vào khoảng đầu thế kỷ hai mươi mốt."
              },
              {
                "id": "t221-p3-p2s4",
                "en": "These cells are particularly sensitive to short-wavelength, blue-enriched light, the kind abundant in daylight.",
                "vi": "Những tế bào này đặc biệt nhạy cảm với ánh sáng bước sóng ngắn giàu tia xanh, loại ánh sáng có rất nhiều trong ánh sáng ban ngày."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t221-p3-p3s1",
                "en": "Exposure to light in the evening can therefore delay the release of melatonin. [1]",
                "vi": "Do đó, việc tiếp xúc với ánh sáng vào buổi tối có thể làm chậm quá trình tiết melatonin. [1]"
              },
              {
                "id": "t221-p3-p3s2",
                "en": "In one frequently cited study, participants who read on light-emitting tablets before bed took longer to fall asleep and showed suppressed melatonin compared with those who read printed books. [2]",
                "vi": "Trong một nghiên cứu thường được trích dẫn, những người tham gia đọc sách trên máy tính bảng phát sáng trước khi ngủ mất nhiều thời gian hơn để chìm vào giấc ngủ và có mức melatonin bị ức chế so với những người đọc sách in. [2]"
              },
              {
                "id": "t221-p3-p3s3",
                "en": "They also reported feeling less alert the following morning. [3]",
                "vi": "Họ cũng cho biết cảm thấy kém tỉnh táo hơn vào sáng hôm sau. [3]"
              },
              {
                "id": "t221-p3-p3s4",
                "en": "Findings of this kind have fuelled widespread advice to avoid screens at night and have encouraged manufacturers to introduce \"night modes\" that shift displays towards warmer colours. [4]",
                "vi": "Những phát hiện kiểu này đã thúc đẩy lời khuyên phổ biến là tránh dùng màn hình vào ban đêm và khuyến khích các nhà sản xuất tích hợp \"chế độ ban đêm\" (night modes) giúp chuyển màn hình sang tông màu ấm hơn. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t221-p3-p4s1",
                "en": "More recent research, however, suggests that the picture is more nuanced.",
                "vi": "Tuy nhiên, các nghiên cứu gần đây hơn cho thấy bức tranh thực tế phức tạp và nhiều sắc thái hơn."
              },
              {
                "id": "t221-p3-p4s2",
                "en": "The suppressive effect of light depends heavily on its intensity, timing and duration, and a typical phone screen is considerably dimmer than ordinary room lighting, let alone daylight.",
                "vi": "Tác dụng ức chế của ánh sáng phụ thuộc rất nhiều vào cường độ, thời điểm và thời lượng, trong khi một màn hình điện thoại thông thường mờ hơn đáng kể so với ánh sáng đèn phòng bình thường, chưa nói đến ánh sáng ban ngày."
              },
              {
                "id": "t221-p3-p4s3",
                "en": "Some studies have found that night-mode settings make little measurable difference to sleep, possibly because reducing blue light without lowering overall brightness achieves relatively little.",
                "vi": "Một số nghiên cứu nhận thấy cài đặt chế độ ban đêm tạo ra rất ít khác biệt đo lường được đối với giấc ngủ, có thể vì việc giảm ánh sáng xanh mà không hạ độ sáng tổng thể thì mang lại tác dụng không đáng kể."
              },
              {
                "id": "t221-p3-p4s4",
                "en": "Moreover, the engaging content of phones, rather than their light, may be what keeps many users awake.",
                "vi": "Hơn nữa, chính nội dung hấp dẫn trên điện thoại, chứ không phải ánh sáng của nó, mới có thể là thứ khiến nhiều người dùng thức khuya."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t221-p3-p5s1",
                "en": "Individual sensitivity also varies considerably.",
                "vi": "Mức độ nhạy cảm của từng cá nhân cũng khác nhau đáng kể."
              },
              {
                "id": "t221-p3-p5s2",
                "en": "One study found that the amount of evening light needed to suppress melatonin by half differed more than fiftyfold between the most and least sensitive adults.",
                "vi": "Một nghiên cứu phát hiện ra rằng lượng ánh sáng buổi tối cần thiết để ức chế một nửa lượng melatonin chênh lệch hơn năm mươi lần giữa những người trưởng thành nhạy cảm nhất và ít nhạy cảm nhất."
              },
              {
                "id": "t221-p3-p5s3",
                "en": "Children appear especially susceptible, partly because their pupils are larger and their lenses transmit more short-wavelength light, which may help explain why evening screen use has been linked to later bedtimes among adolescents.",
                "vi": "Trẻ em dường như đặc biệt dễ bị ảnh hưởng, một phần vì đồng tử của chúng lớn hơn và thủy tinh thể truyền qua nhiều ánh sáng bước sóng ngắn hơn, điều này có thể giúp giải thích vì sao việc dùng màn hình buổi tối gắn liền với giờ đi ngủ muộn hơn ở thanh thiếu niên."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t221-p3-p6s1",
                "en": "Daytime light matters too, though this is less often discussed.",
                "vi": "Ánh sáng ban ngày cũng đóng vai trò quan trọng, dù điều này ít được bàn luận hơn."
              },
              {
                "id": "t221-p3-p6s2",
                "en": "People who spend their days indoors under relatively dim lighting may be more sensitive to light at night, whereas bright daytime exposure appears to make the evening melatonin rise more robust.",
                "vi": "Những người dành cả ngày trong nhà dưới ánh sáng tương đối mờ có thể nhạy cảm hơn với ánh sáng vào ban đêm, trong khi việc tiếp xúc với ánh sáng rực rỡ vào ban ngày dường như giúp mức tăng melatonin buổi tối mạnh mẽ hơn."
              },
              {
                "id": "t221-p3-p6s3",
                "en": "In other words, the problem may lie as much in the scarcity of light during the day as in its abundance after dark.",
                "vi": "Nói cách khác, vấn đề có thể nằm ở sự thiếu hụt ánh sáng vào ban ngày nhiều ngang với sự dư thừa ánh sáng sau khi trời tối."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t221-p3-p7s1",
                "en": "Practical recommendations follow from this more balanced view.",
                "vi": "Những khuyến nghị thực tế xuất phát từ góc nhìn cân bằng hơn này."
              },
              {
                "id": "t221-p3-p7s2",
                "en": "Dimming household lights in the hours before bed, keeping bedrooms dark and seeking natural daylight in the morning are likely to matter more than any single setting on a device.",
                "vi": "Giảm độ sáng đèn trong nhà vào những giờ trước khi ngủ, giữ phòng ngủ tối và tìm kiếm ánh sáng tự nhiên vào buổi sáng có lẽ quan trọng hơn bất kỳ cài đặt đơn lẻ nào trên thiết bị."
              },
              {
                "id": "t221-p3-p7s3",
                "en": "Screens are not harmless, but singling them out may distract from the broader lighting environment in which modern lives are lived.",
                "vi": "Màn hình không phải vô hại, nhưng việc chỉ chăm chăm quy lỗi cho chúng có thể làm lu mờ môi trường ánh sáng rộng lớn hơn nơi đời sống hiện đại đang diễn ra."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t221-q21",
            "num": 21,
            "statement": "According to the passage, which cells mainly inform the body's clock about light?",
            "options": [
              {
                "letter": "A",
                "text": "Neurons of the hypothalamus that respond to daylight"
              },
              {
                "letter": "B",
                "text": "Cells in the pineal gland that produce melatonin directly"
              },
              {
                "letter": "C",
                "text": "The rods and cones that the eyes use for vision"
              },
              {
                "letter": "D",
                "text": "A distinct group of eye cells sensitive mostly to bluish light"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p3-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng vì Đoạn 2 cho biết đồng hồ sinh học nhận tín hiệu từ nhóm tế bào võng mạc chuyên biệt chứa melanopsin, đặc biệt nhạy cảm với ánh sáng bước sóng ngắn giàu tia xanh."
          },
          {
            "id": "t221-q22",
            "num": 22,
            "statement": "The word \"indefinitely\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "permanently"
              },
              {
                "letter": "B",
                "text": "without limit"
              },
              {
                "letter": "C",
                "text": "vaguely"
              },
              {
                "letter": "D",
                "text": "artificially"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p3-p1s2",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì trong ngữ cảnh \"extend the day almost indefinitely\" ở Đoạn 1, \"indefinitely\" có nghĩa là kéo dài gần như vô hạn, đồng nghĩa với \"without limit\"."
          },
          {
            "id": "t221-q23",
            "num": 23,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Phone screens are the main reason modern people sleep poorly"
              },
              {
                "letter": "B",
                "text": "Children are the only group affected by evening light"
              },
              {
                "letter": "C",
                "text": "Light affects sleep broadly; screens are only one factor"
              },
              {
                "letter": "D",
                "text": "Night-mode settings effectively protect users from melatonin suppression"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t221-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án C đúng vì toàn bài (từ Đoạn 1 đến Đoạn 7) lập luận rằng ánh sáng tác động đến giấc ngủ theo cách rộng lớn hơn (cường độ, độ nhạy cá nhân, ánh sáng ban ngày) chứ màn hình chỉ là một yếu tố."
          },
          {
            "id": "t221-q24",
            "num": 24,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'The delay in falling asleep, however, averaged only around ten minutes.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t221-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì câu cần chèn (\"Tuy nhiên, mức độ chậm chìm vào giấc ngủ trung bình chỉ khoảng mười phút\") bổ sung ý đối lập nhẹ ngay sau câu nói người đọc máy tính bảng mất nhiều thời gian hơn để ngủ ở vị trí [2] Đoạn 3."
          },
          {
            "id": "t221-q25",
            "num": 25,
            "statement": "The word \"It\" in paragraph 1 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "melatonin"
              },
              {
                "letter": "B",
                "text": "their concern"
              },
              {
                "letter": "C",
                "text": "the evening"
              },
              {
                "letter": "D",
                "text": "artificial lighting"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t221-p3-p1s4",
            "location": "Đoạn 1",
            "explain": "Đáp án A đúng vì câu 3 và 4 Đoạn 1 viết về \"melatonin, a hormone that rises in the evening\" rồi nối tiếp bằng \"It helps signal to the body...\"."
          },
          {
            "id": "t221-q26",
            "num": 26,
            "statement": "What can be inferred from paragraph 4 about night-mode settings?",
            "options": [
              {
                "letter": "A",
                "text": "Phone screens are much dimmer than ordinary room lighting"
              },
              {
                "letter": "B",
                "text": "They completely eliminate the effect of screens on sleep"
              },
              {
                "letter": "C",
                "text": "Users stay awake longer because night mode makes content engaging"
              },
              {
                "letter": "D",
                "text": "Changing colour alone may matter less than reducing overall brightness"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t221-p3-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì Đoạn 4 nêu rằng chế độ ban đêm ít tạo khác biệt cho giấc ngủ, có thể do giảm ánh sáng xanh mà không giảm độ sáng tổng thể thì hầu như không mấy hiệu quả."
          },
          {
            "id": "t221-q27",
            "num": 27,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Melatonin supplements are the most effective treatment for insomnia"
              },
              {
                "letter": "B",
                "text": "Bright light during the day may strengthen evening melatonin"
              },
              {
                "letter": "C",
                "text": "Melatonin production is directed by a clock in the hypothalamus"
              },
              {
                "letter": "D",
                "text": "Some people need far less light than others to suppress melatonin"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t221-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án A đúng vì cả bài chỉ phân tích melatonin tự nhiên do cơ thể tiết ra dưới tác động của ánh sáng, hoàn toàn không nhắc đến viên uống bổ sung melatonin hay điều trị mất ngủ."
          },
          {
            "id": "t221-q28",
            "num": 28,
            "statement": "According to the passage, why might children be especially affected by evening light?",
            "options": [
              {
                "letter": "A",
                "text": "They need roughly fifty times more light to fall asleep"
              },
              {
                "letter": "B",
                "text": "They use screens for far longer periods than adults do"
              },
              {
                "letter": "C",
                "text": "Their eyes let in more light, including short-wavelength light"
              },
              {
                "letter": "D",
                "text": "Their pineal glands produce much less melatonin than adults'"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p3-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì Đoạn 5 giải thích trẻ em dễ bị ảnh hưởng do đồng tử lớn hơn và thủy tinh thể cho truyền qua nhiều ánh sáng bước sóng ngắn hơn."
          },
          {
            "id": "t221-q29",
            "num": 29,
            "statement": "The word \"robust\" in paragraph 6 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "excessive"
              },
              {
                "letter": "B",
                "text": "strong"
              },
              {
                "letter": "C",
                "text": "muscular"
              },
              {
                "letter": "D",
                "text": "delayed"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p3-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng vì ở Đoạn 6, \"robust\" khi mô tả sự gia tăng melatonin buổi tối rõ rệt và ổn định hơn nhờ ánh sáng ban ngày đồng nghĩa gần nhất với \"strong\"."
          },
          {
            "id": "t221-q30",
            "num": 30,
            "statement": "What is the writer's overall attitude towards advice to avoid screens at night?",
            "options": [
              {
                "letter": "A",
                "text": "Uncertain, because no research has examined screens and sleep"
              },
              {
                "letter": "B",
                "text": "Fully supportive, since screens are the main cause of poor sleep"
              },
              {
                "letter": "C",
                "text": "Dismissive, as evening light has no real effect on melatonin"
              },
              {
                "letter": "D",
                "text": "Broadly accepting but keen to place it in wider context"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t221-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án D đúng vì Đoạn 7 và toàn bài cho thấy tác giả công nhận màn hình không vô hại nhưng muốn đặt lời khuyên tránh màn hình vào bối cảnh môi trường ánh sáng rộng lớn hơn."
          }
        ],
        "supportVocab": [
          {
            "word": "physiological",
            "meaning": "thuộc về sinh lý"
          },
          {
            "word": "suppress",
            "meaning": "ức chế, kìm hãm"
          },
          {
            "word": "nuanced",
            "meaning": "có nhiều sắc thái, phức tạp"
          },
          {
            "word": "susceptible",
            "meaning": "dễ bị ảnh hưởng, nhạy cảm"
          },
          {
            "word": "scarcity",
            "meaning": "sự khan hiếm, thiếu hụt"
          },
          {
            "word": "abundant",
            "meaning": "dồi dào, phong phú"
          }
        ],
        "keywordTable": [
          {
            "q": "indefinitely",
            "p": "without limit",
            "vi": "vô tận, không giới hạn",
            "ipa": "/ɪnˈdef.ɪ.nət.li/"
          },
          {
            "q": "robust",
            "p": "strong",
            "vi": "mạnh mẽ, ổn định",
            "ipa": "/rəʊˈbʌst/"
          },
          {
            "q": "specialised retinal cells sensitive to blue-enriched light",
            "p": "eye cells sensitive mostly to bluish light",
            "vi": "nhóm tế bào mắt chuyên biệt nhạy với ánh sáng xanh",
            "ipa": "/ˈret.ɪ.nəl/"
          },
          {
            "q": "reducing blue light without lowering overall brightness",
            "p": "changing colour alone matters less than brightness",
            "vi": "chỉ đổi tông màu mà không giảm độ sáng tổng thể",
            "ipa": "/ˈbraɪt.nəs/"
          },
          {
            "q": "larger pupils and lenses transmitting more short-wavelength light",
            "p": "eyes let in more light",
            "vi": "mắt tiếp nhận nhiều ánh sáng bước sóng ngắn hơn",
            "ipa": "/ˈpjuː.pəlz/"
          }
        ]
      },
      {
        "id": "t221-p4",
        "testId": "vstep-reading-07",
        "testNumber": "07",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "Shielding the Ovary: Lessons from Mouse Research",
        "titleVi": "Bảo vệ buồng trứng trước hóa trị: Bài học từ nghiên cứu trên chuột",
        "scanTerms": [
          "Müllerian",
          "AMH",
          "DNA"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t221-p4-p1s1",
                "en": "For many young women diagnosed with cancer, survival is not the only concern.",
                "vi": "Đối với nhiều phụ nữ trẻ được chẩn đoán mắc ung thư, sự sống còn không phải là mối bận tâm duy nhất."
              },
              {
                "id": "t221-p4-p1s2",
                "en": "Chemotherapy and radiation, while often lifesaving, can severely damage the ovaries, leading to early menopause and infertility.",
                "vi": "Hóa trị và xạ trị, dù thường giúp cứu sống người bệnh, có thể gây tổn thương nghiêm trọng cho buồng trứng, dẫn đến mãn kinh sớm và vô sinh."
              },
              {
                "id": "t221-p4-p1s3",
                "en": "Because women are born with a finite supply of eggs that cannot be replaced, any loss inflicted during treatment is, as far as current medicine can tell, permanent.",
                "vi": "Vì phụ nữ sinh ra với một nguồn trứng hữu hạn không thể thay thế, bất kỳ sự mất mát nào xảy ra trong quá trình điều trị, theo hiểu biết y học hiện nay, đều là vĩnh viễn."
              },
              {
                "id": "t221-p4-p1s4",
                "en": "As survival rates for many childhood and young-adult cancers have improved, the question of how to protect future fertility has become increasingly pressing.",
                "vi": "Khi tỷ lệ sống sót đối với nhiều loại ung thư ở trẻ em và người trẻ tuổi được cải thiện, câu hỏi làm thế nào để bảo vệ khả năng sinh sản trong tương lai ngày càng trở nên cấp thiết."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t221-p4-p2s1",
                "en": "Existing options are few.",
                "vi": "Các lựa chọn hiện có rất ít ỏi."
              },
              {
                "id": "t221-p4-p2s2",
                "en": "Eggs or embryos can be frozen before treatment begins, but the process requires hormonal stimulation that may take two weeks or more, a delay some patients cannot afford.",
                "vi": "Trứng hoặc phôi có thể được đông lạnh trước khi bắt đầu điều trị, nhưng quy trình này đòi hỏi kích thích nội tiết tố có thể mất hai tuần hoặc lâu hơn — khoảng thời gian trì hoãn mà một số bệnh nhân không thể chờ đợi."
              },
              {
                "id": "t221-p4-p2s3",
                "en": "Ovarian tissue can be removed and frozen for later reimplantation, though this involves surgery and, in certain cancers, a risk of reintroducing malignant cells.",
                "vi": "Mô buồng trứng có thể được lấy ra và đông lạnh để cấy ghép lại sau này, mặc dù cách này cần phẫu thuật và ở một số loại ung thư có nguy cơ đưa tế bào ác tính trở lại cơ thể."
              },
              {
                "id": "t221-p4-p2s4",
                "en": "Drugs that temporarily suppress ovarian activity during chemotherapy have also been used, but evidence of their effectiveness remains mixed.",
                "vi": "Các loại thuốc tạm thời ức chế hoạt động buồng trứng trong thời gian hóa trị cũng đã được sử dụng, nhưng bằng chứng về hiệu quả của chúng vẫn chưa thống nhất."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t221-p4-p3s1",
                "en": "It is against this background that recent experiments in mice have attracted considerable interest.",
                "vi": "Chính trong bối cảnh đó, các thí nghiệm gần đây trên chuột đã thu hút sự quan tâm đáng kể."
              },
              {
                "id": "t221-p4-p3s2",
                "en": "One line of research focuses on how chemotherapy destroys eggs.",
                "vi": "Một hướng nghiên cứu tập trung vào cách thức hóa trị phá hủy trứng."
              },
              {
                "id": "t221-p4-p3s3",
                "en": "Within the ovary, most eggs lie dormant inside structures called primordial follicles, of which only a few are activated at any time.",
                "vi": "Bên trong buồng trứng, phần lớn trứng nằm ở trạng thái ngủ yên trong các cấu trúc gọi là nang noãn nguyên thủy, và tại bất kỳ thời điểm nào chỉ có một số ít được kích hoạt."
              },
              {
                "id": "t221-p4-p3s4",
                "en": "Some scientists have proposed that chemotherapy not only kills eggs directly but also triggers a wave of activation, so that the dormant reserve burns out more quickly than it otherwise would.",
                "vi": "Một số nhà khoa học đề xuất rằng hóa trị không chỉ giết chết trứng trực tiếp mà còn châm ngòi cho một làn sóng kích hoạt, khiến kho dự trữ đang ngủ yên bị đốt cháy nhanh hơn bình thường."
              },
              {
                "id": "t221-p4-p3s5",
                "en": "If this is correct, slowing activation might protect a substantial part of the reserve.",
                "vi": "Nếu điều này đúng, việc làm chậm quá trình kích hoạt có thể bảo vệ được một phần đáng kể kho dự trữ đó."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t221-p4-p4s1",
                "en": "Experiments with anti-Müllerian hormone, or AMH, have offered tentative support for the idea.",
                "vi": "Các thí nghiệm với hormone kháng Müllerian, hay AMH, đã mang lại sự ủng hộ bước đầu cho giả thuyết này."
              },
              {
                "id": "t221-p4-p4s2",
                "en": "AMH, which is naturally produced by growing follicles, acts as a brake on the activation of dormant ones.",
                "vi": "AMH, vốn được tạo ra tự nhiên bởi các nang đang phát triển, đóng vai trò như chiếc phanh kìm hãm sự kích hoạt các nang đang ngủ yên."
              },
              {
                "id": "t221-p4-p4s3",
                "en": "When researchers gave mice additional AMH during chemotherapy, the animals retained noticeably more primordial follicles than untreated mice.",
                "vi": "Khi các nhà nghiên cứu bổ sung thêm AMH cho chuột trong quá trình hóa trị, những con vật này giữ lại được nhiều nang noãn nguyên thủy hơn rõ rệt so với những con chuột không được điều trị."
              },
              {
                "id": "t221-p4-p4s4",
                "en": "A separate group of studies has targeted a protein called CHK2, which helps trigger the death of eggs with damaged DNA.",
                "vi": "Một nhóm nghiên cứu riêng biệt đã nhắm vào một loại protein gọi là CHK2, chất giúp kích hoạt cái chết của những tế bào trứng có ADN bị tổn thương."
              },
              {
                "id": "t221-p4-p4s5",
                "en": "Mice lacking the protein, or given drugs that block it, retained eggs after radiation that would ordinarily have destroyed them, and some of these eggs produced healthy offspring.",
                "vi": "Những con chuột thiếu protein này, hoặc được dùng thuốc ức chế nó, đã giữ lại được trứng sau đợt xạ trị vốn thường sẽ phá hủy chúng, và một số trứng này đã tạo ra thế hệ con khỏe mạnh."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t221-p4-p5s1",
                "en": "Such findings are encouraging, but their implications for women should not be overstated.",
                "vi": "Những phát hiện như vậy rất đáng khích lệ, nhưng không nên thổi phồng ý nghĩa của chúng đối với phụ nữ."
              },
              {
                "id": "t221-p4-p5s2",
                "en": "Mice differ from humans in reproductive lifespan, ovarian structure and the doses of chemotherapy they can tolerate.",
                "vi": "Chuột khác con người về thời gian sinh sản, cấu trúc buồng trứng và liều lượng hóa trị mà chúng có thể chịu đựng."
              },
              {
                "id": "t221-p4-p5s3",
                "en": "Not only must any treatment be shown to protect eggs in people, but it must also be proven not to interfere with the cancer therapy itself, since the mechanisms that allow damaged eggs to survive could, in principle, also help tumour cells to do so.",
                "vi": "Bất kỳ liệu pháp nào không chỉ phải chứng minh được khả năng bảo vệ trứng ở người, mà còn phải được chứng minh là không cản trở chính quá trình điều trị ung thư, bởi các cơ chế giúp trứng bị tổn thương sống sót về nguyên tắc cũng có thể giúp tế bào khối u làm điều tương tự."
              },
              {
                "id": "t221-p4-p5s4",
                "en": "Moreover, eggs that survive with damaged DNA might carry genetic abnormalities, a possibility examined so far only superficially.",
                "vi": "Hơn nữa, những trứng sống sót với ADN bị hư hại có thể mang các bất thường di truyền, một khả năng cho đến nay mới chỉ được xem xét qua loa."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t221-p4-p6s1",
                "en": "Researchers are therefore cautious about timelines.",
                "vi": "Do đó, các nhà nghiên cứu tỏ ra thận trọng về mốc thời gian."
              },
              {
                "id": "t221-p4-p6s2",
                "en": "Translating a protective strategy from mouse to human typically requires years of further testing, beginning with studies of human ovarian tissue in the laboratory and progressing, if results justify it, to carefully controlled clinical trials.",
                "vi": "Việc chuyển hóa một chiến lược bảo vệ từ chuột sang người thường đòi hỏi nhiều năm thử nghiệm tiếp theo, bắt đầu từ nghiên cứu mô buồng trứng người trong phòng thí nghiệm rồi mới tiến tới, nếu kết quả đủ thuyết phục, các thử nghiệm lâm sàng được kiểm soát chặt chẽ."
              },
              {
                "id": "t221-p4-p6s3",
                "en": "Few experts expect such treatments to become routinely available in the near future.",
                "vi": "Ít chuyên gia kỳ vọng những phương pháp điều trị như vậy sẽ sớm được áp dụng rộng rãi trong tương lai gần."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t221-p4-p7s1",
                "en": "Even so, the research marks a conceptual shift.",
                "vi": "Dẫu vậy, nghiên cứu này đánh dấu một sự chuyển dịch về mặt tư duy."
              },
              {
                "id": "t221-p4-p7s2",
                "en": "Rather than accepting fertility loss as an unavoidable side effect and attempting to work around it, scientists are beginning to ask whether the ovary itself can be shielded during treatment.",
                "vi": "Thay vì chấp nhận mất khả năng sinh sản như một tác dụng phụ không thể tránh khỏi và tìm cách xoay xở quanh nó, các nhà khoa học đang bắt đầu đặt câu hỏi liệu bản thân buồng trứng có thể được che chắn trong suốt quá trình điều trị hay không."
              },
              {
                "id": "t221-p4-p7s3",
                "en": "Should that prove possible, it would complement rather than replace existing methods, offering an option to patients for whom freezing eggs or tissue is impractical.",
                "vi": "Nếu điều đó trở thành hiện thực, nó sẽ bổ sung chứ không thay thế các phương pháp hiện có, mang lại lựa chọn cho những bệnh nhân mà việc đông lạnh trứng hoặc mô là bất khả thi."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t221-q31",
            "num": 31,
            "statement": "According to the passage, why is freezing eggs unsuitable for some patients?",
            "options": [
              {
                "letter": "A",
                "text": "Preparing the eggs can delay urgently needed cancer treatment"
              },
              {
                "letter": "B",
                "text": "Frozen eggs cannot be used after chemotherapy has ended"
              },
              {
                "letter": "C",
                "text": "It requires surgery that may reintroduce cancer cells later"
              },
              {
                "letter": "D",
                "text": "Evidence of its effectiveness remains mixed and uncertain"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì Đoạn 2 cho biết việc đông lạnh trứng cần kích thích nội tiết mất từ hai tuần trở lên, tạo ra sự trì hoãn mà một số bệnh nhân không thể chờ trước khi điều trị ung thư."
          },
          {
            "id": "t221-q32",
            "num": 32,
            "statement": "The word \"finite\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "tiny"
              },
              {
                "letter": "B",
                "text": "final"
              },
              {
                "letter": "C",
                "text": "limited"
              },
              {
                "letter": "D",
                "text": "hidden"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p4-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án C đúng vì ở Đoạn 1, \"finite\" trong \"a finite supply of eggs that cannot be replaced\" nghĩa là nguồn trứng hữu hạn, đồng nghĩa với \"limited\"."
          },
          {
            "id": "t221-q33",
            "num": 33,
            "statement": "What can be inferred from paragraphs 3 and 4 about the AMH experiments?",
            "options": [
              {
                "letter": "A",
                "text": "They lend some support to the idea that activation drives loss"
              },
              {
                "letter": "B",
                "text": "They prove that chemotherapy damages eggs only through activation"
              },
              {
                "letter": "C",
                "text": "AMH is naturally produced by growing follicles in the ovary"
              },
              {
                "letter": "D",
                "text": "Losing follicles causes chemotherapy to become more effective"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t221-p4-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng vì Đoạn 3 đề xuất giả thuyết hóa trị làm cạn kiệt kho trứng do kích hoạt hàng loạt và Đoạn 4 nêu thí nghiệm AMH (chất hãm kích hoạt) đã ủng hộ bước đầu cho ý tưởng này."
          },
          {
            "id": "t221-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Freezing eggs before treatment is the best option for all women"
              },
              {
                "letter": "B",
                "text": "Mouse studies have already produced a cure for chemotherapy-related infertility"
              },
              {
                "letter": "C",
                "text": "Mouse research offers promising but uncertain ways to shield the ovary"
              },
              {
                "letter": "D",
                "text": "AMH and CHK2 are the only known causes of egg loss"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng vì toàn bài (Đoạn 3–6) vừa nêu triển vọng từ thí nghiệm trên chuột (AMH, CHK2) vừa nhấn mạnh những bất trắc và rào cản dài lâu trước khi áp dụng cho người."
          },
          {
            "id": "t221-q35",
            "num": 35,
            "statement": "The word \"this\" in paragraph 3 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "chemotherapy"
              },
              {
                "letter": "B",
                "text": "the burnout idea"
              },
              {
                "letter": "C",
                "text": "activation"
              },
              {
                "letter": "D",
                "text": "the dormant reserve"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t221-p4-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì ở câu cuối Đoạn 3 (\"If this is correct...\"), \"this\" quy chiếu về giả thuyết ngay câu trước rằng hóa trị làm kho trứng ngủ yên bị kích hoạt và cạn kiệt nhanh hơn."
          },
          {
            "id": "t221-q36",
            "num": 36,
            "statement": "According to the passage, what happened to mice in which CHK2 was blocked or absent?",
            "options": [
              {
                "letter": "A",
                "text": "They became unable to tolerate radiation at any dose"
              },
              {
                "letter": "B",
                "text": "Their eggs were all found to carry genetic abnormalities"
              },
              {
                "letter": "C",
                "text": "They produced more AMH and therefore retained more follicles"
              },
              {
                "letter": "D",
                "text": "They kept eggs radiation would normally have destroyed"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p4-p4s5",
            "location": "Đoạn 4",
            "explain": "Đáp án D đúng vì Đoạn 4 nêu rõ những con chuột thiếu protein CHK2 hoặc dùng thuốc ức chế nó đã giữ lại được trứng sau đợt xạ trị vốn thường phá hủy chúng."
          },
          {
            "id": "t221-q37",
            "num": 37,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Mice tolerate different chemotherapy doses from humans"
              },
              {
                "letter": "B",
                "text": "Men's fertility can also be protected using similar drugs"
              },
              {
                "letter": "C",
                "text": "Ovarian tissue can be frozen and later put back"
              },
              {
                "letter": "D",
                "text": "Women are born with a limited number of eggs"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t221-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì toàn bài chỉ bàn về buồng trứng và bảo vệ khả năng sinh sản ở phụ nữ (cùng thí nghiệm trên chuột), không hề nhắc đến khả năng sinh sản của nam giới."
          },
          {
            "id": "t221-q38",
            "num": 38,
            "statement": "The word \"complement\" in paragraph 7 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "add to"
              },
              {
                "letter": "B",
                "text": "outperform"
              },
              {
                "letter": "C",
                "text": "postpone"
              },
              {
                "letter": "D",
                "text": "praise"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t221-p4-p7s3",
            "location": "Đoạn 7",
            "explain": "Đáp án A đúng vì trong câu \"complement rather than replace existing methods\" ở Đoạn 7, \"complement\" mang nghĩa bổ sung cho các phương pháp sẵn có, gần nghĩa với \"add to\"."
          },
          {
            "id": "t221-q39",
            "num": 39,
            "statement": "According to the passage, why must protective treatments be tested carefully?",
            "options": [
              {
                "letter": "A",
                "text": "They might also help cancer cells survive the therapy"
              },
              {
                "letter": "B",
                "text": "They have already been shown to harm eggs in humans"
              },
              {
                "letter": "C",
                "text": "Mice are known to reject AMH given during chemotherapy"
              },
              {
                "letter": "D",
                "text": "Women usually refuse treatments that delay cancer therapy"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p4-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng vì Đoạn 5 cảnh báo cơ chế giúp trứng tổn thương sống sót về nguyên tắc cũng có thể giúp tế bào khối u sống sót, cản trở liệu pháp trị ung thư."
          },
          {
            "id": "t221-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By describing a single experiment in great technical detail"
              },
              {
                "letter": "B",
                "text": "By presenting promising mouse findings, then outlining obstacles to human use"
              },
              {
                "letter": "C",
                "text": "By comparing cancer survival rates across different age groups"
              },
              {
                "letter": "D",
                "text": "By arguing that existing fertility methods should now be abandoned"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t221-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng vì mạch lập luận của tác giả đi từ kết quả đầy hứa hẹn trên chuột (Đoạn 3–4) rồi phân tích các khác biệt sinh học, rủi ro và thời gian thử nghiệm dài ở người (Đoạn 5–6)."
          }
        ],
        "supportVocab": [
          {
            "word": "infertility",
            "meaning": "tình trạng vô sinh"
          },
          {
            "word": "malignant",
            "meaning": "ác tính (tế bào ung thư)"
          },
          {
            "word": "dormant",
            "meaning": "ở trạng thái ngủ yên, không hoạt động"
          },
          {
            "word": "tentative",
            "meaning": "bước đầu, mang tính thăm dò"
          },
          {
            "word": "abnormalities",
            "meaning": "những điểm bất thường"
          },
          {
            "word": "unavoidable",
            "meaning": "không thể tránh khỏi"
          }
        ],
        "keywordTable": [
          {
            "q": "finite",
            "p": "limited",
            "vi": "hữu hạn, có giới hạn",
            "ipa": "/ˈfaɪ.naɪt/"
          },
          {
            "q": "complement",
            "p": "add to",
            "vi": "bổ sung thêm vào",
            "ipa": "/ˈkɒm.plɪ.ment/"
          },
          {
            "q": "two weeks or more, a delay some patients cannot afford",
            "p": "delay urgently needed treatment",
            "vi": "trì hoãn việc điều trị khẩn cấp",
            "ipa": "/dɪˈleɪ/"
          },
          {
            "q": "help tumour cells to do so",
            "p": "help cancer cells survive",
            "vi": "giúp tế bào ung thư sống sót",
            "ipa": "/ˈtjuː.mər/"
          },
          {
            "q": "requires years of further testing",
            "p": "obstacles to human use",
            "vi": "những trở ngại trước khi áp dụng cho người",
            "ipa": "/ˈɒb.stə.kəlz/"
          }
        ]
      }
    ]
  },
  {
    "id": "vstep-reading-08",
    "testNumber": "08",
    "title": "Đề VSTEP Reading 08",
    "sourceFile": "vstep-owl-de-reading-223.pdf",
    "totalQuestions": 40,
    "durationMinutes": 60,
    "parts": [
      {
        "id": "t223-p1",
        "testId": "vstep-reading-08",
        "testNumber": "08",
        "part": 1,
        "level": "B1",
        "badge": "Part 1 - Dễ – Trung bình (B1)",
        "title": "Sa Pa: Vietnam's Mountain Escape",
        "titleVi": "Sa Pa: Điểm trốn nóng miền núi của Việt Nam",
        "scanTerms": [
          "Indochina",
          "September",
          "Fansipan",
          "Lao Cai",
          "Vietnam",
          "French",
          "1,500",
          "3,143",
          "Hanoi",
          "Hmong",
          "Sa Pa",
          "2016",
          "Roof",
          "300",
          "Dao",
          "Tay"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t223-p1-p1s1",
                "en": "High in the mountains of northern Vietnam, more than 300 kilometres from Hanoi, the town of Sa Pa has become one of the country's most popular destinations.",
                "vi": "Nằm trên vùng núi cao miền Bắc Việt Nam, cách Hà Nội hơn 300 km, thị trấn Sa Pa đã trở thành một trong những điểm đến nổi tiếng nhất cả nước."
              },
              {
                "id": "t223-p1-p1s2",
                "en": "Every year, millions of visitors travel there to enjoy its cool weather, green rice terraces and misty peaks.",
                "vi": "Mỗi năm, hàng triệu du khách tìm đến đây để tận hưởng thời tiết mát mẻ, những thửa ruộng bậc thang xanh mướt và những đỉnh núi mờ sương."
              },
              {
                "id": "t223-p1-p1s3",
                "en": "The town sits at around 1,500 metres above sea level, so even in summer the temperature is often pleasant, which makes it a welcome escape from the heat of the lowlands.",
                "vi": "Thị trấn nằm ở độ cao khoảng 1.500 mét so với mực nước biển, nên ngay cả vào mùa hè nhiệt độ thường vẫn dễ chịu, biến nơi đây thành điểm trốn cái nóng vùng đồng bằng được yêu thích."
              },
              {
                "id": "t223-p1-p1s4",
                "en": "Many come at weekends, while others stay for several days.",
                "vi": "Nhiều người đến vào dịp cuối tuần, trong khi những người khác ở lại trong vài ngày."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t223-p1-p2s1",
                "en": "Sa Pa was not always a tourist town.",
                "vi": "Sa Pa không phải lúc nào cũng là một thị trấn du lịch."
              },
              {
                "id": "t223-p1-p2s2",
                "en": "In the early twentieth century, French officials built holiday homes there because of its cool climate.",
                "vi": "Vào đầu thế kỷ hai mươi, các quan chức Pháp đã xây dựng nhà nghỉ dưỡng tại đây nhờ khí hậu mát mẻ của nó."
              },
              {
                "id": "t223-p1-p2s3",
                "en": "After many years of difficulty, the area opened to international tourists in the 1990s, and the number of visitors has grown quickly ever since.",
                "vi": "Sau nhiều năm khó khăn, khu vực này mở cửa đón khách du lịch quốc tế vào thập niên 1990, và lượng du khách đã tăng nhanh chóng kể từ đó."
              },
              {
                "id": "t223-p1-p2s4",
                "en": "Today, the journey is much easier than before.",
                "vi": "Ngày nay, hành trình di chuyển dễ dàng hơn trước rất nhiều."
              },
              {
                "id": "t223-p1-p2s5",
                "en": "A motorway connects Hanoi with Lao Cai, and travellers can reach Sa Pa by bus in about five or six hours.",
                "vi": "Một tuyến đường cao tốc nối liền Hà Nội với Lào Cai, và du khách có thể đi xe buýt tới Sa Pa trong khoảng năm hoặc sáu tiếng."
              },
              {
                "id": "t223-p1-p2s6",
                "en": "Many travellers also choose the overnight train, which is slower but more comfortable.",
                "vi": "Nhiều du khách cũng chọn tàu hỏa qua đêm, tuy chậm hơn nhưng thoải mái hơn."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t223-p1-p3s1",
                "en": "Many visitors come to see the rice terraces, which are cut into the hillsides like giant steps.",
                "vi": "Nhiều du khách đến để ngắm nhìn ruộng bậc thang được tạo hình trên các sườn đồi như những bậc thang khổng lồ."
              },
              {
                "id": "t223-p1-p3s2",
                "en": "They look especially beautiful in September, just before the harvest, when the fields turn bright yellow.",
                "vi": "Chúng trông đặc biệt đẹp vào tháng Chín, ngay trước mùa gặt, khi các cánh đồng chuyển sang màu vàng rực."
              },
              {
                "id": "t223-p1-p3s3",
                "en": "Others come to meet the local people.",
                "vi": "Những người khác đến để gặp gỡ người dân địa phương."
              },
              {
                "id": "t223-p1-p3s4",
                "en": "Sa Pa is home to several ethnic minority groups, including the Hmong, the Dao and the Tay, and many tourists join guided treks to their villages.",
                "vi": "Sa Pa là nơi sinh sống của nhiều nhóm dân tộc thiểu số, bao gồm người Mông, người Dao và người Tày, và nhiều du khách tham gia các chuyến đi bộ có hướng dẫn viên tới thăm bản làng của họ."
              },
              {
                "id": "t223-p1-p3s5",
                "en": "There, they can stay overnight in a homestay and learn about traditional crafts such as weaving and indigo dyeing.",
                "vi": "Tại đó, họ có thể nghỉ qua đêm ở nhà dân (homestay) và tìm hiểu các nghề thủ công truyền thống như dệt vải và nhuộm chàm."
              },
              {
                "id": "t223-p1-p3s6",
                "en": "Visitors often buy handmade bags and scarves as souvenirs.",
                "vi": "Du khách thường mua túi xách và khăn choàng làm bằng tay về làm quà lưu niệm."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t223-p1-p4s1",
                "en": "For those who prefer adventure, Fansipan, the highest mountain in Indochina at 3,143 metres, is a major attraction.",
                "vi": "Đối với những ai ưa thích phiêu lưu, Fansipan — ngọn núi cao nhất Đông Dương với độ cao 3.143 mét — là một điểm thu hút lớn."
              },
              {
                "id": "t223-p1-p4s2",
                "en": "In the past, climbing it took two or three days of hard walking through forests and over steep rocks.",
                "vi": "Trước đây, việc leo lên đỉnh núi mất hai đến ba ngày đi bộ vất vả xuyên rừng và vượt qua những dốc đá hiểm trở."
              },
              {
                "id": "t223-p1-p4s3",
                "en": "Since 2016, however, a cable car has carried visitors close to the summit in around fifteen minutes.",
                "vi": "Tuy nhiên, từ năm 2016, một tuyến cáp treo đã đưa du khách lên gần đỉnh núi chỉ trong khoảng mười lăm phút."
              },
              {
                "id": "t223-p1-p4s4",
                "en": "As a result, even people who are not very fit can now enjoy the view from the \"Roof of Indochina.\"",
                "vi": "Nhờ vậy, ngay cả những người không có thể lực tốt giờ đây cũng có thể chiêm ngưỡng khung cảnh từ \"Nóc nhà Đông Dương\"."
              },
              {
                "id": "t223-p1-p4s5",
                "en": "Some experienced hikers, though, still prefer to reach the top on foot.",
                "vi": "Dù vậy, một số người leo núi giàu kinh nghiệm vẫn thích tự chinh phục đỉnh núi bằng đường bộ."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t223-p1-p5s1",
                "en": "However, rapid growth has also brought problems.",
                "vi": "Tuy nhiên, sự phát triển nhanh chóng cũng kéo theo nhiều vấn đề."
              },
              {
                "id": "t223-p1-p5s2",
                "en": "New hotels and restaurants have been built very quickly, and some people worry that the town is losing its traditional character.",
                "vi": "Các khách sạn và nhà hàng mới được xây dựng quá nhanh, và một số người lo ngại thị trấn đang đánh mất nét truyền thống vốn có."
              },
              {
                "id": "t223-p1-p5s3",
                "en": "Traffic and rubbish have increased, and in busy periods the streets can be crowded and noisy.",
                "vi": "Giao thông và rác thải gia tăng, và vào những dịp cao điểm đường phố có thể trở nên đông đúc và ồn ào."
              },
              {
                "id": "t223-p1-p5s4",
                "en": "Some local children also sell souvenirs on the streets instead of attending school.",
                "vi": "Một số trẻ em địa phương cũng đi bán đồ lưu niệm trên phố thay vì đến trường."
              },
              {
                "id": "t223-p1-p5s5",
                "en": "To protect the area, local authorities are encouraging more responsible travel, such as hiring local guides and staying in family-run homestays.",
                "vi": "Để bảo vệ khu vực này, chính quyền địa phương đang khuyến khích du lịch có trách nhiệm hơn, chẳng hạn như thuê hướng dẫn viên bản địa và lưu trú tại các homestay do gia đình vận hành."
              },
              {
                "id": "t223-p1-p5s6",
                "en": "They also point out that tourism is still vital for the local economy.",
                "vi": "Họ cũng chỉ ra rằng du lịch vẫn giữ vai trò sống còn đối với nền kinh tế địa phương."
              },
              {
                "id": "t223-p1-p5s7",
                "en": "If it is managed carefully, many believe Sa Pa can keep its beauty for future visitors.",
                "vi": "Nếu được quản lý cẩn thận, nhiều người tin rằng Sa Pa có thể giữ được vẻ đẹp của mình cho các thế hệ du khách tương lai."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t223-q1",
            "num": 1,
            "statement": "According to the passage, why is Sa Pa often cool even in summer?",
            "options": [
              {
                "letter": "A",
                "text": "It is surrounded by thick forests that block the sun"
              },
              {
                "letter": "B",
                "text": "It is located high above sea level in the mountains"
              },
              {
                "letter": "C",
                "text": "It is far away from the busy city of Hanoi"
              },
              {
                "letter": "D",
                "text": "It receives heavy rain almost every day of the year"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì Đoạn 1 nêu rõ Sa Pa nằm ở độ cao khoảng 1.500 mét so với mực nước biển trên vùng núi nên ngay cả mùa hè nhiệt độ vẫn dễ chịu."
          },
          {
            "id": "t223-q2",
            "num": 2,
            "statement": "What is the passage mainly about?",
            "options": [
              {
                "letter": "A",
                "text": "The history of French holiday homes in northern Vietnam"
              },
              {
                "letter": "B",
                "text": "Why tourism has destroyed the traditional life of Sa Pa"
              },
              {
                "letter": "C",
                "text": "How to climb Fansipan, the highest mountain in Indochina"
              },
              {
                "letter": "D",
                "text": "Sa Pa's attractions as a destination and the challenges it faces"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t223-p1-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án D đúng vì các đoạn đầu giới thiệu sức hút của Sa Pa (khí hậu, ruộng bậc thang, bản sắc, Fansipan) và Đoạn 5 bàn về những thách thức từ sự phát triển du lịch quá nhanh."
          },
          {
            "id": "t223-q3",
            "num": 3,
            "statement": "The word \"misty\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "stormy"
              },
              {
                "letter": "B",
                "text": "foggy"
              },
              {
                "letter": "C",
                "text": "snowy"
              },
              {
                "letter": "D",
                "text": "mysterious"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p1-p1s2",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì ở Đoạn 1, \"misty\" trong cụm \"misty peaks\" (những đỉnh núi mờ sương) đồng nghĩa gần nhất với \"foggy\"."
          },
          {
            "id": "t223-q4",
            "num": 4,
            "statement": "According to the passage, when do the rice terraces look most attractive?",
            "options": [
              {
                "letter": "A",
                "text": "Shortly before the crop is collected, when fields turn golden"
              },
              {
                "letter": "B",
                "text": "In early spring, when farmers first plant the young rice"
              },
              {
                "letter": "C",
                "text": "In September, after the harvest has already finished"
              },
              {
                "letter": "D",
                "text": "In summer, when the fields are bright green"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p1-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án A đúng vì Đoạn 3 cho biết ruộng bậc thang đẹp nhất vào tháng Chín, ngay trước mùa thu hoạch, khi các cánh đồng chuyển sang màu vàng rực."
          },
          {
            "id": "t223-q5",
            "num": 5,
            "statement": "The word \"it\" in paragraph 5 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "the area"
              },
              {
                "letter": "B",
                "text": "the town"
              },
              {
                "letter": "C",
                "text": "tourism"
              },
              {
                "letter": "D",
                "text": "the local economy"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t223-p1-p5s7",
            "location": "Đoạn 5",
            "explain": "Đáp án C đúng vì ở câu cuối Đoạn 5 (\"If it is managed carefully...\"), đại từ \"it\" thay thế cho danh từ \"tourism\" ở câu ngay phía trước."
          },
          {
            "id": "t223-q6",
            "num": 6,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "French officials built holiday homes in Sa Pa long ago"
              },
              {
                "letter": "B",
                "text": "Tourists can learn about weaving in local villages"
              },
              {
                "letter": "C",
                "text": "A cable car now runs close to Fansipan's summit"
              },
              {
                "letter": "D",
                "text": "Sa Pa has its own small airport for domestic flights"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t223-p1-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng vì Đoạn 2 chỉ nhắc đến việc đến Sa Pa bằng đường cao tốc, xe buýt và tàu hỏa qua đêm, hoàn toàn không đề cập sân bay nội địa."
          },
          {
            "id": "t223-q7",
            "num": 7,
            "statement": "What can be inferred from paragraph 4 about the cable car?",
            "options": [
              {
                "letter": "A",
                "text": "Fansipan is the highest mountain in the whole of Indochina"
              },
              {
                "letter": "B",
                "text": "It lets far more kinds of people enjoy Fansipan's views"
              },
              {
                "letter": "C",
                "text": "More visitors came, so the cable car was eventually built"
              },
              {
                "letter": "D",
                "text": "It has made climbing Fansipan on foot completely impossible"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t223-p1-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng vì Đoạn 4 cho biết cáp treo đưa khách lên gần đỉnh Fansipan trong khoảng 15 phút, giúp cả những người không đủ thể lực cũng ngắm được cảnh từ \"Nóc nhà Đông Dương\"."
          },
          {
            "id": "t223-q8",
            "num": 8,
            "statement": "According to the passage, when did Sa Pa open to international tourists?",
            "options": [
              {
                "letter": "A",
                "text": "During the 1990s, after a long difficult period"
              },
              {
                "letter": "B",
                "text": "In the early twentieth century, under French rule"
              },
              {
                "letter": "C",
                "text": "Only after the new motorway to Lao Cai opened"
              },
              {
                "letter": "D",
                "text": "In 2016, when the cable car was built"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p1-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì Đoạn 2 ghi rõ sau nhiều năm khó khăn, Sa Pa đã mở cửa đón khách du lịch quốc tế vào thập niên 1990."
          },
          {
            "id": "t223-q9",
            "num": 9,
            "statement": "The word \"escape\" in paragraph 1 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "exit"
              },
              {
                "letter": "B",
                "text": "relief"
              },
              {
                "letter": "C",
                "text": "rescue"
              },
              {
                "letter": "D",
                "text": "trip"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p1-p1s3",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì trong ngữ cảnh \"a welcome escape from the heat\" ở Đoạn 1, \"escape\" mang nghĩa sự giải tỏa dễ chịu khỏi cái nóng, gần nghĩa với \"relief\"."
          },
          {
            "id": "t223-q10",
            "num": 10,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To persuade readers to climb Fansipan instead of using the cable car"
              },
              {
                "letter": "B",
                "text": "To criticise local authorities for allowing too many new hotels"
              },
              {
                "letter": "C",
                "text": "To explain how ethnic minority groups make traditional crafts"
              },
              {
                "letter": "D",
                "text": "To introduce Sa Pa as a destination and discuss its problems"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p1-p5s1",
            "location": "Đoạn 5",
            "explain": "Đáp án D đúng vì mục đích chính của tác giả là giới thiệu Sa Pa như một điểm du lịch nổi tiếng (Đoạn 1–4) rồi thảo luận các vấn đề nảy sinh và hướng quản lý (Đoạn 5)."
          }
        ],
        "supportVocab": [
          {
            "word": "lowlands",
            "meaning": "vùng đồng bằng, vùng đất thấp"
          },
          {
            "word": "harvest",
            "meaning": "mùa thu hoạch, vụ gặt"
          },
          {
            "word": "ethnic minority",
            "meaning": "dân tộc thiểu số"
          },
          {
            "word": "summit",
            "meaning": "đỉnh núi"
          },
          {
            "word": "character",
            "meaning": "bản sắc, nét đặc trưng"
          },
          {
            "word": "vital",
            "meaning": "sống còn, thiết yếu"
          }
        ],
        "keywordTable": [
          {
            "q": "misty",
            "p": "foggy",
            "vi": "mờ sương, nhiều sương mù",
            "ipa": "/ˈmɪs.ti/"
          },
          {
            "q": "escape",
            "p": "relief",
            "vi": "sự giải thoát, nơi trú tránh (cái nóng)",
            "ipa": "/ɪˈskeɪp/"
          },
          {
            "q": "before the harvest, when the fields turn bright yellow",
            "p": "before the crop is collected, when fields turn golden",
            "vi": "ngay trước vụ gặt khi đồng ruộng ngả vàng",
            "ipa": "/ˈhɑː.vɪst/"
          },
          {
            "q": "people who are not very fit can now enjoy the view",
            "p": "lets far more kinds of people enjoy views",
            "vi": "giúp nhiều đối tượng hơn chiêm ngưỡng cảnh đẹp",
            "ipa": "/ˈsʌm.ɪt/"
          }
        ]
      },
      {
        "id": "t223-p2",
        "testId": "vstep-reading-08",
        "testNumber": "08",
        "part": 2,
        "level": "B1–B2",
        "badge": "Part 2 - Trung bình (B1–B2)",
        "title": "The Left-Handed Puzzle",
        "titleVi": "Bí ẩn về người thuận tay trái",
        "scanTerms": [
          "Latin"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t223-p2-p1s1",
                "en": "Roughly one in ten people is left-handed, a proportion that appears to have remained remarkably stable across cultures and throughout recorded history.",
                "vi": "Khoảng một trên mười người thuận tay trái, một tỷ lệ dường như vẫn ổn định đáng kinh ngạc qua các nền văn hóa và trong suốt lịch sử được ghi chép."
              },
              {
                "id": "t223-p2-p1s2",
                "en": "Analyses of prehistoric tools and cave art suggest that our ancestors showed a similar bias towards the right hand tens of thousands of years ago.",
                "vi": "Các phân tích về công cụ thời tiền sử và tranh hang động cho thấy tổ tiên chúng ta cũng đã có xu hướng thiên về tay phải từ hàng chục nghìn năm trước."
              },
              {
                "id": "t223-p2-p1s3",
                "en": "Why such a consistent minority should persist at all has puzzled scientists for decades, and no single explanation has yet won universal acceptance.",
                "vi": "Vì sao một nhóm thiểu số ổn định như vậy lại tồn tại suốt thời gian dài vẫn làm các nhà khoa học đau đầu suốt nhiều thập kỷ, và cho đến nay chưa có lời giải thích đơn lẻ nào được chấp nhận rộng rãi."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t223-p2-p2s1",
                "en": "For much of history, left-handedness was viewed with suspicion.",
                "vi": "Trong phần lớn lịch sử, việc thuận tay trái từng bị nhìn nhận với ánh mắt nghi ngại."
              },
              {
                "id": "t223-p2-p2s2",
                "en": "The Latin word for \"left,\" sinister, eventually acquired its modern English meaning of something threatening, and in many languages the word for \"right\" is also associated with correctness or skill.",
                "vi": "Từ tiếng Latinh chỉ \"bên trái\" là sinister dần mang nghĩa tiếng Anh hiện đại là điều gì đó đe dọa, và trong nhiều ngôn ngữ từ chỉ \"bên phải\" cũng gắn liền với sự đúng đắn hoặc khéo léo."
              },
              {
                "id": "t223-p2-p2s3",
                "en": "Until well into the twentieth century, schools in numerous countries forced left-handed children to write with their right hand, sometimes by tying the left hand behind their backs.",
                "vi": "Cho đến tận thế kỷ hai mươi, trường học ở nhiều quốc gia vẫn ép trẻ thuận tay trái phải viết bằng tay phải, đôi khi bằng cách trói tay trái ra sau lưng."
              },
              {
                "id": "t223-p2-p2s4",
                "en": "As such practices declined, the recorded proportion of left-handers rose noticeably, suggesting that earlier figures had concealed a substantial number of converted left-handers.",
                "vi": "Khi những tập quán đó suy giảm, tỷ lệ người thuận tay trái được ghi nhận tăng lên rõ rệt, cho thấy các số liệu trước kia đã che giấu một lượng lớn người thuận tay trái bị ép chuyển tay."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t223-p2-p3s1",
                "en": "One notorious consequence of this history concerns life expectancy.",
                "vi": "Một hệ quả tai tiếng của lịch sử này liên quan đến tuổi thọ."
              },
              {
                "id": "t223-p2-p3s2",
                "en": "In the early 1990s, a widely publicised study claimed that left-handers died, on average, around nine years earlier than right-handers.",
                "vi": "Vào đầu những năm 1990, một nghiên cứu được truyền thông rộng rãi tuyên bố rằng người thuận tay trái chết sớm hơn người thuận tay phải trung bình khoảng chín năm."
              },
              {
                "id": "t223-p2-p3s3",
                "en": "Later analysis revealed a statistical artefact: because older generations had frequently been forced to switch hands, fewer elderly people identified as left-handed, which made left-handers appear to die younger.",
                "vi": "Phân tích sau đó đã phát hiện ra một sai lệch thống kê: vì các thế hệ lớn tuổi thường bị ép đổi tay từ nhỏ nên ít người cao tuổi tự nhận là thuận tay trái, khiến có vẻ như người thuận tay trái chết trẻ hơn."
              },
              {
                "id": "t223-p2-p3s4",
                "en": "The episode is now often cited as a cautionary example of how social change can distort apparently biological data.",
                "vi": "Câu chuyện này ngày nay thường được dẫn làm ví dụ cảnh tỉnh về việc biến đổi xã hội có thể làm sai lệch dữ liệu tưởng chừng mang tính sinh học như thế nào."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t223-p2-p4s1",
                "en": "Handedness seems to be established remarkably early.",
                "vi": "Việc thuận tay nào dường như được định hình từ rất sớm."
              },
              {
                "id": "t223-p2-p4s2",
                "en": "Ultrasound studies have observed that most foetuses prefer to suck their right thumb well before birth, and these preferences are strongly predictive of later hand use.",
                "vi": "Các nghiên cứu siêu âm quan sát thấy hầu hết thai nhi thích mút ngón tay cái bên phải từ rất lâu trước khi chào đời, và những thiên hướng này dự báo khá chính xác việc sử dụng tay về sau."
              },
              {
                "id": "t223-p2-p4s3",
                "en": "Genetics clearly plays a role, though a modest one: twin studies suggest that only around a quarter of the variation in handedness is inherited, and large genetic studies have identified dozens of contributing variants rather than a single \"left-handed gene.\"",
                "vi": "Di truyền học rõ ràng đóng một vai trò nhất định dù khiêm tốn: các nghiên cứu trên cặp song sinh cho thấy chỉ khoảng một phần tư sự khác biệt về tay thuận là do di truyền, và các nghiên cứu di truyền quy mô lớn đã xác định được hàng chục biến thể góp phần chứ không phải một \"gen thuận tay trái\" duy nhất."
              },
              {
                "id": "t223-p2-p4s4",
                "en": "The remainder appears to reflect developmental influences that remain poorly understood.",
                "vi": "Phần còn lại dường như phản ánh các ảnh hưởng trong quá trình phát triển mà giới khoa học vẫn chưa hiểu rõ."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t223-p2-p5s1",
                "en": "Handedness is also linked, if imperfectly, to how the brain divides its labour.",
                "vi": "Tay thuận cũng có mối liên hệ, dù không hoàn toàn tuyệt đối, với cách bộ não phân công lao động."
              },
              {
                "id": "t223-p2-p5s2",
                "en": "In the vast majority of right-handers, language is processed predominantly in the left hemisphere.",
                "vi": "Ở đại đa số người thuận tay phải, ngôn ngữ được xử lý chủ yếu ở bán cầu não trái."
              },
              {
                "id": "t223-p2-p5s3",
                "en": "Among left-handers, this pattern is less uniform: most still rely mainly on the left hemisphere, but a larger minority show right-hemisphere or more evenly distributed processing.",
                "vi": "Ở người thuận tay trái, mô hình này ít đồng nhất hơn: đa phần vẫn chủ yếu dựa vào bán cầu trái, nhưng một nhóm thiểu số lớn hơn cho thấy sự xử lý ở bán cầu phải hoặc phân bố đồng đều hơn."
              },
              {
                "id": "t223-p2-p5s4",
                "en": "Researchers caution, however, against assuming that such differences translate into distinct abilities, and popular claims that left-handers are inherently more creative have found little consistent support.",
                "vi": "Tuy nhiên, các nhà nghiên cứu cảnh báo không nên cho rằng những khác biệt như vậy dẫn đến các năng lực riêng biệt, và những lời đồn phổ biến cho rằng người thuận tay trái vốn sáng tạo hơn ít tìm thấy bằng chứng nhất quán."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t223-p2-p6s1",
                "en": "Where left-handers do seem to enjoy a measurable advantage is in certain competitive sports.",
                "vi": "Nơi mà người thuận tay trái thực sự có vẻ nắm giữ một lợi thế đo lường được là trong một số môn thể thao đối kháng."
              },
              {
                "id": "t223-p2-p6s2",
                "en": "In interactive contests such as fencing, boxing and tennis, left-handers are markedly overrepresented at elite levels, whereas in non-interactive sports such as gymnastics or darts they are not.",
                "vi": "Trong các môn thi đấu tương tác trực tiếp như đấu kiếm, quyền anh và quần vợt, tỷ lệ người thuận tay trái ở đẳng cấp đỉnh cao cao hơn hẳn mức trung bình, trong khi ở các môn không tương tác như thể dục dụng cụ hay phi tiêu thì không như vậy."
              },
              {
                "id": "t223-p2-p6s3",
                "en": "A leading explanation is that most athletes train mainly against right-handers.",
                "vi": "Một lời giải thích hàng đầu là hầu hết các vận động viên chủ yếu tập luyện với đối thủ thuận tay phải."
              },
              {
                "id": "t223-p2-p6s4",
                "en": "When they face a left-handed rival, the unfamiliar angles can be difficult to anticipate.",
                "vi": "Khi họ đối đầu với một đối thủ thuận tay trái, những góc đánh lạ lẫm có thể rất khó phán đoán."
              },
              {
                "id": "t223-p2-p6s5",
                "en": "Some researchers have even speculated that a similar advantage in combat helped left-handedness persist throughout human evolution, although this remains difficult to test.",
                "vi": "Một số nhà nghiên cứu thậm chí suy đoán rằng lợi thế tương tự trong chiến đấu đã giúp tính trạng thuận tay trái tồn tại suốt quá trình tiến hóa của loài người, dù điều này vẫn khó kiểm chứng."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t223-p2-p7s1",
                "en": "Everyday life, meanwhile, remains designed largely for the right-handed majority.",
                "vi": "Trong khi đó, đời sống thường nhật vẫn được thiết kế chủ yếu cho đa số người thuận tay phải."
              },
              {
                "id": "t223-p2-p7s2",
                "en": "Scissors and can openers can be awkward for left-handers, who often adapt without noticing how much they compensate.",
                "vi": "Kéo và đồ mở hộp có thể gây lúng túng cho người thuận tay trái, những người thường tự thích nghi mà chẳng nhận ra mình phải bù đắp nhiều đến mức nào."
              },
              {
                "id": "t223-p2-p7s3",
                "en": "Specialised products are now widely available, yet such small inconveniences are a reminder that a minority can be overlooked simply because the world has been built around the preferences of the many.",
                "vi": "Các sản phẩm chuyên dụng hiện nay đã có bán rộng rãi, song những bất tiện nhỏ nhặt ấy là lời nhắc nhở rằng một nhóm thiểu số có thể bị bỏ quên đơn giản vì thế giới được xây dựng xoay quanh thói quen của số đông."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t223-q11",
            "num": 11,
            "statement": "According to the passage, why did the recorded number of left-handers rise in the twentieth century?",
            "options": [
              {
                "letter": "A",
                "text": "Fewer children were made to switch to their right hand"
              },
              {
                "letter": "B",
                "text": "Left-handedness became more common for genetic reasons"
              },
              {
                "letter": "C",
                "text": "Schools began encouraging all pupils to write left-handed"
              },
              {
                "letter": "D",
                "text": "The word sinister lost its threatening meaning in English"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p2-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án A đúng vì Đoạn 2 giải thích khi việc ép trẻ thuận tay trái phải viết bằng tay phải giảm dần vào thế kỷ 20, tỷ lệ người thuận tay trái được ghi nhận đã tăng lên rõ rệt."
          },
          {
            "id": "t223-q12",
            "num": 12,
            "statement": "The word \"concealed\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "exaggerated"
              },
              {
                "letter": "B",
                "text": "hidden"
              },
              {
                "letter": "C",
                "text": "destroyed"
              },
              {
                "letter": "D",
                "text": "included"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p2-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án B đúng vì trong ngữ cảnh \"earlier figures had concealed a substantial number...\" ở Đoạn 2, \"concealed\" mang nghĩa che giấu, đồng nghĩa với \"hidden\"."
          },
          {
            "id": "t223-q13",
            "num": 13,
            "statement": "Which of the following best summarises the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Left-handers are more creative and talented than right-handers"
              },
              {
                "letter": "B",
                "text": "Left-handedness is ancient, partly understood, and shaped by society"
              },
              {
                "letter": "C",
                "text": "Genes alone determine whether a person becomes left-handed"
              },
              {
                "letter": "D",
                "text": "Left-handers die younger because of a hidden biological weakness"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p2-p2s1",
            "location": "Đoạn 2",
            "explain": "Đáp án B đúng vì bài viết trình bày lịch sử lâu đời của thuận tay trái (Đoạn 1), sự kỳ thị của xã hội (Đoạn 2–3), và những hiểu biết khoa học còn dang dở về di truyền, não bộ và thể thao (Đoạn 4–6)."
          },
          {
            "id": "t223-q14",
            "num": 14,
            "statement": "What can be inferred from paragraph 3 about the life expectancy study?",
            "options": [
              {
                "letter": "A",
                "text": "Its result reflected social change more than biology"
              },
              {
                "letter": "B",
                "text": "It proved that forced switching shortens left-handers' lives"
              },
              {
                "letter": "C",
                "text": "Left-handers really do die about nine years earlier"
              },
              {
                "letter": "D",
                "text": "Older left-handers hid their handedness to live longer"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t223-p2-p3s1",
            "location": "Đoạn 3",
            "explain": "Đáp án A đúng vì Đoạn 3 chỉ ra kết luận người thuận tay trái chết sớm hơn thực chất là sai lệch thống kê do người lớn tuổi trước kia bị ép đổi tay, phản ánh biến đổi xã hội chứ không phải sinh học."
          },
          {
            "id": "t223-q15",
            "num": 15,
            "statement": "According to the passage, what do genetic studies suggest about handedness?",
            "options": [
              {
                "letter": "A",
                "text": "A single gene has been identified as the main cause"
              },
              {
                "letter": "B",
                "text": "Many genes play a part, but inheritance explains only some variation"
              },
              {
                "letter": "C",
                "text": "Thumb-sucking before birth is determined entirely by genes"
              },
              {
                "letter": "D",
                "text": "Heredity accounts for about three quarters of the variation"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t223-p2-p4s3",
            "location": "Đoạn 4",
            "explain": "Đáp án B đúng vì Đoạn 4 nêu di truyền chỉ giải thích khoảng một phần tư sự khác biệt tay thuận và có hàng chục biến thể góp phần chứ không phải một gen đơn lẻ."
          },
          {
            "id": "t223-q16",
            "num": 16,
            "statement": "The word \"they\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "right-handers"
              },
              {
                "letter": "B",
                "text": "elite levels"
              },
              {
                "letter": "C",
                "text": "non-interactive sports"
              },
              {
                "letter": "D",
                "text": "most athletes"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t223-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án D đúng vì đại từ \"they\" ở câu 4 Đoạn 6 (\"When they face a left-handed rival...\") thay thế cho \"most athletes\" ở câu ngay trước đó."
          },
          {
            "id": "t223-q17",
            "num": 17,
            "statement": "The word \"artefact\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "genetic factor"
              },
              {
                "letter": "B",
                "text": "historical object"
              },
              {
                "letter": "C",
                "text": "misleading by-product"
              },
              {
                "letter": "D",
                "text": "deliberate fraud"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p2-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án C đúng vì ở Đoạn 3, \"statistical artefact\" dùng để chỉ kết quả sai lệch giả tạo sinh ra từ cách phân nhóm dữ liệu cũ, gần nghĩa nhất với \"misleading by-product\"."
          },
          {
            "id": "t223-q18",
            "num": 18,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Prehistoric evidence points to a similar right-hand preference"
              },
              {
                "letter": "B",
                "text": "Some schools once tied children's left hands behind them"
              },
              {
                "letter": "C",
                "text": "Most left-handers still process language mainly in the left hemisphere"
              },
              {
                "letter": "D",
                "text": "Left-handers tend to recover more quickly from brain injuries"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t223-p2-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án D đúng vì dù Đoạn 5 có bàn về sự phân bố xử lý ngôn ngữ giữa hai bán cầu não, bài đọc không hề nhắc đến việc người thuận tay trái hồi phục nhanh hơn sau chấn thương não."
          },
          {
            "id": "t223-q19",
            "num": 19,
            "statement": "According to the passage, in which sports are left-handers overrepresented at top levels?",
            "options": [
              {
                "letter": "A",
                "text": "In individual sports such as gymnastics and darts"
              },
              {
                "letter": "B",
                "text": "In contests where players react directly to opponents"
              },
              {
                "letter": "C",
                "text": "Only in fencing, where the advantage was first noticed"
              },
              {
                "letter": "D",
                "text": "In almost every sport, whether interactive or not"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p2-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng vì Đoạn 6 nêu rõ người thuận tay trái chiếm tỷ lệ vượt trội ở các môn tương tác trực tiếp như đấu kiếm, quyền anh, quần vợt chứ không phải các môn không đối kháng như thể dục dụng cụ hay phi tiêu."
          },
          {
            "id": "t223-q20",
            "num": 20,
            "statement": "What is the writer's main purpose in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "To criticise companies for designing products for right-handers"
              },
              {
                "letter": "B",
                "text": "To prove left-handers have a natural advantage in sport"
              },
              {
                "letter": "C",
                "text": "To explore what is known about left-handedness"
              },
              {
                "letter": "D",
                "text": "To argue that left-handed children should be retrained"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p2-p2s1",
            "location": "Đoạn 2",
            "explain": "Đáp án C đúng vì mục đích chính của tác giả là khám phá những điều khoa học đã biết và chưa biết xung quanh hiện tượng thuận tay trái từ lịch sử, sinh học đến đời sống."
          }
        ],
        "supportVocab": [
          {
            "word": "proportion",
            "meaning": "tỷ lệ"
          },
          {
            "word": "suspicion",
            "meaning": "sự nghi ngờ, dè chừng"
          },
          {
            "word": "distort",
            "meaning": "làm sai lệch, bóp méo"
          },
          {
            "word": "predictive",
            "meaning": "có khả năng dự báo"
          },
          {
            "word": "predominantly",
            "meaning": "chủ yếu, phần lớn"
          },
          {
            "word": "overrepresented",
            "meaning": "có tỷ lệ vượt trội so với mức chung"
          }
        ],
        "keywordTable": [
          {
            "q": "concealed",
            "p": "hidden",
            "vi": "che giấu, ẩn đi",
            "ipa": "/kənˈsiːld/"
          },
          {
            "q": "artefact",
            "p": "misleading by-product",
            "vi": "hiện tượng giả/sai lệch do phương pháp thu thập",
            "ipa": "/ˈɑː.tɪ.fækt/"
          },
          {
            "q": "dozens of contributing variants rather than a single gene",
            "p": "many genes play a part",
            "vi": "nhiều biến thể gen cùng đóng góp",
            "ipa": "/ˈveə.ri.ənts/"
          },
          {
            "q": "interactive contests such as fencing, boxing and tennis",
            "p": "contests where players react directly to opponents",
            "vi": "các môn đối kháng tương tác trực tiếp với đối thủ",
            "ipa": "/ˌɪn.tərˈæk.tɪv/"
          }
        ]
      },
      {
        "id": "t223-p3",
        "testId": "vstep-reading-08",
        "testNumber": "08",
        "part": 3,
        "level": "B2",
        "badge": "Part 3 - Trung bình – Khá (B2)",
        "title": "Burning Fields: Stubble Fires in Northern India",
        "titleVi": "Đốt rơm rạ trên đồng: Khói bụi miền Bắc Ấn Độ",
        "scanTerms": [
          "Happy Seeder",
          "November",
          "Delhi's",
          "Haryana",
          "October",
          "Punjab",
          "Delhi",
          "India",
          "2009",
          "June"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t223-p3-p1s1",
                "en": "Every autumn, a thick grey haze settles over Delhi and much of northern India.",
                "vi": "Mỗi độ thu về, một lớp sương mù xám dày đặc lại bao phủ Delhi và phần lớn miền Bắc Ấn Độ."
              },
              {
                "id": "t223-p3-p1s2",
                "en": "Schools close, flights are delayed and hospitals report rising numbers of patients with breathing problems.",
                "vi": "Trường học phải đóng cửa, các chuyến bay bị hoãn và các bệnh viện ghi nhận số bệnh nhân gặp vấn đề hô hấp tăng cao."
              },
              {
                "id": "t223-p3-p1s3",
                "en": "While vehicle exhaust, construction dust and industrial emissions all contribute, one seasonal source attracts particular attention: the burning of rice stubble across the fields of Punjab and Haryana, hundreds of kilometres away.",
                "vi": "Mặc dù khí thải xe cộ, bụi xây dựng và khí thải công nghiệp đều góp phần gây ra tình trạng này, có một nguồn gây ô nhiễm theo mùa đặc biệt thu hút sự chú ý: việc đốt gốc rạ sau thu hoạch lúa trên khắp các cánh đồng ở Punjab và Haryana, cách đó hàng trăm km."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t223-p3-p2s1",
                "en": "The practice is rooted less in carelessness than in economics.",
                "vi": "Tập quán này bắt nguồn từ bài toán kinh tế nhiều hơn là sự bất cẩn."
              },
              {
                "id": "t223-p3-p2s2",
                "en": "After the rice harvest in October, farmers have only a few weeks to clear their fields before the wheat must be sown, since a late start can significantly reduce yields.",
                "vi": "Sau vụ thu hoạch lúa vào tháng Mười, nông dân chỉ có vài tuần để dọn sạch đồng ruộng trước khi phải gieo lúa mì, vì gieo muộn có thể làm giảm đáng kể năng suất."
              },
              {
                "id": "t223-p3-p2s3",
                "en": "Combine harvesters cut the grain but leave behind tall stalks that are difficult to remove.",
                "vi": "Máy gặt đập liên hợp cắt lấy hạt lúa nhưng để lại những thân rạ cao rất khó thu dọn."
              },
              {
                "id": "t223-p3-p2s4",
                "en": "Setting them alight costs nothing and takes a matter of hours, whereas clearing them by hand or machine requires labour and equipment that many smallholders cannot easily afford.",
                "vi": "Châm lửa đốt chúng không tốn chi phí và chỉ mất vài giờ, trong khi việc dọn dẹp bằng tay hay máy móc đòi hỏi nhân công và thiết bị mà nhiều hộ tiểu nông khó có khả năng chi trả."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t223-p3-p3s1",
                "en": "Ironically, a policy designed to address a different environmental problem may have made matters worse. [1]",
                "vi": "Trớ trêu thay, một chính sách được thiết kế nhằm giải quyết một vấn đề môi trường khác có thể đã làm tình hình tệ hơn. [1]"
              },
              {
                "id": "t223-p3-p3s2",
                "en": "Concerned about rapidly falling groundwater levels, Punjab passed a law in 2009 that prevented farmers from transplanting rice seedlings before mid-June, when the monsoon rains usually arrive. [2]",
                "vi": "Lo ngại về mực nước ngầm sụt giảm nhanh chóng, bang Punjab đã ban hành đạo luật vào năm 2009 ngăn nông dân cấy mạ lúa trước giữa tháng Sáu, thời điểm mưa gió mùa thường bắt đầu. [2]"
              },
              {
                "id": "t223-p3-p3s3",
                "en": "The measure succeeded in reducing water extraction, but it also pushed the rice harvest later into the year. [3]",
                "vi": "Biện pháp này đã thành công trong việc giảm khai thác nước, nhưng nó cũng đẩy vụ thu hoạch lúa lùi muộn hơn trong năm. [3]"
              },
              {
                "id": "t223-p3-p3s4",
                "en": "As a result, the window between harvesting rice and sowing wheat narrowed, and burning coincided more closely with the cold, still weather that traps pollutants near the ground. [4]",
                "vi": "Kết quả là khoảng thời gian giữa thu hoạch lúa và gieo lúa mì bị thu hẹp lại, và việc đốt rơm rạ trùng khớp sát hơn với tiết trời lạnh, lặng gió vốn giữ các chất ô nhiễm sát mặt đất. [4]"
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t223-p3-p4s1",
                "en": "Estimates of stubble burning's contribution to Delhi's pollution vary widely, partly because the share changes daily with the weather.",
                "vi": "Các ước tính về mức độ đóng góp của việc đốt rơm rạ đối với ô nhiễm ở Delhi chênh lệch rất lớn, một phần vì tỷ lệ này thay đổi từng ngày theo thời tiết."
              },
              {
                "id": "t223-p3-p4s2",
                "en": "On some days in early November it may account for a large proportion of fine particulate matter; on others, its contribution is minor.",
                "vi": "Vào một số ngày đầu tháng Mười Một, nó có thể chiếm tỷ trọng lớn trong lượng bụi mịn; vào những ngày khác, đóng góp của nó lại không đáng kể."
              },
              {
                "id": "t223-p3-p4s3",
                "en": "Such variability has allowed different groups to emphasise or downplay the problem according to their interests, and it complicates efforts to judge whether interventions are working.",
                "vi": "Sự biến động như vậy đã tạo điều kiện cho các nhóm khác nhau phóng đại hoặc hạ thấp vấn đề tùy theo lợi ích của họ, đồng thời gây khó khăn cho việc đánh giá xem các biện pháp can thiệp có phát huy tác dụng hay không."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t223-p3-p5s1",
                "en": "Authorities have responded with a mixture of penalties and incentives.",
                "vi": "Chính quyền đã phản ứng bằng sự kết hợp giữa xử phạt và khuyến khích."
              },
              {
                "id": "t223-p3-p5s2",
                "en": "Fines for burning exist but are inconsistently enforced, not least because punishing farmers carries political risks.",
                "vi": "Các mức phạt đối với hành vi đốt đồng có tồn tại nhưng được thực thi thiếu nhất quán, một phần quan trọng vì việc trừng phạt nông dân tiềm ẩn nhiều rủi ro chính trị."
              },
              {
                "id": "t223-p3-p5s3",
                "en": "Governments have also subsidised machinery such as the \"Happy Seeder,\" which sows wheat directly through the stubble, removing the need to clear it.",
                "vi": "Chính phủ cũng trợ giá các loại máy móc như \"Happy Seeder\", loại máy gieo hạt lúa mì trực tiếp xuyên qua lớp gốc rạ, loại bỏ nhu cầu phải dọn sạch đồng."
              },
              {
                "id": "t223-p3-p5s4",
                "en": "Uptake has grown, though many farmers complain that the machines are expensive to operate and that rental services are scarce at precisely the moment demand peaks.",
                "vi": "Mức độ áp dụng đã tăng lên, dù nhiều nông dân phàn nàn rằng chi phí vận hành máy đắt đỏ và dịch vụ cho thuê lại khan hiếm đúng vào thời điểm nhu cầu đạt đỉnh."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t223-p3-p6s1",
                "en": "Other approaches aim to turn the straw from waste into a resource.",
                "vi": "Những cách tiếp cận khác hướng tới việc biến rơm rạ từ chất thải thành tài nguyên."
              },
              {
                "id": "t223-p3-p6s2",
                "en": "A microbial spray is intended to break stubble down in the field within a few weeks, though results have reportedly been mixed under real farming conditions.",
                "vi": "Một loại chế phẩm vi sinh dạng xịt được kỳ vọng sẽ phân hủy gốc rạ ngay trên đồng trong vòng vài tuần, dù kết quả ghi nhận được trong điều kiện canh tác thực tế còn chưa đồng đều."
              },
              {
                "id": "t223-p3-p6s3",
                "en": "Elsewhere, straw is collected for use in power plants, packaging or biofuel production.",
                "vi": "Ở những nơi khác, rơm rạ được thu gom để sử dụng trong các nhà máy điện, làm bao bì hoặc sản xuất nhiên liệu sinh học."
              },
              {
                "id": "t223-p3-p6s4",
                "en": "These, however, remain limited in scale, largely because transporting bulky, low-value material over long distances is rarely profitable.",
                "vi": "Tuy nhiên, các giải pháp này vẫn bị giới hạn về quy mô, chủ yếu vì việc vận chuyển vật liệu cồng kềnh, giá trị thấp qua quãng đường dài hiếm khi mang lại lợi nhuận."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t223-p3-p7s1",
                "en": "Many experts argue that lasting change will require addressing the incentives that make rice so dominant in the region.",
                "vi": "Nhiều chuyên gia lập luận rằng sự thay đổi lâu dài đòi hỏi phải giải quyết các cơ chế khuyến khích khiến cây lúa chiếm thế độc tôn trong khu vực."
              },
              {
                "id": "t223-p3-p7s2",
                "en": "Guaranteed government prices for rice and wheat encourage farmers to keep growing water-hungry paddy, even in areas poorly suited to it.",
                "vi": "Mức giá thu mua được chính phủ bảo đảm cho lúa gạo và lúa mì khuyến khích nông dân tiếp tục trồng loại lúa tốn nhiều nước, ngay cả ở những vùng ít phù hợp với cây lúa."
              },
              {
                "id": "t223-p3-p7s3",
                "en": "A shift towards crops such as maize or pulses could reduce both stubble and groundwater depletion, but such a transition would demand reliable markets and support for farmers during the change.",
                "vi": "Việc chuyển đổi sang các loại cây trồng như ngô hoặc cây họ đậu có thể làm giảm cả lượng rơm rạ lẫn tình trạng cạn kiệt nước ngầm, nhưng quá trình chuyển đổi đó đòi hỏi thị trường ổn định và sự hỗ trợ cho nông dân trong giai đoạn thay đổi."
              },
              {
                "id": "t223-p3-p7s4",
                "en": "Recent satellite data suggest that the number of fires has fallen, though some observers caution that burning may simply have shifted to times when satellites are not passing overhead.",
                "vi": "Dữ liệu vệ tinh gần đây cho thấy số lượng đám cháy đã giảm, dù một số nhà quan sát cảnh báo rằng việc đốt đồng có thể chỉ đơn giản là chuyển sang những khung giờ vệ tinh không bay qua phía trên."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t223-q21",
            "num": 21,
            "statement": "According to the passage, why do many farmers burn their rice stubble?",
            "options": [
              {
                "letter": "A",
                "text": "Government rules require fields to be cleared within days"
              },
              {
                "letter": "B",
                "text": "They believe the ash improves the quality of their soil"
              },
              {
                "letter": "C",
                "text": "It is the quickest, cheapest way to prepare for wheat"
              },
              {
                "letter": "D",
                "text": "Combine harvesters are unable to cut rice stalks at all"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p3-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án C đúng vì Đoạn 2 nêu rõ nông dân chỉ có vài tuần ngắn ngủi trước khi gieo lúa mì và đốt rạ không tốn tiền, chỉ mất vài giờ thay vì thuê nhân công hay máy móc đắt đỏ."
          },
          {
            "id": "t223-q22",
            "num": 22,
            "statement": "The word \"smallholders\" in paragraph 2 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "landowners"
              },
              {
                "letter": "B",
                "text": "landless labourers"
              },
              {
                "letter": "C",
                "text": "small-scale farmers"
              },
              {
                "letter": "D",
                "text": "shareholders"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p3-p2s4",
            "location": "Đoạn 2",
            "explain": "Đáp án C đúng vì ở Đoạn 2, \"smallholders\" dùng để chỉ những hộ nông dân có diện tích nhỏ khó đủ tiền thuê máy móc hay nhân công dọn rạ, đồng nghĩa với \"small-scale farmers\"."
          },
          {
            "id": "t223-q23",
            "num": 23,
            "statement": "Which of the following best expresses the main idea of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Delhi's air pollution is caused mainly by farmers in Punjab"
              },
              {
                "letter": "B",
                "text": "Stubble burning has economic roots and needs several combined solutions"
              },
              {
                "letter": "C",
                "text": "Punjab's groundwater law was the sole cause of stubble burning"
              },
              {
                "letter": "D",
                "text": "Machines like the Happy Seeder have solved the stubble problem"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "main_idea",
            "qTypeLabel": "Ý chính (Main Idea)",
            "evidenceSentenceId": "t223-p3-p1s1",
            "location": "Toàn bài (Đoạn 1 & Kết bài)",
            "explain": "Đáp án B đúng vì bài đọc giải thích gốc rễ kinh tế của việc đốt rơm rạ (Đoạn 2–3) và phân tích nhiều hướng giải quyết phối hợp từ chế tài, máy móc, chế phẩm sinh học đến chuyển đổi cơ cấu cây trồng (Đoạn 5–7)."
          },
          {
            "id": "t223-q24",
            "num": 24,
            "statement": "What can be inferred from paragraph 3 about Punjab's 2009 law?",
            "options": [
              {
                "letter": "A",
                "text": "The monsoon rains usually arrive in mid-June"
              },
              {
                "letter": "B",
                "text": "It failed to slow the decline of groundwater levels"
              },
              {
                "letter": "C",
                "text": "It was introduced mainly to reduce stubble burning"
              },
              {
                "letter": "D",
                "text": "It eased one problem while unintentionally worsening another"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t223-p3-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng vì Đoạn 3 cho thấy đạo luật năm 2009 giảm được tình trạng khai thác nước ngầm nhưng lại vô tình đẩy vụ gặt muộn hơn, khiến việc đốt rạ rơi đúng vào mùa thời tiết lạnh lặng gió giữ khói bụi."
          },
          {
            "id": "t223-q25",
            "num": 25,
            "statement": "The word \"These\" in paragraph 6 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "farming conditions"
              },
              {
                "letter": "B",
                "text": "such uses of straw"
              },
              {
                "letter": "C",
                "text": "long distances"
              },
              {
                "letter": "D",
                "text": "power plants"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t223-p3-p6s4",
            "location": "Đoạn 6",
            "explain": "Đáp án B đúng vì đại từ \"These\" ở đầu câu 4 Đoạn 6 quy chiếu về các phương án tận dụng rơm rạ làm nhiên liệu cho nhà máy điện, bao bì hoặc nhiên liệu sinh học nêu ngay ở câu trước."
          },
          {
            "id": "t223-q26",
            "num": 26,
            "statement": "Which of the following square brackets [1], [2], [3], or [4] best indicates where the following sentence could be added? 'Smoke that might once have dispersed quickly now lingered over the plains for days.'",
            "options": [
              {
                "letter": "A",
                "text": "[1]"
              },
              {
                "letter": "B",
                "text": "[2]"
              },
              {
                "letter": "C",
                "text": "[3]"
              },
              {
                "letter": "D",
                "text": "[4]"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "insertion",
            "qTypeLabel": "Chèn câu vào đoạn (Sentence Insertion)",
            "evidenceSentenceId": "t223-p3-p3s4",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng vì câu cần chèn (\"Làn khói vốn có thể tan nhanh trước kia nay lơ lửng trên đồng bằng suốt nhiều ngày\") mô tả trực tiếp hệ quả của tiết trời lạnh, lặng gió giữ chất ô nhiễm sát mặt đất ở vị trí [4] Đoạn 3."
          },
          {
            "id": "t223-q27",
            "num": 27,
            "statement": "According to the passage, what is a common complaint about the Happy Seeder?",
            "options": [
              {
                "letter": "A",
                "text": "It is costly to run and hard to rent when needed"
              },
              {
                "letter": "B",
                "text": "It is banned in areas where burning is enforced"
              },
              {
                "letter": "C",
                "text": "It requires farmers to clear their fields by hand first"
              },
              {
                "letter": "D",
                "text": "It damages the wheat when sowing through stubble"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p3-p5s3",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng vì câu cuối Đoạn 5 nêu phàn nàn phổ biến của nông dân rằng máy Happy Seeder vận hành đắt đỏ và dịch vụ cho thuê lại khan hiếm đúng lúc cao điểm."
          },
          {
            "id": "t223-q28",
            "num": 28,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "India has banned the sale of new combine harvesters"
              },
              {
                "letter": "B",
                "text": "Straw can be used to produce packaging materials"
              },
              {
                "letter": "C",
                "text": "Fines are not always applied consistently to farmers"
              },
              {
                "letter": "D",
                "text": "Pollution episodes have led to school closures in Delhi"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t223-p3-p4s1",
            "location": "Đoạn 4",
            "explain": "Đáp án A đúng vì bài đọc nhắc đến máy gặt đập liên hợp để lại rạ cao (Đoạn 2) và lệnh phạt đốt rạ (Đoạn 5), nhưng hoàn toàn không đề cập việc Ấn Độ cấm bán máy gặt mới."
          },
          {
            "id": "t223-q29",
            "num": 29,
            "statement": "The word \"Uptake\" in paragraph 5 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "output"
              },
              {
                "letter": "B",
                "text": "adoption"
              },
              {
                "letter": "C",
                "text": "lifting"
              },
              {
                "letter": "D",
                "text": "popularity"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p3-p5s4",
            "location": "Đoạn 5",
            "explain": "Đáp án B đúng vì trong câu \"Uptake has grown...\" nói về việc nông dân sử dụng máy Happy Seeder ở Đoạn 5, \"Uptake\" mang nghĩa sự đón nhận áp dụng, đồng nghĩa với \"adoption\"."
          },
          {
            "id": "t223-q30",
            "num": 30,
            "statement": "What is the writer's overall attitude towards current efforts to end stubble burning?",
            "options": [
              {
                "letter": "A",
                "text": "Convinced that heavier fines are the only effective solution"
              },
              {
                "letter": "B",
                "text": "Critical of farmers for ignoring the harm their fires cause"
              },
              {
                "letter": "C",
                "text": "Cautiously hopeful, but aware deeper incentives must change"
              },
              {
                "letter": "D",
                "text": "Confident that recent satellite data prove the problem is solved"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t223-p3-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án C đúng vì ở Đoạn 7 và xuyên suốt bài, tác giả ghi nhận một số tiến triển (như số đám cháy giảm) nhưng vẫn dè dặt và nhấn mạnh cần thay đổi tận gốc chính sách giá bảo đảm cho lúa gạo."
          }
        ],
        "supportVocab": [
          {
            "word": "emissions",
            "meaning": "khí thải"
          },
          {
            "word": "yields",
            "meaning": "năng suất (cây trồng)"
          },
          {
            "word": "groundwater",
            "meaning": "nước ngầm"
          },
          {
            "word": "subsidised",
            "meaning": "được trợ giá"
          },
          {
            "word": "depletion",
            "meaning": "sự cạn kiệt"
          },
          {
            "word": "transition",
            "meaning": "quá trình chuyển đổi"
          }
        ],
        "keywordTable": [
          {
            "q": "smallholders",
            "p": "small-scale farmers",
            "vi": "hộ tiểu nông, nông dân quy mô nhỏ",
            "ipa": "/ˈsmɔːlˌhəʊl.dəz/"
          },
          {
            "q": "Uptake",
            "p": "adoption",
            "vi": "sự đón nhận, mức độ áp dụng",
            "ipa": "/ˈʌp.teɪk/"
          },
          {
            "q": "costs nothing and takes a matter of hours",
            "p": "quickest, cheapest way",
            "vi": "cách nhanh và rẻ nhất",
            "ipa": "/ˈmæt.ər/"
          },
          {
            "q": "expensive to operate and rental services are scarce",
            "p": "costly to run and hard to rent",
            "vi": "tốn kém vận hành và khó thuê",
            "ipa": "/skeəs/"
          },
          {
            "q": "addressing the incentives that make rice so dominant",
            "p": "deeper incentives must change",
            "vi": "thay đổi các động lực kinh tế sâu xa",
            "ipa": "/ɪnˈsen.tɪvz/"
          }
        ]
      },
      {
        "id": "t223-p4",
        "testId": "vstep-reading-08",
        "testNumber": "08",
        "part": 4,
        "level": "B2–C1",
        "badge": "Part 4 - Nâng cao (B2–C1)",
        "title": "The Naked Mole-Rat: Breaking the Rules of Mammalian Life",
        "titleVi": "Chuột chũi trụi lông: Phá vỡ quy luật sinh học động vật có vú",
        "scanTerms": [
          "East Africa"
        ],
        "paragraphs": [
          {
            "label": "Đoạn 1",
            "sentences": [
              {
                "id": "t223-p4-p1s1",
                "en": "With its wrinkled, almost hairless pink skin and protruding teeth, the naked mole-rat is rarely described as beautiful.",
                "vi": "Với làn da hồng nhăn nheo, gần như không lông và hàm răng chìa ra ngoài, chuột chũi trụi lông hiếm khi được mô tả là xinh đẹp."
              },
              {
                "id": "t223-p4-p1s2",
                "en": "Yet this small burrowing rodent from the dry grasslands of East Africa has become one of the most intensively studied animals in biology, not for its appearance but for a combination of traits so unusual that some researchers regard it as a natural experiment in defying the ordinary rules of mammalian life.",
                "vi": "Tuy vậy, loài gặm nhấm đào hang nhỏ bé từ vùng đồng cỏ khô hạn Đông Phi này đã trở thành một trong những động vật được nghiên cứu kỹ lưỡng nhất trong sinh học, không phải vì vẻ ngoài mà vì sự kết hợp của những đặc điểm kỳ lạ đến mức một số nhà nghiên cứu coi nó như một thí nghiệm tự nhiên thách thức những quy luật thông thường của đời sống động vật có vú."
              }
            ]
          },
          {
            "label": "Đoạn 2",
            "sentences": [
              {
                "id": "t223-p4-p2s1",
                "en": "The first of these concerns its social organisation.",
                "vi": "Đặc điểm đầu tiên trong số này liên quan đến tổ chức xã hội của chúng."
              },
              {
                "id": "t223-p4-p2s2",
                "en": "Naked mole-rats live in underground colonies that typically number several dozen individuals and occasionally exceed two hundred.",
                "vi": "Chuột chũi trụi lông sống trong các bầy đàn dưới lòng đất thường có vài chục cá thể và đôi khi vượt quá hai trăm con."
              },
              {
                "id": "t223-p4-p2s3",
                "en": "Within each colony, only a single female, known as the queen, breeds, mating with one to three males; the remaining members serve as workers or soldiers, digging tunnels, gathering roots and defending against snakes.",
                "vi": "Trong mỗi bầy đàn, chỉ có duy nhất một con cái, gọi là con chúa, thực hiện sinh sản bằng cách giao phối với từ một đến ba con đực; các thành viên còn lại đóng vai trò thợ hoặc lính, chuyên đào đường hầm, thu gom rễ cây và bảo vệ đàn khỏi rắn."
              },
              {
                "id": "t223-p4-p2s4",
                "en": "Such a system, called eusociality, is familiar among ants and bees but is exceedingly rare among mammals.",
                "vi": "Một hệ thống như vậy, gọi là tính xã hội bậc cao (eusociality), khá quen thuộc ở kiến và ong nhưng cực kỳ hiếm gặp ở động vật có vú."
              }
            ]
          },
          {
            "label": "Đoạn 3",
            "sentences": [
              {
                "id": "t223-p4-p3s1",
                "en": "Still more striking is the animal's longevity.",
                "vi": "Đáng kinh ngạc hơn nữa là tuổi thọ của loài vật này."
              },
              {
                "id": "t223-p4-p3s2",
                "en": "A rodent of its size would ordinarily be expected to live for perhaps four or five years, yet naked mole-rats in captivity have survived for more than thirty-five.",
                "vi": "Một loài gặm nhấm có kích thước như vậy thông thường chỉ được kỳ vọng sống khoảng bốn hoặc năm năm, thế nhưng chuột chũi trụi lông trong điều kiện nuôi nhốt đã sống sót hơn ba mươi lăm năm."
              },
              {
                "id": "t223-p4-p3s3",
                "en": "Not only do they live longer than predicted, but analyses of thousands of captive animals have suggested that their risk of dying does not rise appreciably with age, contradicting a pattern long regarded as almost universal among mammals.",
                "vi": "Không chỉ sống lâu hơn dự đoán, các phân tích trên hàng nghìn cá thể nuôi nhốt còn cho thấy nguy cơ tử vong của chúng không tăng lên đáng kể theo tuổi tác, đi ngược lại quy luật lâu nay vẫn được coi là gần như phổ quát ở động vật có vú."
              },
              {
                "id": "t223-p4-p3s4",
                "en": "Some scientists have cautioned, however, that such conclusions rely heavily on captive populations and may not fully reflect conditions in the wild.",
                "vi": "Tuy nhiên, một số nhà khoa học thận trọng lưu ý rằng những kết luận như vậy dựa nhiều vào quần thể nuôi nhốt và có thể không phản ánh đầy đủ điều kiện ngoài tự nhiên."
              }
            ]
          },
          {
            "label": "Đoạn 4",
            "sentences": [
              {
                "id": "t223-p4-p4s1",
                "en": "Cancer, too, appears to be remarkably rare in the species.",
                "vi": "Bệnh ung thư dường như cũng cực kỳ hiếm gặp ở loài này."
              },
              {
                "id": "t223-p4-p4s2",
                "en": "For years, no cases were recorded at all, and although a handful of tumours have since been documented, the incidence remains extraordinarily low.",
                "vi": "Trong nhiều năm, không có ca nào được ghi nhận, và mặc dù về sau một số ít khối u đã được phát hiện, tỷ lệ mắc bệnh vẫn ở mức thấp phi thường."
              },
              {
                "id": "t223-p4-p4s3",
                "en": "One proposed explanation focuses on an unusually large form of hyaluronan, a substance found between cells, which may help prevent cells from multiplying uncontrollably.",
                "vi": "Một lời giải thích được đề xuất tập trung vào dạng chất hyaluronan lớn bất thường, một chất nằm giữa các tế bào, có thể giúp ngăn tế bào nhân lên mất kiểm soát."
              },
              {
                "id": "t223-p4-p4s4",
                "en": "Researchers stress, however, that cancer resistance is probably the product of several overlapping mechanisms rather than any single molecular trick.",
                "vi": "Tuy vậy, các nhà nghiên cứu nhấn mạnh rằng khả năng kháng ung thư có lẽ là sản phẩm của nhiều cơ chế chồng lấn nhau chứ không phải bất kỳ thủ thuật phân tử đơn lẻ nào."
              }
            ]
          },
          {
            "label": "Đoạn 5",
            "sentences": [
              {
                "id": "t223-p4-p5s1",
                "en": "The animal's tolerance of harsh conditions is equally unusual.",
                "vi": "Khả năng chịu đựng các điều kiện khắc nghiệt của loài vật này cũng lạ thường không kém."
              },
              {
                "id": "t223-p4-p5s2",
                "en": "Crowded together in poorly ventilated burrows, naked mole-rats routinely experience oxygen levels that would harm most mammals.",
                "vi": "Chen chúc nhau trong các hang ổ kém thông thoáng, chuột chũi trụi lông thường xuyên trải qua mức oxy thấp đến mức gây hại cho hầu hết các loài thú khác."
              },
              {
                "id": "t223-p4-p5s3",
                "en": "In laboratory experiments, they survived for around eighteen minutes in an atmosphere containing no oxygen whatsoever, apparently by switching their metabolism to rely on fructose, a sugar more commonly associated with plants.",
                "vi": "Trong các thí nghiệm phòng lab, chúng sống sót khoảng mười tám phút trong môi trường hoàn toàn không có oxy, dường như bằng cách chuyển đổi quá trình trao đổi chất sang sử dụng fructose, một loại đường thường gắn liền với thực vật hơn."
              },
              {
                "id": "t223-p4-p5s4",
                "en": "They are also largely insensitive to certain kinds of pain, including the burning sensation caused by acid, an adaptation possibly linked to the build-up of carbon dioxide in their tunnels.",
                "vi": "Chúng cũng gần như vô cảm trước một số loại đau nhất định, bao gồm cảm giác bỏng rát do axit gây ra, một sự thích nghi có thể liên quan đến việc tích tụ khí carbon dioxide trong các đường hầm của chúng."
              }
            ]
          },
          {
            "label": "Đoạn 6",
            "sentences": [
              {
                "id": "t223-p4-p6s1",
                "en": "It would be tempting to conclude that the naked mole-rat holds a secret that could simply be transferred to humans.",
                "vi": "Người ta dễ nảy sinh suy nghĩ rằng chuột chũi trụi lông nắm giữ một bí quyết có thể đơn giản chuyển giao sang cho con người."
              },
              {
                "id": "t223-p4-p6s2",
                "en": "Such optimism should be tempered.",
                "vi": "Sự lạc quan như vậy cần được tiết chế lại."
              },
              {
                "id": "t223-p4-p6s3",
                "en": "Many of its traits appear to be interconnected adaptations to a specific underground lifestyle: a low metabolic rate, for example, may reduce cellular damage but is accompanied by a limited ability to regulate body temperature, which would be a serious disadvantage for most mammals.",
                "vi": "Nhiều đặc điểm của chúng dường như là những thích nghi liên kết chặt chẽ với lối sống đặc thù dưới lòng đất: chẳng hạn tốc độ trao đổi chất thấp có thể giảm tổn thương tế bào nhưng đi kèm khả năng điều hòa thân nhiệt hạn chế, vốn sẽ là bất lợi nghiêm trọng đối với hầu hết động vật có vú."
              },
              {
                "id": "t223-p4-p6s4",
                "en": "Features that serve a burrowing rodent well may carry costs that would be unacceptable in other contexts.",
                "vi": "Những đặc tính phục vụ tốt cho một loài gặm nhấm đào hang có thể đi kèm những cái giá không thể chấp nhận được trong các bối cảnh khác."
              }
            ]
          },
          {
            "label": "Đoạn 7",
            "sentences": [
              {
                "id": "t223-p4-p7s1",
                "en": "Nonetheless, the species offers researchers something valuable: evidence that the biological processes associated with ageing and disease are not fixed.",
                "vi": "Dẫu vậy, loài vật này mang lại cho các nhà nghiên cứu một điều quý giá: bằng chứng rằng các quá trình sinh học gắn với lão hóa và bệnh tật không phải là bất biến."
              },
              {
                "id": "t223-p4-p7s2",
                "en": "By identifying which mechanisms protect naked mole-rats, scientists hope to uncover pathways that might one day inform treatments for human conditions.",
                "vi": "Bằng cách xác định những cơ chế nào bảo vệ chuột chũi trụi lông, các nhà khoa học hy vọng tìm ra những con đường sinh học có thể một ngày nào đó gợi mở phương pháp điều trị cho bệnh lý ở người."
              },
              {
                "id": "t223-p4-p7s3",
                "en": "Whether they will translate into practical therapies remains uncertain, but few animals have done more to challenge assumptions about the limits of mammalian biology.",
                "vi": "Liệu chúng có thể chuyển hóa thành các liệu pháp thực tiễn hay không vẫn còn bỏ ngỏ, nhưng hiếm có loài vật nào thách thức mạnh mẽ hơn thế những giả định về giới hạn của sinh học động vật có vú."
              }
            ]
          }
        ],
        "questions": [
          {
            "id": "t223-q31",
            "num": 31,
            "statement": "According to the passage, how is reproduction organised within a colony?",
            "options": [
              {
                "letter": "A",
                "text": "Soldiers breed while workers dig tunnels and gather roots"
              },
              {
                "letter": "B",
                "text": "Every adult female breeds with several males each season"
              },
              {
                "letter": "C",
                "text": "Breeding is limited to one female and a few males"
              },
              {
                "letter": "D",
                "text": "The queen mates with every male in the colony"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p4-p2s3",
            "location": "Đoạn 2",
            "explain": "Đáp án C đúng vì Đoạn 2 nêu rõ trong mỗi đàn chỉ có duy nhất một con cái (con chúa) sinh sản cùng từ một đến ba con đực, còn các cá thể khác làm thợ hoặc lính."
          },
          {
            "id": "t223-q32",
            "num": 32,
            "statement": "The word \"appreciably\" in paragraph 3 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "dramatically"
              },
              {
                "letter": "B",
                "text": "noticeably"
              },
              {
                "letter": "C",
                "text": "gradually"
              },
              {
                "letter": "D",
                "text": "gratefully"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p4-p3s3",
            "location": "Đoạn 3",
            "explain": "Đáp án B đúng vì trong cụm \"risk of dying does not rise appreciably with age\" ở Đoạn 3, \"appreciably\" có nghĩa tăng lên đáng kể hay rõ rệt, đồng nghĩa với \"noticeably\"."
          },
          {
            "id": "t223-q33",
            "num": 33,
            "statement": "What can be inferred from paragraph 3 about naked mole-rats' ageing?",
            "options": [
              {
                "letter": "A",
                "text": "They are certainly immune to ageing in both captivity and wild"
              },
              {
                "letter": "B",
                "text": "Living longer causes their risk of dying to remain constant"
              },
              {
                "letter": "C",
                "text": "Similar rodents normally live for about four or five years"
              },
              {
                "letter": "D",
                "text": "Their apparent resistance to ageing may partly reflect captive conditions"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "inference",
            "qTypeLabel": "Suy luận (Inference)",
            "evidenceSentenceId": "t223-p4-p3s2",
            "location": "Đoạn 3",
            "explain": "Đáp án D đúng vì ở cuối Đoạn 3 các nhà khoa học lưu ý rằng kết luận về tuổi thọ và nguy cơ tử vong dựa nhiều vào cá thể nuôi nhốt nên có thể chưa phản ánh trọn vẹn điều kiện ngoài tự nhiên."
          },
          {
            "id": "t223-q34",
            "num": 34,
            "statement": "Which of the following best summarises the central argument of the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Naked mole-rats survive without oxygen because they never feel pain"
              },
              {
                "letter": "B",
                "text": "Eusociality makes naked mole-rats the most successful mammals in Africa"
              },
              {
                "letter": "C",
                "text": "The naked mole-rat's unusual traits challenge assumptions but resist simple transfer"
              },
              {
                "letter": "D",
                "text": "Naked mole-rats hold a secret that could easily extend human life"
              }
            ],
            "accepted": [
              "C"
            ],
            "displayAnswer": "C",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p4-p1s1",
            "location": "Đoạn 1",
            "explain": "Đáp án C đúng vì toàn bài (Đoạn 1–5) giới thiệu các đặc tính phi thường của chuột chũi trụi lông nhưng đến Đoạn 6–7 lại cảnh báo không thể dễ dàng chuyển giao các cơ chế đó sang con người."
          },
          {
            "id": "t223-q35",
            "num": 35,
            "statement": "The word \"they\" in paragraph 7 refers to _______.",
            "options": [
              {
                "letter": "A",
                "text": "human conditions"
              },
              {
                "letter": "B",
                "text": "the pathways"
              },
              {
                "letter": "C",
                "text": "scientists"
              },
              {
                "letter": "D",
                "text": "naked mole-rats"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "reference",
            "qTypeLabel": "Từ quy chiếu (Reference)",
            "evidenceSentenceId": "t223-p4-p7s3",
            "location": "Đoạn 7",
            "explain": "Đáp án B đúng vì đại từ \"they\" ở câu cuối Đoạn 7 (\"Whether they will translate into practical therapies...\") thay thế cho \"pathways\" (những con đường sinh học) ở câu ngay trước đó."
          },
          {
            "id": "t223-q36",
            "num": 36,
            "statement": "According to the passage, what do researchers think explains the species' cancer resistance?",
            "options": [
              {
                "letter": "A",
                "text": "A single large molecule fully prevents cells from dividing"
              },
              {
                "letter": "B",
                "text": "The total absence of tumours ever recorded in the species"
              },
              {
                "letter": "C",
                "text": "Low oxygen levels in burrows that kill cancerous cells"
              },
              {
                "letter": "D",
                "text": "Probably several mechanisms, possibly including unusual hyaluronan"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "attitude",
            "qTypeLabel": "Thái độ / Quan điểm (Attitude)",
            "evidenceSentenceId": "t223-p4-p7s1",
            "location": "Đoạn 7 (Toàn bài)",
            "explain": "Đáp án D đúng vì Đoạn 4 nhắc tới giả thuyết về chất hyaluronan lớn bất thường nhưng nhấn mạnh khả năng kháng ung thư có lẽ là kết quả của nhiều cơ chế phối hợp chứ không chỉ một yếu tố."
          },
          {
            "id": "t223-q37",
            "num": 37,
            "statement": "Which of the following is NOT mentioned in the passage?",
            "options": [
              {
                "letter": "A",
                "text": "Their body temperature control is relatively limited"
              },
              {
                "letter": "B",
                "text": "Naked mole-rats can see clearly in near-total darkness"
              },
              {
                "letter": "C",
                "text": "Their reaction to acid differs from that of most mammals"
              },
              {
                "letter": "D",
                "text": "Colonies occasionally contain more than two hundred animals"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "not_mentioned",
            "qTypeLabel": "Thông tin ngoại lệ (NOT / EXCEPT)",
            "evidenceSentenceId": "t223-p4-p2s2",
            "location": "Đoạn 2",
            "explain": "Đáp án B đúng vì bài đọc mô tả đời sống dưới lòng đất, cấu trúc bầy đàn, tuổi thọ, khả năng kháng ung thư và chịu thiếu oxy (Đoạn 2–5), hoàn toàn không nói chúng nhìn rõ trong bóng tối."
          },
          {
            "id": "t223-q38",
            "num": 38,
            "statement": "The word \"tempered\" in paragraph 6 is closest in meaning to _______.",
            "options": [
              {
                "letter": "A",
                "text": "heated"
              },
              {
                "letter": "B",
                "text": "abandoned"
              },
              {
                "letter": "C",
                "text": "angered"
              },
              {
                "letter": "D",
                "text": "moderated"
              }
            ],
            "accepted": [
              "D"
            ],
            "displayAnswer": "D",
            "qType": "vocab",
            "qTypeLabel": "Từ vựng theo ngữ cảnh (Vocabulary)",
            "evidenceSentenceId": "t223-p4-p6s2",
            "location": "Đoạn 6",
            "explain": "Đáp án D đúng vì trong câu \"Such optimism should be tempered\" ở Đoạn 6, \"tempered\" mang nghĩa sự lạc quan cần được tiết chế lại, đồng nghĩa với \"moderated\"."
          },
          {
            "id": "t223-q39",
            "num": 39,
            "statement": "According to the passage, how did naked mole-rats survive without oxygen?",
            "options": [
              {
                "letter": "A",
                "text": "Apparently by shifting to a fuel more typical of plants"
              },
              {
                "letter": "B",
                "text": "By breathing more slowly and storing extra oxygen in their blood"
              },
              {
                "letter": "C",
                "text": "By becoming insensitive to the pain caused by acid"
              },
              {
                "letter": "D",
                "text": "By leaving their burrows to find better-ventilated areas"
              }
            ],
            "accepted": [
              "A"
            ],
            "displayAnswer": "A",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p4-p5s2",
            "location": "Đoạn 5",
            "explain": "Đáp án A đúng vì Đoạn 5 giải thích chuột chũi trụi lông sống sót khoảng 18 phút không có oxy dường như bằng cách chuyển trao đổi chất sang dùng fructose — loại đường thường gắn với thực vật."
          },
          {
            "id": "t223-q40",
            "num": 40,
            "statement": "Which of the following best describes how the writer develops the argument?",
            "options": [
              {
                "letter": "A",
                "text": "By comparing mole-rats with ants and bees throughout the passage"
              },
              {
                "letter": "B",
                "text": "By outlining remarkable traits, then cautioning against easy human applications"
              },
              {
                "letter": "C",
                "text": "By arguing that mole-rat research has already produced human therapies"
              },
              {
                "letter": "D",
                "text": "By criticising scientists for studying such an unattractive animal"
              }
            ],
            "accepted": [
              "B"
            ],
            "displayAnswer": "B",
            "qType": "detail",
            "qTypeLabel": "Thông tin chi tiết (Detail)",
            "evidenceSentenceId": "t223-p4-p1s2",
            "location": "Đoạn 1",
            "explain": "Đáp án B đúng vì tác giả phát triển lập luận bằng cách lần lượt nêu các đặc điểm phi thường về xã hội, tuổi thọ, kháng ung thư, chịu khắc nghiệt (Đoạn 2–5) rồi thận trọng cảnh báo rào cản khi ứng dụng cho con người (Đoạn 6–7)."
          }
        ],
        "supportVocab": [
          {
            "word": "longevity",
            "meaning": "tuổi thọ cao, sự trường thọ"
          },
          {
            "word": "captivity",
            "meaning": "tình trạng bị nuôi nhốt"
          },
          {
            "word": "incidence",
            "meaning": "tỷ lệ mắc (bệnh)"
          },
          {
            "word": "metabolism",
            "meaning": "quá trình trao đổi chất"
          },
          {
            "word": "interconnected",
            "meaning": "liên kết chặt chẽ với nhau"
          },
          {
            "word": "regulate",
            "meaning": "điều hòa, điều chỉnh"
          }
        ],
        "keywordTable": [
          {
            "q": "appreciably",
            "p": "noticeably",
            "vi": "đáng kể, rõ rệt",
            "ipa": "/əˈpriː.ʃə.bli/"
          },
          {
            "q": "tempered",
            "p": "moderated",
            "vi": "được tiết chế, giảm nhẹ bớt",
            "ipa": "/ˈtem.pəd/"
          },
          {
            "q": "a single female breeds, mating with one to three males",
            "p": "breeding is limited to one female and a few males",
            "vi": "sinh sản chỉ giới hạn ở một con cái và vài con đực",
            "ipa": "/ˈbriː.dɪŋ/"
          },
          {
            "q": "rely on fructose, a sugar more commonly associated with plants",
            "p": "shifting to a fuel more typical of plants",
            "vi": "chuyển sang dùng nguồn năng lượng đặc trưng ở thực vật",
            "ipa": "/ˈfrʌk.təʊs/"
          }
        ]
      }
    ]
  }
];
