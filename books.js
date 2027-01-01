/* ============================================================
   Automation Playbooks — BOOK CATALOGUE (edit ONLY this file)
   ============================================================

   HOW TO ADD A NEW BOOK (3 steps):
   1. Copy one whole { ... } book block below and paste it
      inside the BOOKS list. Change title, author, language,
      price, description and contents.
   2. Put the book's cover image inside the assets/ folder and
      write its path in "cover" (example: "assets/cover-en.jpg").
   3. Paste the book's Gumroad payment link in "paymentLink"
      (example: "https://gumroad.com/l/my-book").
      -> The Buy button appears by itself.
      -> If paymentLink is empty "" or still contains
         "REPLACE-ME", the card shows a "Buy direct"
         button to the Payment Options section instead.
         That is automatic.

   HOW TO ADD A NEW CATEGORY (shelf):
   Copy one { ... } block in CATEGORIES, give it a short "id"
   and a "name". Then use that id in a book's "category".
   A category with no books shows as "In preparation".

   Do not remove commas between blocks. Keep quotes " " around
   every text value.
   ============================================================ */

const STORE = {
  name: "Automation Playbooks",
  tagline: "Step-by-step playbooks · multiple languages",
  checkoutNote: "Instant PDF download after payment"
};

/* Shelves, in the order they appear on the page. */
const CATEGORIES = [
  { id: "youtube-automation",  name: "YouTube Automation",
    blurb: "Step-by-step playbooks for building and running automated YouTube channels." },
  { id: "ai-tools",            name: "AI Tools & Prompt Engineering",
    blurb: "Step-by-step playbooks for ChatGPT prompts, AI tools and building projects with AI." },
  { id: "facebook-automation", name: "Facebook Automation",
    blurb: "Step-by-step playbooks for Facebook pages, reels and automated posting workflows." },
  { id: "tiktok-automation",   name: "TikTok Automation",
    blurb: "Step-by-step playbooks for automated TikTok content workflows." },
  { id: "trading",             name: "Trading",
    blurb: "Step-by-step playbooks on trading tools, setups and workflows." }
];

/* One block per book. Copy a block to add a book. */
const BOOKS = [

  /* ---------- First series: Chinese Clips (YouTube Automation) ---------- */
  {
    title: "Chinese Clips, English Commentary",
    author: "Victor Hale",
    language: "English",
    category: "youtube-automation",
    cover: "assets/cover-en.jpg",
    pages: 87,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "Buy the English edition",
    description: [
      "All 16 parts in one PDF",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send",
      "Sample: Part 6 shows the full Arabic-voiceover workflow, step by step"
    ],
    contents: [
      "Viral Commentary Shorts — Find the Clip, Rewrite the Script, Make the Voice",
      "Pure Chinese Commentary Shorts — Course Roadmap, Channel Proof, Monetization Route and Niche Selection",
      "Movie Recap Shorts — Find, Rewrite, Voice and Edit on Mobile",
      "YouTube Chinese Commentary Shorts Automation — Channel Setup and Content Research",
      "Thumbnail Master Prompt — Copy a Working Thumbnail Style with Gemini",
      "Turn an English Script into an Arabic Voiceover Video",
      "Competitor Data to Viral Idea, Script, SEO and Visual Keywords",
      "Edit a Vertical Commentary Short in CapCut on Mobile",
      "Judge the Movie Explanation Niche Before Entering It",
      "From Finished Script to Production: Visuals, Voiceover and Assembly",
      "British Nostalgia / Old Cars Channel: Four-Tool Workflow and 10 Viral Ideas",
      "Convert Your YouTube Channel to a Brand Account",
      "The 0 Views Problem: How to Fix a Channel That Gets No Views",
      "Manage Channels in Bulk With Editor Access",
      "SEO & Descriptions: Generate Your Video Description With ChatGPT",
      "Old Car Historic Niche: Channel Creation + Settings"
    ],
    /* PAYMENT LINK: replace with the real Gumroad link to switch the Buy button on */
    paymentLink: "https://automationplaybook.gumroad.com/l/xyqkxe"
  },

  {
    title: "Chinese Clips par English Commentary",
    author: "Aijaz Ahmed",
    language: "Roman Urdu",
    category: "youtube-automation",
    cover: "assets/cover-roman-urdu.jpg",
    pages: 91,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "Roman Urdu edition khareeden",
    description: [
      "Saaray 16 parts ek hi PDF mein",
      "Har chapter ki shuruaat mein short summary: is chapter mein kya hoga, kya kar sakenge, kis kaam aayega",
      "Arrow step flows, phir numbered steps",
      "Poora ready-to-paste prompt har jagah — sirf nishan wali cheez badlen aur bhej den",
      "Sample: Part 6 mein Arabic voiceover ka poora tareeqa step by step"
    ],
    contents: [],               /* same 16 parts as the English edition */
    /* PAYMENT LINK: replace with the real Gumroad link to switch the Buy button on */
    paymentLink: "https://automationplaybook.gumroad.com/l/mwahws"
  },

  {
    title: "चीनी क्लिप्स पर हिंदी कमेंट्री",
    author: "Aijaz Ahmed",
    language: "Hindi",
    category: "youtube-automation",
    cover: "assets/cover-hi.jpg",
    pages: 82,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "हिंदी संस्करण खरीदें",
    description: [
      "सभी 16 पार्ट एक ही PDF में",
      "हर अध्याय की शुरुआत में छोटा सारांश: इसमें क्या होगा, क्या कर सकेंगे, किस काम आएगा",
      "तीर (→) स्टेप फ़्लो, फिर क्रमांकित स्टेप्स",
      "पूरे तैयार-टू-पेस्ट प्रॉम्प्ट — निशान वाली चीज़ बदलें और भेज दें"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/eurpr"
  },

  {
    title: "Chinesische Clips, deutscher Kommentar",
    author: "Victor Hale",
    language: "German",
    category: "youtube-automation",
    cover: "assets/cover-de.jpg",
    pages: 82,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "Deutsche Ausgabe kaufen",
    description: [
      "Alle 16 Teile in einem PDF",
      "Jedes Kapitel beginnt mit einer kurzen Zusammenfassung: Inhalt, Lernziel, Nutzen",
      "Pfeil-Schrittfolgen, dann nummerierte Schritte",
      "Komplette Prompts zum Kopieren und Einfügen — markierte Stellen ersetzen und senden"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/kalzmv"
  },

  {
    title: "Clips chinos, comentario en español",
    author: "Victor Hale",
    language: "Spanish",
    category: "youtube-automation",
    cover: "assets/cover-es.jpg",
    pages: 74,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "Comprar la edición en español",
    description: [
      "Las 16 partes en un solo PDF",
      "Cada capítulo abre con un resumen corto: qué cubre, qué podrás hacer, para qué sirve",
      "Flujos de pasos con flechas, luego pasos numerados",
      "Prompts completos listos para pegar — reemplaza lo marcado y envía"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/abbxt"
  },

  {
    title: "中国クリップに日本語解説",
    author: "Victor Hale",
    language: "Japanese",
    category: "youtube-automation",
    cover: "assets/cover-ja.jpg",
    pages: 97,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "日本語版を購入",
    description: [
      "全16パートを1つのPDFに収録",
      "各章の冒頭に短い概要:内容、できるようになること、使いどころ",
      "矢印ステップフローと番号付き手順",
      "そのまま貼れる完全なプロンプト — 印の部分を置き換えて送信するだけ"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/oepcks"
  },

  {
    title: "Clipes chineses, comentários em português",
    author: "Victor Hale",
    language: "Brazilian Portuguese",
    category: "youtube-automation",
    cover: "assets/cover-pt-br.jpg",
    pages: 78,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "Comprar a edição em português",
    description: [
      "Todas as 16 partes em um único PDF",
      "Cada capítulo abre com um resumo curto: o que cobre, o que você vai conseguir fazer, para que serve",
      "Fluxos de passos com setas, depois passos numerados",
      "Prompts completos prontos para colar — troque as partes marcadas e envie"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/hxahvx"
  },

  {
    title: "중국 클립에 한국어 해설",
    author: "Victor Hale",
    language: "Korean",
    category: "youtube-automation",
    cover: "assets/cover-ko.jpg",
    pages: 81,
    price: "$14.99",            /* price confirmed Dec 30, 2026 */
    buyLabel: "한국어판 구매하기",
    description: [
      "전체 16파트를 하나의 PDF에 수록",
      "각 장은 짧은 요약으로 시작합니다: 무엇을 다루는지, 무엇을 할 수 있게 되는지, 어디에 쓰이는지",
      "화살표 단계 흐름과 번호가 매겨진 절차",
      "그대로 붙여넣는 완성형 프롬프트 — 표시된 부분만 바꾸어 보내세요"
    ],
    contents: [],               /* same 16 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/giqeh"
  },

  /* ---------- Second series: AI Prompt Engineering ---------- */
  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "English",
    category: "ai-tools",
    cover: "assets/cover-prompt-en.jpg",
    pages: 85,
    price: "$14.99",
    buyLabel: "Buy the English edition",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [
      "Intro to ChatGPT and Tools",
      "Writing Good Prompts and Search",
      "Image Generation",
      "The o1 Model and Data Analysis",
      "Summary and Perplexity",
      "Build Full-Stack Projects with ChatGPT — Five Small Apps, Step by Step",
      "Build Full-Stack Projects with ChatGPT — Part 7",
      "A Firebase Book Store, Step by Step",
      "Build Full-Stack Projects with ChatGPT — Part 9",
      "Build Creative Projects with ChatGPT",
      "Build a Full-Stack App with ChatGPT"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/ai-prompt-engineering-english"
  },

  {
    title: "AI Prompt Engineering",
    author: "Aijaz Ahmed",
    language: "Roman Urdu",
    category: "ai-tools",
    cover: "assets/cover-prompt-roman-urdu.jpg",
    pages: 89,
    price: "$14.99",
    buyLabel: "Roman Urdu edition khareeden",
    description: [
      "Saaray 11 parts ek hi PDF mein — ChatGPT prompts, image generation, data analysis aur full-stack projects",
      "Har chapter ki shuruaat mein short summary: is chapter mein kya hoga, kya kar sakenge, kis kaam aayega",
      "Arrow step flows, phir numbered steps",
      "Poora ready-to-paste prompt har jagah — sirf nishan wali cheez badlen aur bhej den"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: "https://automationplaybook.gumroad.com/l/ai-prompt-engineering-roman-urdu"
  },

  {
    title: "AI Prompt Engineering",
    author: "Aijaz Ahmed",
    language: "Hindi",
    category: "ai-tools",
    cover: "assets/cover-prompt-hi.jpg",
    pages: 103,
    price: "$14.99",
    buyLabel: "हिंदी संस्करण खरीदें",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "German",
    category: "ai-tools",
    cover: "assets/cover-prompt-de.jpg",
    pages: 90,
    price: "$14.99",
    buyLabel: "Deutsche Ausgabe kaufen",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Spanish",
    category: "ai-tools",
    cover: "assets/cover-prompt-es.jpg",
    pages: 89,
    price: "$14.99",
    buyLabel: "Comprar la edición en español",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Japanese",
    category: "ai-tools",
    cover: "assets/cover-prompt-ja.jpg",
    pages: 84,
    price: "$14.99",
    buyLabel: "日本語版を購入",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Portuguese (Brazil)",
    category: "ai-tools",
    cover: "assets/cover-prompt-pt-br.jpg",
    pages: 88,
    price: "$14.99",
    buyLabel: "Comprar a edição em português",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Korean",
    category: "ai-tools",
    cover: "assets/cover-prompt-ko.jpg",
    pages: 78,
    price: "$14.99",
    buyLabel: "한국어판 구매하기",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Indonesian",
    category: "ai-tools",
    cover: "assets/cover-prompt-id.jpg",
    pages: 89,
    price: "$14.99",
    buyLabel: "Beli edisi Bahasa Indonesia",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  {
    title: "AI Prompt Engineering",
    author: "Victor Hale",
    language: "Malay",
    category: "ai-tools",
    cover: "assets/cover-prompt-ms.jpg",
    pages: 89,
    price: "$14.99",
    buyLabel: "Beli edisi Bahasa Melayu",
    description: [
      "All 11 parts in one PDF — ChatGPT prompts, image generation, data analysis and full-stack projects",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, what it is for",
      "Arrow step flows, then numbered steps",
      "Complete ready-to-paste prompts — replace the marked parts and send"
    ],
    contents: [],               /* same 11 parts as the English edition */
    paymentLink: ""
  },

  /* ---------- Third series: YouTube Automation with AI (golden, $24.99) ---------- */
  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "English",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-en.jpg",
    "pages": 177,
    "price": "$24.99",
    "buyLabel": "Buy the English edition",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [
      "Intro",
      "Get Docs/Sheets",
      "Overview of This Course",
      "Introduction to YouTube",
      "7 YouTube Earning Methods",
      "Why Should You Choose YouTube?",
      "Running Multiple Channels",
      "Can You Start With $0?",
      "Science of Success",
      "AI in Action: How It Works",
      "AI in Content Creation",
      "Can AI Content Really Go Viral?",
      "YouTube Before & After AI",
      "AI's Dark Side",
      "9 AI Script Writing Tools",
      "9 Voice Over Tools",
      "5 AI Video Generators",
      "8 AI Image Generators",
      "5 AI Animation Tools / Extra Tools",
      "Never Lose Your Data Again",
      "Templates Save Your Life",
      "Extensions Make Your Work Easy",
      "Dark Tools & Hidden Sites",
      "Build & Manage a Winning Team",
      "BONUS Chapter 25 — Templates, Hiring Agreements, Checklists & Fast Monetization Plan"
    ],
    "paymentLink": "https://automationplaybook.gumroad.com/l/zrswur"
  },

  {
    "title": "YouTube Automation AI ke Saath",
    "author": "Aijaz Ahmed",
    "language": "Roman Urdu",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-roman-urdu.jpg",
    "pages": 185,
    "price": "$24.99",
    "buyLabel": "Roman Urdu edition khareeden",
    "description": [
      "Saaray 25 chapters ek hi PDF mein (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates aur mukammal channel growth system",
      "7 earning methods, multiple channels chalana, $0 se shuruaat, aur kamyabi ki science",
      "36 AI tools: script writing, voice over, video, image aur animation",
      "Templates, extensions, data system aur winning team banana",
      "BONUS PACK shamil: templates workbook (12 sheets, Fast Monetization Tracker samait), hiring agreements, checklists aur Fast Monetization Plan",
      "Har chapter ki shuruaat mein short summary, arrow step flows, numbered steps aur poora ready-to-paste prompt"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/joioqpa"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Aijaz Ahmed",
    "language": "Hindi",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-hi.jpg",
    "pages": 163,
    "price": "$24.99",
    "buyLabel": "हिंदी संस्करण खरीदें",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/jnklmd"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "German",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-de.jpg",
    "pages": 195,
    "price": "$24.99",
    "buyLabel": "Deutsche Ausgabe kaufen",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/yjxfvb"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Spanish",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-es.jpg",
    "pages": 192,
    "price": "$24.99",
    "buyLabel": "Comprar la edición en español",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/stndn"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Japanese",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-ja.jpg",
    "pages": 193,
    "price": "$24.99",
    "buyLabel": "日本語版を購入",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/sismay"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Portuguese (Brazil)",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-pt-br.jpg",
    "pages": 193,
    "price": "$24.99",
    "buyLabel": "Comprar a edição em português",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/lmsitj"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Korean",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-ko.jpg",
    "pages": 167,
    "price": "$24.99",
    "buyLabel": "한국어판 구매",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/odpka"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Indonesian",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-id.jpg",
    "pages": 192,
    "price": "$24.99",
    "buyLabel": "Beli edisi Bahasa Indonesia",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/fnrbps"
  },

  {
    "title": "YouTube Automation with AI",
    "author": "Victor Hale",
    "language": "Malay",
    "category": "youtube-automation",
    "cover": "assets/cover-yt-ms.jpg",
    "pages": 191,
    "price": "$24.99",
    "buyLabel": "Beli edisi Bahasa Melayu",
    "description": [
      "All 25 chapters in one PDF (24 chapters + Bonus Chapter 25) — strategies, AI tools, templates and the complete channel growth system",
      "7 earning methods, running multiple channels, starting with $0, and the science of success",
      "36 AI tools exposed: script writing, voice over, video, image and animation",
      "Templates, extensions, data systems and building a winning team",
      "BONUS PACK included: templates workbook (12 sheets incl. Fast Monetization Tracker), hiring agreements, checklists and the Fast Monetization Plan",
      "Every chapter opens with a short summary, arrow step flows, numbered steps and complete ready-to-paste prompts"
    ],
    "contents": [],
    "paymentLink": "https://automationplaybook.gumroad.com/l/yesxkn"
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "English",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-en.jpg",
      "pages": 367,
      "price": "$19.99",
      "buyLabel": "Buy the English edition",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Aijaz Ahmed",
      "language": "Roman Urdu",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-roman-urdu.jpg",
      "pages": 385,
      "price": "$19.99",
      "buyLabel": "Roman Urdu edition khareeden",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Aijaz Ahmed",
      "language": "Hindi",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-hi.jpg",
      "pages": 346,
      "price": "$19.99",
      "buyLabel": "हिंदी संस्करण खरीदें",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "German",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-de.jpg",
      "pages": 405,
      "price": "$19.99",
      "buyLabel": "Deutsche Ausgabe kaufen",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Spanish",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-es.jpg",
      "pages": 385,
      "price": "$19.99",
      "buyLabel": "Comprar la edición en español",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Japanese",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-ja.jpg",
      "pages": 368,
      "price": "$19.99",
      "buyLabel": "日本語版を購入",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Portuguese (Brazil)",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-pt-br.jpg",
      "pages": 386,
      "price": "$19.99",
      "buyLabel": "Comprar a edição em português",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Korean",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-ko.jpg",
      "pages": 345,
      "price": "$19.99",
      "buyLabel": "한국어판 구매",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Indonesian",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-id.jpg",
      "pages": 391,
      "price": "$19.99",
      "buyLabel": "Beli edisi Bahasa Indonesia",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  },

  {
      "title": "TikTok Monetization Playbook",
      "author": "Victor Hale",
      "language": "Malay",
      "category": "tiktok-automation",
      "cover": "assets/cover-tiktok-ms.jpg",
      "pages": 386,
      "price": "$19.99",
      "buyLabel": "Beli edisi Bahasa Melayu",
      "description": [
          "All 31 parts in one PDF — foundations, content skills and every AI niche playbook",
          "Account setup, upload, warmup, tags, policy and copyright guidelines step by step",
          "AI niches: influencer, fruit story, construction timelapse, talking object, baby podcast, AI vlog, horror, riddles and sports editing",
          "Original prompt documents included in matching chapters, plus complete ready-to-paste prompts",
          "Every chapter opens with a short summary, arrow step flows and numbered steps"
      ],
      "contents": [],
      "paymentLink": ""
  }
];
