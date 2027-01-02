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
    pages: 116,
    price: "$14.99",
    buyLabel: "Buy the English edition",
    description: [
      "All 16 parts in one PDF — from finding a proven clip to publishing the Short",
      "Every chapter opens with a short summary: what it covers, what you will be able to do, and what it is for",
      "Arrow (→) step flows first, then numbered steps — you always know the next button",
      "12 complete ready-to-paste prompts inside the chapters, collected again in the Bonus chapter",
      "Channel setup, thumbnails, CapCut editing, SEO, Brand Account and the 0-views fix",
      "Bonus chapter: all prompts in one place + upload checklist + channel setup checklist + 30-day action plan"
    ],
    contents: [
      "Part 1 — Viral Commentary Shorts — Find the Clip, Rewrite the Script, Make the Voice — the full starting workflow: proven clip → rewritten script → AI voice",
      "Part 2 — Pure Chinese Commentary Shorts — Course Roadmap, Channel Proof, Monetization Route and Niche Selection — the roadmap, channel proof, monetization route and how to pick your niche",
      "Part 3 — Movie Recap Shorts — Find, Rewrite, Voice and Edit on Mobile — movie-recap Shorts end to end on your phone",
      "Part 4 — YouTube Chinese Commentary Shorts Automation — Channel Setup and Content Research — channel setup plus a repeatable content-research routine",
      "Part 5 — Thumbnail Master Prompt — Copy a Working Thumbnail Style with Gemini — copy a thumbnail style that already gets clicks, using Gemini",
      "Part 6 — Turn an English Script into an Arabic Voiceover Video — re-voice the same video for a second audience in Arabic",
      "Part 7 — Competitor Data to Viral Idea, Script, SEO and Visual Keywords — turn competitor data into ideas, scripts, SEO and visual keywords",
      "Part 8 — Edit a Vertical Commentary Short in CapCut on Mobile — the exact CapCut mobile edit: captions, arrows, pacing, export",
      "Part 9 — Judge the Movie Explanation Niche Before Entering It — judge the movie-explanation niche with numbers before you enter",
      "Part 10 — From Finished Script to Production: Visuals, Voiceover and Assembly — visuals, voiceover and assembly from a finished script",
      "Part 11 — British Nostalgia / Old Cars Channel: Four-Tool Workflow and 10 Viral Ideas — a second channel idea: British nostalgia / old cars, with 10 viral ideas",
      "Part 12 — Convert Your YouTube Channel to a Brand Account — protect and manage your channel as a Brand Account",
      "Part 13 — The 0 Views Problem: How to Fix a Channel That Gets No Views — diagnose and fix a channel stuck at 0 views",
      "Part 14 — Manage Channels in Bulk With Editor Access — run several channels safely with editor access",
      "Part 15 — SEO & Descriptions: Generate Your Video Description With ChatGPT — ready descriptions and SEO generated with ChatGPT",
      "Part 16 — Old Car Historic Niche: Channel Creation + Settings — create the old-car historic channel with correct settings",
      "Bonus Chapter — Prompts, Checklists & 30-Day Plan"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/xyqkxe"
  },

  {
    title: "Chinese Clips par English Commentary",
    author: "Aijaz Ahmed",
    language: "Roman Urdu",
    category: "youtube-automation",
    cover: "assets/cover-roman-urdu.jpg",
    pages: 118,
    price: "$14.99",
    buyLabel: "Roman Urdu edition khareeden",
    description: [
      "Saaray 16 parts ek hi PDF mein — proven clip dhoondhne se Short publish karne tak",
      "Har chapter ki shuruaat mein short summary: is mein kya hoga, kya kar sakenge, kis kaam aayega",
      "Pehle arrow (→) step flow, phir numbered steps — agla button hamesha saaf",
      "Chapters ke andar 12 pooray ready-to-paste prompts, Bonus chapter mein dobara ek jagah",
      "Channel setup, thumbnails, CapCut editing, SEO, Brand Account aur 0-views ka hal",
      "Bonus chapter: saaray prompts ek jagah + upload checklist + channel setup checklist + 30 din ka action plan"
    ],
    contents: [
      "Part 1 — Viral Commentary Shorts — Clip Dhoondho, Script Rewrite Karo, Voice Banao — poora starting workflow: proven clip → rewrite script → AI voice",
      "Part 2 — Pure Chinese Commentary Shorts — Course Roadmap, Channel Proof, Monetization Route aur Niche Selection — roadmap, channel proof, monetization route aur niche chunna",
      "Part 3 — Movie Recap Shorts — Mobile Par Content Dhoondhna, Script, Voice Aur Editing — movie-recap Shorts shuru se aakhir tak phone par",
      "Part 4 — YouTube Chinese Commentary Shorts Automation — Channel Setup Aur Content Research — channel setup aur roz ka content-research routine",
      "Part 5 — Thumbnail Master Prompt — Gemini Se Kaam Karnay Wala Thumbnail Andaz Copy Karo — Gemini se wo thumbnail style copy karna jo pehle se clicks la raha hai",
      "Part 6 — English Script ko Arabic Voiceover Video mein Badlen — usi video ko Arabic mein doosri audience ke liye dobara voice karna",
      "Part 7 — Competitor Data Se Viral Idea, Script, SEO Aur Visual Keywords — competitor data se ideas, scripts, SEO aur visual keywords banana",
      "Part 8 — Mobile Par CapCut Mein Vertical Commentary Short Edit Karen — CapCut mobile ki exact editing: captions, arrows, pacing, export",
      "Part 9 — Movie Explanation Niche Ko Ghusne Se Pehle Parkhen — movie-explanation niche ko numbers se parkhna, ghusne se pehle",
      "Part 10 — Tayyar Script Se Production Tak: Visuals, Voiceover Aur Assembly — tayyar script se visuals, voiceover aur assembly",
      "Part 11 — British Nostalgia / Purani Cars Channel: Chaar Tools Ka Workflow Aur 10 Viral Ideas — doosra channel idea: British nostalgia / purani cars, 10 viral ideas ke saath",
      "Part 12 — Apne YouTube Channel Ko Brand Account Mein Convert Karen — channel ko Brand Account bana kar mehfooz aur manage karna",
      "Part 13 — 0 Views Problem: Jis Channel Par Views Na Aayen, Use Kaise Theek Karen — 0 views par atke channel ki wajah aur hal",
      "Part 14 — Editor Access Se Channels Ko Bulk Mein Manage Karen — editor access se kai channels mehfooz tareeqe se chalana",
      "Part 15 — SEO & Descriptions: ChatGPT Se Apni Video Ki Description Generate Karen — ChatGPT se tayyar descriptions aur SEO",
      "Part 16 — Old Car Historic Niche: Channel Creation + Settings — old-car historic channel sahi settings ke saath banana",
      "Bonus Chapter — Prompts, Checklists aur 30 Din Ka Plan"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/mwahws"
  },

  {
    title: "चीनी क्लिप्स पर हिंदी कमेंट्री",
    author: "Aijaz Ahmed",
    language: "Hindi",
    category: "youtube-automation",
    cover: "assets/cover-hi.jpg",
    pages: 108,
    price: "$14.99",
    buyLabel: "हिंदी संस्करण खरीदें",
    description: [
      "सभी 16 पार्ट एक ही PDF में — साबित क्लिप खोजने से Short पब्लिश करने तक",
      "हर अध्याय की शुरुआत में छोटा सारांश: इसमें क्या होगा, क्या कर सकेंगे, किस काम आएगा",
      "पहले तीर (→) स्टेप फ़्लो, फिर क्रमांकित स्टेप्स — अगला बटन हमेशा साफ़",
      "अध्यायों के अंदर 12 पूरे तैयार-टू-पेस्ट प्रॉम्प्ट, बोनस अध्याय में फिर एक जगह",
      "चैनल सेटअप, थंबनेल, CapCut एडिटिंग, SEO, Brand Account और 0-views का हल",
      "बोनस अध्याय: सभी प्रॉम्प्ट एक जगह + अपलोड चेकलिस्ट + चैनल सेटअप चेकलिस्ट + 30 दिन का एक्शन प्लान"
    ],
    contents: [
      "पार्ट 1 — वायरल कमेंट्री Shorts — क्लिप खोजें, स्क्रिप्ट दोबारा लिखें, आवाज़ बनाएं — पूरा शुरुआती वर्कफ़्लो: साबित क्लिप → रीराइट स्क्रिप्ट → AI आवाज़",
      "पार्ट 2 — शुद्ध चीनी कमेंट्री Shorts — कोर्स रोडमैप, चैनल प्रूफ़, मोनेटाइज़ेशन रूट और नीश चयन — रोडमैप, चैनल प्रूफ़, मोनेटाइज़ेशन रूट और नीश चुनना",
      "पार्ट 3 — मूवी रीकैप Shorts — मोबाइल पर खोजें, दोबारा लिखें, आवाज़ दें और एडिट करें — मूवी-रीकैप Shorts शुरू से आख़िर तक फ़ोन पर",
      "पार्ट 4 — YouTube चीनी कमेंट्री Shorts ऑटोमेशन — चैनल सेटअप और कंटेंट रिसर्च — चैनल सेटअप और रोज़ का कंटेंट-रिसर्च रूटीन",
      "पार्ट 5 — थंबनेल मास्टर प्रॉम्प्ट — Gemini से काम करने वाला थंबनेल स्टाइल कॉपी करें — Gemini से वह थंबनेल स्टाइल कॉपी करना जो पहले से क्लिक ला रहा है",
      "पार्ट 6 — अंग्रेज़ी स्क्रिप्ट को अरबी वॉइसओवर वीडियो में बदलें — उसी वीडियो को अरबी में दूसरी ऑडियंस के लिए फिर आवाज़ देना",
      "पार्ट 7 — कंपटीटर डेटा से वायरल आइडिया, स्क्रिप्ट, SEO और विज़ुअल कीवर्ड — कंपटीटर डेटा से आइडिया, स्क्रिप्ट, SEO और विज़ुअल कीवर्ड बनाना",
      "पार्ट 8 — मोबाइल पर CapCut में वर्टिकल कमेंट्री Short एडिट करें — CapCut मोबाइल की सही एडिटिंग: कैप्शन, तीर, पेसिंग, एक्सपोर्ट",
      "पार्ट 9 — मूवी एक्सप्लेनेशन नीश में घुसने से पहले उसे परखें — मूवी-एक्सप्लेनेशन नीश को नंबरों से परखना, घुसने से पहले",
      "पार्ट 10 — तैयार स्क्रिप्ट से प्रोडक्शन तक: विज़ुअल, वॉइसओवर और असेंबली — तैयार स्क्रिप्ट से विज़ुअल, वॉइसओवर और असेंबली",
      "पार्ट 11 — ब्रिटिश नॉस्टैल्जिया / पुरानी कारों का चैनल: चार-टूल वर्कफ़्लो और 10 वायरल आइडिया — दूसरा चैनल आइडिया: ब्रिटिश नॉस्टैल्जिया / पुरानी कारें, 10 वायरल आइडिया के साथ",
      "पार्ट 12 — अपने YouTube चैनल को Brand Account में बदलें — चैनल को Brand Account बनाकर सुरक्षित और मैनेज करना",
      "पार्ट 13 — 0 Views की समस्या: बिना व्यू वाले चैनल को कैसे ठीक करें — 0 views पर अटके चैनल की वजह और हल",
      "पार्ट 14 — Editor Access से चैनल बल्क में मैनेज करें — Editor Access से कई चैनल सुरक्षित तरीके से चलाना",
      "पार्ट 15 — SEO और Description: ChatGPT से अपना वीडियो Description बनाएं — ChatGPT से तैयार डिस्क्रिप्शन और SEO",
      "पार्ट 16 — Old Car Historic नीश: चैनल बनाना + सेटिंग्स — Old Car Historic चैनल सही सेटिंग्स के साथ बनाना",
      "बोनस अध्याय — प्रॉम्प्ट, चेकलिस्ट और 30 दिन का प्लान"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/eurpr"
  },

  {
    title: "Chinesische Clips, deutscher Kommentar",
    author: "Victor Hale",
    language: "German",
    category: "youtube-automation",
    cover: "assets/cover-de.jpg",
    pages: 121,
    price: "$14.99",
    buyLabel: "Deutsche Ausgabe kaufen",
    description: [
      "Alle 16 Teile in einem PDF — vom bewährten Clip bis zum veröffentlichten Short",
      "Jedes Kapitel beginnt mit einer kurzen Zusammenfassung: Inhalt, Lernziel, Nutzen",
      "Zuerst Pfeil-Schrittfolgen (→), dann nummerierte Schritte — der nächste Button ist immer klar",
      "12 komplette Prompts zum Kopieren und Einfügen in den Kapiteln, im Bonuskapitel noch einmal gesammelt",
      "Kanal-Einrichtung, Thumbnails, CapCut-Schnitt, SEO, Brand Account und die Lösung für 0 Views",
      "Bonuskapitel: alle Prompts an einem Ort + Upload-Checkliste + Kanal-Setup-Checkliste + 30-Tage-Plan"
    ],
    contents: [
      "Teil 1 — Virale Kommentar-Shorts — Clip finden, Skript umschreiben, Stimme erstellen — der komplette Start-Workflow: bewährter Clip → umgeschriebenes Skript → KI-Stimme",
      "Teil 2 — Pure Chinese Commentary Shorts — Kurs-Roadmap, Kanal-Belege, Monetarisierungsroute und Nischenwahl — Roadmap, Kanal-Belege, Monetarisierungsroute und Nischenwahl",
      "Teil 3 — Movie-Recap-Shorts — Auf dem Handy finden, umschreiben, vertonen und schneiden — Movie-Recap-Shorts von Anfang bis Ende auf dem Handy",
      "Teil 4 — YouTube Chinese Commentary Shorts Automation — Kanal einrichten und Content recherchieren — Kanal-Einrichtung plus wiederholbare Content-Recherche-Routine",
      "Teil 5 — Thumbnail-Master-Prompt — Einen funktionierenden Thumbnail-Stil mit Gemini kopieren — einen Thumbnail-Stil, der bereits Klicks bringt, mit Gemini kopieren",
      "Teil 6 — Ein englisches Skript in ein Video mit arabischem Voiceover verwandeln — dasselbe Video auf Arabisch für ein zweites Publikum neu vertonen",
      "Teil 7 — Von Konkurrenzdaten zu viraler Idee, Skript, SEO und visuellen Keywords — aus Konkurrenzdaten Ideen, Skripte, SEO und visuelle Keywords machen",
      "Teil 8 — Einen vertikalen Kommentar-Short in CapCut auf dem Handy schneiden — der genaue CapCut-Handyschnitt: Untertitel, Pfeile, Tempo, Export",
      "Teil 9 — Die Movie-Explanation-Nische beurteilen, bevor du einsteigst — die Movie-Explanation-Nische mit Zahlen beurteilen, bevor du einsteigst",
      "Teil 10 — Vom fertigen Skript zur Produktion: Visuals, Voiceover und Zusammenbau — Visuals, Voiceover und Zusammenbau aus einem fertigen Skript",
      "Teil 11 — British-Nostalgia-/Old-Cars-Kanal: Vier-Tool-Workflow und 10 virale Ideen — eine zweite Kanalidee: British Nostalgia / alte Autos, mit 10 viralen Ideen",
      "Teil 12 — Deinen YouTube-Kanal in ein Brand Account umwandeln — deinen Kanal als Brand Account schützen und verwalten",
      "Teil 13 — Das 0-Views-Problem: So reparierst du einen Kanal ohne Views — einen Kanal mit 0 Views diagnostizieren und reparieren",
      "Teil 14 — Kanäle in großer Zahl mit Editor Access verwalten — mehrere Kanäle sicher mit Editor Access betreiben",
      "Teil 15 — SEO & Descriptions: Deine Video-Beschreibung mit ChatGPT erstellen — fertige Beschreibungen und SEO mit ChatGPT",
      "Teil 16 — Old Car Historic Niche: Kanal erstellen + Einstellungen — den Old-Car-Historic-Kanal mit korrekten Einstellungen erstellen",
      "Bonuskapitel — Prompts, Checklisten & 30-Tage-Plan"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/kalzmv"
  },

  {
    title: "Clips chinos, comentario en español",
    author: "Victor Hale",
    language: "Spanish",
    category: "youtube-automation",
    cover: "assets/cover-es.jpg",
    pages: 119,
    price: "$14.99",
    buyLabel: "Comprar la edición en español",
    description: [
      "Las 16 partes en un solo PDF: del clip probado a publicar el Short",
      "Cada capítulo abre con un resumen corto: qué cubre, qué podrás hacer y para qué sirve",
      "Primero flujos de pasos con flechas (→), luego pasos numerados: siempre sabes el siguiente botón",
      "12 prompts completos listos para pegar dentro de los capítulos, reunidos otra vez en el capítulo bonus",
      "Configuración del canal, miniaturas, edición en CapCut, SEO, Brand Account y la solución para 0 vistas",
      "Capítulo bonus: todos los prompts en un lugar + lista de subida + lista de configuración del canal + plan de 30 días"
    ],
    contents: [
      "Parte 1 — Shorts de comentario virales: encuentra el clip, reescribe el guion y crea la voz — el flujo inicial completo: clip probado → guion reescrito → voz IA",
      "Parte 2 — Shorts de comentario chinos puros: ruta del curso, prueba de canales, ruta de monetización y elección de nicho — la ruta, la prueba de canales, la vía de monetización y elegir nicho",
      "Parte 3 — Shorts de resumen de películas: encuentra, reescribe, pon la voz y edita en el móvil — Shorts de resumen de películas de principio a fin en el móvil",
      "Parte 4 — Automatización de Shorts de comentario chinos en YouTube: configuración del canal e investigación de contenido — configuración del canal y una rutina repetible de investigación de contenido",
      "Parte 5 — Prompt maestro de miniatura: copia un estilo de miniatura que ya funciona con Gemini — copiar con Gemini un estilo de miniatura que ya consigue clics",
      "Parte 6 — Convierte un guion en inglés en un video con voz en árabe — volver a poner voz al mismo video en árabe para una segunda audiencia",
      "Parte 7 — De los datos de la competencia a la idea viral, el guion, el SEO y las palabras clave visuales — convertir datos de la competencia en ideas, guiones, SEO y palabras clave visuales",
      "Parte 8 — Edita un Short de comentario vertical en CapCut en el móvil — la edición exacta en CapCut móvil: subtítulos, flechas, ritmo, exportación",
      "Parte 9 — Juzga el nicho de explicación de películas antes de entrar en él — juzgar el nicho de explicación de películas con números antes de entrar",
      "Parte 10 — Del guion terminado a la producción: imágenes, voz y montaje — visuales, voz y montaje desde un guion terminado",
      "Parte 11 — Canal de nostalgia británica / coches antiguos: flujo con cuatro herramientas y 10 ideas virales — una segunda idea de canal: nostalgia británica / coches antiguos, con 10 ideas virales",
      "Parte 12 — Convierte tu canal de YouTube en una cuenta de marca — proteger y gestionar tu canal como Brand Account",
      "Parte 13 — El problema de las 0 vistas: cómo arreglar un canal que no recibe vistas — diagnosticar y arreglar un canal atascado en 0 vistas",
      "Parte 14 — Gestiona canales en masa con acceso de editor — gestionar varios canales con seguridad mediante acceso de editor",
      "Parte 15 — SEO y descripciones: genera la descripción de tu video con ChatGPT — descripciones y SEO listos generados con ChatGPT",
      "Parte 16 — Nicho histórico de coches antiguos: creación del canal y ajustes — crear el canal histórico de coches antiguos con los ajustes correctos",
      "Capítulo bonus: prompts, listas y plan de 30 días"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/abbxt"
  },

  {
    title: "中国クリップに日本語解説",
    author: "Victor Hale",
    language: "Japanese",
    category: "youtube-automation",
    cover: "assets/cover-ja.jpg",
    pages: 126,
    price: "$14.99",
    buyLabel: "日本語版を購入",
    description: [
      "全16パートを1つのPDFに収録 — 実績あるクリップ探しからShort公開まで",
      "各章の冒頭に短い概要：内容、できるようになること、使いどころ",
      "矢印（→）ステップフローの後に番号付き手順 — 次に押すボタンが常に明確",
      "章の中にそのまま貼れる完全なプロンプト12個、ボーナス章にもう一度まとめて収録",
      "チャンネル開設、サムネイル、CapCut編集、SEO、Brand Account、再生回数0の解決策",
      "ボーナス章：全プロンプトを1か所に＋アップロード・チェックリスト＋チャンネル設定チェックリスト＋30日プラン"
    ],
    contents: [
      "パート1 — バズる解説Shorts — クリップを見つけ、台本を書き換え、音声を作る — 開始ワークフロー全体：実績あるクリップ→書き換えた台本→AI音声",
      "パート2 — 純粋な中国クリップ解説Shorts — コースのロードマップ、チャンネルの実績、収益化の道筋、ジャンル選び — ロードマップ、チャンネルの実績、収益化の道筋、ジャンル選び",
      "パート3 — 映画要約Shorts — スマホで探し、書き換え、音声を作り、編集する — 映画要約Shortsをスマホで最初から最後まで",
      "パート4 — YouTube中国クリップ解説Shortsの自動化 — チャンネル開設とコンテンツ調査 — チャンネル開設と繰り返せるコンテンツ調査ルーティン",
      "パート5 — サムネイル・マスタープロンプト — Geminiで成果の出ているサムネイルのスタイルをコピーする — すでにクリックを集めているサムネイルのスタイルをGeminiでコピー",
      "パート6 — 英語の台本をアラビア語ナレーション動画に変える — 同じ動画をアラビア語で第2の視聴者向けに再ナレーション",
      "パート7 — 競合データからバズるアイデア、台本、SEO、映像キーワードへ — 競合データをアイデア、台本、SEO、映像キーワードに変える",
      "パート8 — スマホのCapCutで縦型解説Shortを編集する — CapCutモバイルの正確な編集：字幕、矢印、テンポ、書き出し",
      "パート9 — 映画解説ジャンルに入る前に見極める — 映画解説ジャンルに入る前に数字で見極める",
      "パート10 — 完成した台本から制作へ：映像、ナレーション、組み立て — 完成した台本から映像、ナレーション、組み立て",
      "パート11 — 英国ノスタルジア／旧車チャンネル：4つのツールのワークフローとバズるアイデア10選 — 第2のチャンネル案：英国ノスタルジア／旧車、バズるアイデア10選付き",
      "パート12 — YouTubeチャンネルをブランドアカウントに変換する — チャンネルをBrand Accountとして保護・管理",
      "パート13 — 再生回数0の問題：再生されないチャンネルの直し方 — 再生回数0で止まったチャンネルの診断と修復",
      "パート14 — 編集者アクセスでチャンネルを一括管理する — 編集者アクセスで複数チャンネルを安全に運用",
      "パート15 — SEOと概要欄：ChatGPTで動画の概要文を生成する — ChatGPTで生成する概要欄とSEO",
      "パート16 — 旧車ヒストリック・ジャンル：チャンネル作成＋設定 — 旧車ヒストリック・チャンネルを正しい設定で作成",
      "ボーナス章 — プロンプト、チェックリスト、30日プラン"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/oepcks"
  },

  {
    title: "Clipes chineses, comentários em português",
    author: "Victor Hale",
    language: "Brazilian Portuguese",
    category: "youtube-automation",
    cover: "assets/cover-pt-br.jpg",
    pages: 121,
    price: "$14.99",
    buyLabel: "Comprar a edição em português",
    description: [
      "Todas as 16 partes em um único PDF: do clipe comprovado à publicação do Short",
      "Cada capítulo abre com um resumo curto: o que cobre, o que você vai conseguir fazer e para que serve",
      "Primeiro fluxos de passos com setas (→), depois passos numerados: você sempre sabe o próximo botão",
      "12 prompts completos prontos para colar dentro dos capítulos, reunidos de novo no capítulo bônus",
      "Configuração do canal, thumbnails, edição no CapCut, SEO, Brand Account e a solução para 0 visualizações",
      "Capítulo bônus: todos os prompts em um lugar + checklist de upload + checklist de configuração do canal + plano de 30 dias"
    ],
    contents: [
      "Parte 1 — Shorts de comentários virais — encontre o clipe, reescreva o roteiro, crie a voz — o fluxo inicial completo: clipe comprovado → roteiro reescrito → voz de IA",
      "Parte 2 — Shorts de comentários chineses puros — roteiro do curso, prova dos canais, caminho de monetização e escolha do nicho — o roteiro do curso, a prova dos canais, o caminho de monetização e a escolha do nicho",
      "Parte 3 — Shorts de resumo de filmes — encontre, reescreva, narre e edite no celular — Shorts de resumo de filmes do início ao fim no celular",
      "Parte 4 — Automação de Shorts de comentários chineses no YouTube — configuração do canal e pesquisa de conteúdo — configuração do canal e uma rotina repetível de pesquisa de conteúdo",
      "Parte 5 — Prompt mestre de thumbnail — copie um estilo de thumbnail que funciona com o Gemini — copiar com o Gemini um estilo de thumbnail que já gera cliques",
      "Parte 6 — Transforme um roteiro em inglês em um vídeo com narração em árabe — narrar o mesmo vídeo em árabe para um segundo público",
      "Parte 7 — Dos dados dos concorrentes à ideia viral, roteiro, SEO e palavras-chave visuais — transformar dados dos concorrentes em ideias, roteiros, SEO e palavras-chave visuais",
      "Parte 8 — Edite um Short vertical de comentários no CapCut no celular — a edição exata no CapCut do celular: legendas, setas, ritmo, exportação",
      "Parte 9 — Avalie o nicho de explicação de filmes antes de entrar nele — avaliar o nicho de explicação de filmes com números antes de entrar",
      "Parte 10 — Do roteiro pronto à produção: visuais, narração e montagem — visuais, narração e montagem a partir de um roteiro pronto",
      "Parte 11 — Canal de nostalgia britânica / carros antigos: fluxo com quatro ferramentas e 10 ideias virais — uma segunda ideia de canal: nostalgia britânica / carros antigos, com 10 ideias virais",
      "Parte 12 — Converta seu canal do YouTube em uma conta de marca — proteger e gerenciar seu canal como Brand Account",
      "Parte 13 — O problema das 0 visualizações: como corrigir um canal que não recebe visualizações — diagnosticar e corrigir um canal travado em 0 visualizações",
      "Parte 14 — Gerencie canais em massa com acesso de editor — gerenciar vários canais com segurança usando acesso de editor",
      "Parte 15 — SEO e descrições: gere a descrição do seu vídeo com o ChatGPT — descrições e SEO prontos gerados com o ChatGPT",
      "Parte 16 — Nicho histórico de carros antigos: criação do canal + configurações — criar o canal histórico de carros antigos com os ajustes corretos",
      "Capítulo bônus: prompts, checklists e plano de 30 dias"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/hxahvx"
  },

  {
    title: "중국 클립에 한국어 해설",
    author: "Victor Hale",
    language: "Korean",
    category: "youtube-automation",
    cover: "assets/cover-ko.jpg",
    pages: 116,
    price: "$14.99",
    buyLabel: "한국어판 구매하기",
    description: [
      "전체 16파트를 하나의 PDF에 수록: 검증된 클립 찾기부터 Short 게시까지",
      "각 장은 짧은 요약으로 시작합니다: 무엇을 다루는지, 무엇을 할 수 있게 되는지, 어디에 쓰이는지",
      "먼저 화살표(→) 단계 흐름, 그다음 번호가 매겨진 절차: 다음 버튼이 항상 명확합니다",
      "장 안에 그대로 붙여넣는 완성형 프롬프트 12개, 보너스 장에 다시 한곳에 모음",
      "채널 설정, 썸네일, CapCut 편집, SEO, Brand Account, 조회수 0 해결법",
      "보너스 장: 모든 프롬프트를 한곳에 + 업로드 체크리스트 + 채널 설정 체크리스트 + 30일 계획"
    ],
    contents: [
      "파트 1 — 바이럴 해설 쇼츠 — 클립 찾기, 대본 다시 쓰기, 음성 만들기 — 시작 워크플로 전체: 검증된 클립 → 다시 쓴 대본 → AI 음성",
      "파트 2 — 순수 중국 해설 쇼츠 — 코스 로드맵, 채널 증거, 수익 창출 경로와 니치 선택 — 로드맵, 채널 증거, 수익 창출 경로, 니치 선택",
      "파트 3 — 영화 요약 쇼츠 — 모바일에서 찾기, 다시 쓰기, 음성 입히기, 편집하기 — 영화 요약 쇼츠를 휴대폰으로 처음부터 끝까지",
      "파트 4 — YouTube 중국 해설 Shorts 자동화 — 채널 설정과 콘텐츠 리서치 — 채널 설정과 반복 가능한 콘텐츠 리서치 루틴",
      "파트 5 — 썸네일 마스터 프롬프트 — Gemini로 잘되는 썸네일 스타일 복사하기 — 이미 클릭을 얻는 썸네일 스타일을 Gemini로 복사",
      "파트 6 — 영어 대본을 아랍어 음성 해설 영상으로 바꾸기 — 같은 영상을 아랍어로 두 번째 시청자층을 위해 다시 해설",
      "파트 7 — 경쟁 채널 데이터에서 바이럴 아이디어, 대본, SEO, 시각 키워드까지 — 경쟁 채널 데이터를 아이디어, 대본, SEO, 시각 키워드로 전환",
      "파트 8 — 모바일 CapCut에서 세로 해설 Short 편집하기 — CapCut 모바일 정확한 편집: 자막, 화살표, 속도, 내보내기",
      "파트 9 — 영화 해설 니치에 들어가기 전에 판단하기 — 영화 해설 니치에 들어가기 전에 숫자로 판단",
      "파트 10 — 완성된 스크립트에서 제작으로: 비주얼, 보이스오버, 조립 — 완성된 대본에서 비주얼, 음성 해설, 조립",
      "파트 11 — 영국 향수 / 옛 자동차 채널: 4개 도구 워크플로와 바이럴 아이디어 10개 — 두 번째 채널 아이디어: 영국 향수 / 옛 자동차, 바이럴 아이디어 10개 포함",
      "파트 12 — YouTube 채널을 Brand Account로 전환하기 — 채널을 Brand Account로 보호하고 관리",
      "파트 13 — 조회수 0 문제: 조회수가 나오지 않는 채널 고치기 — 조회수 0에 멈춘 채널 진단과 수정",
      "파트 14 — Editor Access로 채널 대량 관리하기 — 편집자 접근으로 여러 채널을 안전하게 운영",
      "파트 15 — SEO 및 설명: ChatGPT로 동영상 설명 생성하기 — ChatGPT로 생성하는 설명과 SEO",
      "파트 16 — Old Car Historic 니치: 채널 생성 + 설정 — 옛 자동차 히스토리 채널을 올바른 설정으로 만들기",
      "보너스 장: 프롬프트, 체크리스트, 30일 계획"
    ],
    paymentLink: "https://automationplaybook.gumroad.com/l/giqeh"
  },

  {
    title: "Klip Tiongkok, Komentar Bahasa Indonesia",
    author: "Victor Hale",
    language: "Indonesian",
    category: "youtube-automation",
    cover: "assets/cover-id.jpg",
    pages: 122,
    price: "$14.99",
    buyLabel: "Beli edisi Bahasa Indonesia",
    description: [
      "Semua 16 bagian dalam satu PDF: dari menemukan klip terbukti sampai menerbitkan Short",
      "Setiap bab dibuka dengan ringkasan singkat: isinya, yang akan bisa Anda lakukan, dan gunanya",
      "Alur langkah panah (→) dulu, lalu langkah bernomor: tombol berikutnya selalu jelas",
      "12 prompt lengkap siap tempel di dalam bab, dikumpulkan lagi di bab Bonus",
      "Pengaturan saluran, thumbnail, edit CapCut, SEO, Brand Account, dan solusi 0 penayangan",
      "Bab Bonus: semua prompt di satu tempat + daftar periksa unggah + daftar periksa pengaturan saluran + rencana 30 hari"
    ],
    contents: [
      "Bagian 1 — Shorts Komentar Viral — Temukan Klip, Tulis Ulang Naskah, Buat Suaranya — alur kerja awal lengkap: klip terbukti → naskah ditulis ulang → suara AI",
      "Bagian 2 — Shorts Komentar Tiongkok Murni — Peta Jalan Kursus, Bukti Kanal, Jalur Monetisasi, dan Pemilihan Niche — peta jalan, bukti saluran, jalur monetisasi, dan memilih niche",
      "Bagian 3 — Shorts Rekap Film — Temukan, Tulis Ulang, Isi Suara, dan Edit di Ponsel — Shorts ringkasan film dari awal sampai akhir di ponsel",
      "Bagian 4 — Otomatisasi Shorts Komentar Tiongkok YouTube — Penyiapan Kanal dan Riset Konten — pengaturan saluran dan rutinitas riset konten yang bisa diulang",
      "Bagian 5 — Prompt Master Thumbnail — Salin Gaya Thumbnail yang Terbukti Berhasil dengan Gemini — menyalin gaya thumbnail yang sudah mendapat klik dengan Gemini",
      "Bagian 6 — Ubah Naskah Bahasa Inggris Menjadi Video Voiceover Bahasa Arab — menyuarakan ulang video yang sama dalam bahasa Arab untuk audiens kedua",
      "Bagian 7 — Dari Data Pesaing Menjadi Ide Viral, Naskah, SEO, dan Kata Kunci Visual — mengubah data pesaing menjadi ide, naskah, SEO, dan kata kunci visual",
      "Bagian 8 — Edit Short Komentar Vertikal di CapCut di Ponsel — edit CapCut ponsel yang tepat: teks, panah, tempo, ekspor",
      "Bagian 9 — Nilai Niche Penjelasan Film Sebelum Anda Masuk — menilai niche penjelasan film dengan angka sebelum masuk",
      "Bagian 10 — Dari Naskah Jadi ke Produksi: Visual, Voiceover, dan Perakitan — visual, suara, dan perakitan dari naskah yang selesai",
      "Bagian 11 — Kanal Nostalgia Inggris / Mobil Tua: Alur Kerja Empat Alat dan 10 Ide Viral — ide saluran kedua: nostalgia Inggris / mobil tua, dengan 10 ide viral",
      "Bagian 12 — Ubah Kanal YouTube Anda Menjadi Brand Account — melindungi dan mengelola saluran sebagai Brand Account",
      "Bagian 13 — Masalah 0 Views: Cara Memperbaiki Kanal yang Tidak Mendapat Views — mendiagnosis dan memperbaiki saluran yang macet di 0 penayangan",
      "Bagian 14 — Kelola Banyak Kanal dengan Editor Access — mengelola beberapa saluran dengan aman lewat akses editor",
      "Bagian 15 — SEO & Deskripsi: Buat Deskripsi Video Anda dengan ChatGPT — deskripsi dan SEO siap pakai dari ChatGPT",
      "Bagian 16 — Niche Mobil Tua Bersejarah: Pembuatan Kanal + Pengaturan — membuat saluran historis mobil tua dengan pengaturan yang benar",
      "Bab Bonus: Prompt, Daftar Periksa & Rencana 30 Hari"
    ],
    paymentLink: ""
  },

  {
    title: "Klip China, Komen Bahasa Melayu",
    author: "Victor Hale",
    language: "Malay",
    category: "youtube-automation",
    cover: "assets/cover-ms.jpg",
    pages: 124,
    price: "$14.99",
    buyLabel: "Beli edisi Bahasa Melayu",
    description: [
      "Kesemua 16 bahagian dalam satu PDF: daripada mencari klip terbukti hingga menerbitkan Short",
      "Setiap bab dibuka dengan ringkasan pendek: kandungannya, apa yang anda akan boleh buat, dan kegunaannya",
      "Aliran langkah anak panah (→) dahulu, kemudian langkah bernombor: butang seterusnya sentiasa jelas",
      "12 prompt lengkap sedia tampal dalam bab, dikumpulkan semula dalam bab Bonus",
      "Tetapan saluran, thumbnail, edit CapCut, SEO, Brand Account, dan penyelesaian 0 tontonan",
      "Bab Bonus: semua prompt di satu tempat + senarai semak muat naik + senarai semak tetapan saluran + pelan 30 hari"
    ],
    contents: [
      "Bahagian 1 — Shorts Komen Viral — Cari Klip, Tulis Semula Skrip, Buat Suara — aliran kerja permulaan lengkap: klip terbukti → skrip ditulis semula → suara AI",
      "Bahagian 2 — Shorts Komen China Tulen — Pelan Kursus, Bukti Saluran, Laluan Pengewangan dan Pemilihan Niche — peta jalan, bukti saluran, laluan pengewangan, dan memilih niche",
      "Bahagian 3 — Shorts Rekap Filem — Cari, Tulis Semula, Suarakan dan Edit di Telefon Bimbit — Shorts ringkasan filem dari mula hingga akhir pada telefon",
      "Bahagian 4 — Automasi Shorts Komen China YouTube — Persediaan Saluran dan Penyelidikan Kandungan — tetapan saluran dan rutin kajian kandungan yang boleh diulang",
      "Bahagian 5 — Prompt Induk Thumbnail — Salin Gaya Thumbnail yang Berjaya dengan Gemini — menyalin gaya thumbnail yang sudah mendapat klik dengan Gemini",
      "Bahagian 6 — Tukar Skrip Bahasa Inggeris kepada Video Voiceover Bahasa Arab — menyuarakan semula video yang sama dalam bahasa Arab untuk audiens kedua",
      "Bahagian 7 — Daripada Data Pesaing kepada Idea Viral, Skrip, SEO dan Kata Kunci Visual — menukar data pesaing menjadi idea, skrip, SEO, dan kata kunci visual",
      "Bahagian 8 — Edit Short Komen Menegak dalam CapCut di Telefon Bimbit — edit CapCut telefon yang tepat: sari kata, anak panah, tempo, eksport",
      "Bahagian 9 — Nilai Niche Penerangan Filem Sebelum Anda Masuk — menilai niche penerangan filem dengan nombor sebelum masuk",
      "Bahagian 10 — Daripada Skrip Siap kepada Produksi: Visual, Voiceover dan Pemasangan — visual, suara, dan pemasangan daripada skrip yang siap",
      "Bahagian 11 — Saluran Nostalgia British / Kereta Lama: Aliran Kerja Empat Alat dan 10 Idea Viral — idea saluran kedua: nostalgia British / kereta lama, dengan 10 idea viral",
      "Bahagian 12 — Tukar Saluran YouTube Anda kepada Brand Account — melindungi dan mengurus saluran sebagai Brand Account",
      "Bahagian 13 — Masalah 0 Views: Cara Membaiki Saluran yang Tidak Mendapat Views — mendiagnosis dan membaiki saluran yang tersekat pada 0 tontonan",
      "Bahagian 14 — Urus Banyak Saluran dengan Editor Access — mengurus beberapa saluran dengan selamat melalui akses editor",
      "Bahagian 15 — SEO & Penerangan: Jana Penerangan Video Anda dengan ChatGPT — penerangan dan SEO sedia guna daripada ChatGPT",
      "Bahagian 16 — Niche Kereta Lama Bersejarah: Penciptaan Saluran + Tetapan — mencipta saluran sejarah kereta lama dengan tetapan yang betul",
      "Bab Bonus: Prompt, Senarai Semak & Pelan 30 Hari"
    ],
    paymentLink: ""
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
    paymentLink: "https://automationplaybook.gumroad.com/l/hycmet"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/njyeq"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/ajmrkf"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/ognozp"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/zzulih"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/jmmaup"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/clqmb"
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
    paymentLink: "https://automationplaybook.gumroad.com/l/cnrxkt"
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
  },

  /* ---------- Trading: Trendline + Trading 2027 (Buy direct until Gumroad) ---------- */
  {
    "title": "Trendline Trading",
    "author": "Victor Hale",
    "language": "English",
    "category": "trading",
    "cover": "assets/cover-trendline-en.jpg",
    "pages": 50,
    "price": "$19.99",
    "buyLabel": "Buy the English edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trendline Trading",
    "author": "Aijaz Ahmed",
    "language": "Roman Urdu",
    "category": "trading",
    "cover": "assets/cover-trendline-roman-urdu.jpg",
    "pages": 52,
    "price": "$19.99",
    "buyLabel": "Buy the Roman Urdu edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "ट्रेंडलाइन ट्रेडिंग",
    "author": "Aijaz Ahmed",
    "language": "Hindi",
    "category": "trading",
    "cover": "assets/cover-trendline-hi.jpg",
    "pages": 47,
    "price": "$19.99",
    "buyLabel": "Buy the Hindi edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trendline Trading",
    "author": "Victor Hale",
    "language": "German",
    "category": "trading",
    "cover": "assets/cover-trendline-de.jpg",
    "pages": 54,
    "price": "$19.99",
    "buyLabel": "Buy the German edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading con Líneas de Tendencia",
    "author": "Victor Hale",
    "language": "Spanish",
    "category": "trading",
    "cover": "assets/cover-trendline-es.jpg",
    "pages": 54,
    "price": "$19.99",
    "buyLabel": "Buy the Spanish edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "トレンドライン・トレーディング",
    "author": "Victor Hale",
    "language": "Japanese",
    "category": "trading",
    "cover": "assets/cover-trendline-ja.jpg",
    "pages": 49,
    "price": "$19.99",
    "buyLabel": "Buy the Japanese edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading com Linhas de Tendência",
    "author": "Victor Hale",
    "language": "Portuguese (Brazil)",
    "category": "trading",
    "cover": "assets/cover-trendline-pt-br.jpg",
    "pages": 53,
    "price": "$19.99",
    "buyLabel": "Buy the Portuguese (Brazil) edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "추세선 트레이딩",
    "author": "Victor Hale",
    "language": "Korean",
    "category": "trading",
    "cover": "assets/cover-trendline-ko.jpg",
    "pages": 48,
    "price": "$19.99",
    "buyLabel": "Buy the Korean edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading Garis Tren",
    "author": "Victor Hale",
    "language": "Indonesian",
    "category": "trading",
    "cover": "assets/cover-trendline-id.jpg",
    "pages": 53,
    "price": "$19.99",
    "buyLabel": "Buy the Indonesian edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Dagangan Garis Trend",
    "author": "Victor Hale",
    "language": "Malay",
    "category": "trading",
    "cover": "assets/cover-trendline-ms.jpg",
    "pages": 54,
    "price": "$19.99",
    "buyLabel": "Buy the Malay edition",
    "description": [
      "Complete step-by-step trendline system: action line, safety line, bounce, break and break-and-retest",
      "18 code-drawn chart diagrams with captions — every setup shown on the chart, line by line",
      "Entry criteria, stop loss, position sizing, trade management and support/resistance targets",
      "Consolidation, fakeouts and double confirmation explained with diagrams",
      "Bonus: pre-trade checklist, trade journal template, risk calculator table and 30-day practice plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "Why most traders lose — and how this system answers it",
      "How price reacts to a trendline",
      "The 3 trendline setups and entry criteria",
      "TradingView setup and the 2 tools you need",
      "Top-down analysis and the 3 rules for drawing trendlines",
      "Chart examples: bounce, break, break and retest",
      "The action line and the safety line",
      "Risk, stop loss and trade management",
      "Full trade examples on the chart",
      "Live trade walkthrough and position sizing",
      "Support and resistance: setting a take profit",
      "Consolidation, fakeouts and double confirmation",
      "Important FAQs",
      "Bonus: checklist, journal template, risk table, 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading in 2027 — The New Era Playbook",
    "author": "Victor Hale",
    "language": "English",
    "category": "trading",
    "cover": "assets/cover-trading2027-en.jpg",
    "pages": 28,
    "price": "$9.99",
    "buyLabel": "Buy the English edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading 2027 Mein — Naye Daur Ka Playbook",
    "author": "Aijaz Ahmed",
    "language": "Roman Urdu",
    "category": "trading",
    "cover": "assets/cover-trading2027-roman-urdu.jpg",
    "pages": 30,
    "price": "$9.99",
    "buyLabel": "Buy the Roman Urdu edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "2027 में ट्रेडिंग — नए दौर की प्लेबुक",
    "author": "Aijaz Ahmed",
    "language": "Hindi",
    "category": "trading",
    "cover": "assets/cover-trading2027-hi.jpg",
    "pages": 28,
    "price": "$9.99",
    "buyLabel": "Buy the Hindi edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading 2027 — Das Playbook der neuen Ära",
    "author": "Victor Hale",
    "language": "German",
    "category": "trading",
    "cover": "assets/cover-trading2027-de.jpg",
    "pages": 31,
    "price": "$9.99",
    "buyLabel": "Buy the German edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading en 2027 — El playbook de la nueva era",
    "author": "Victor Hale",
    "language": "Spanish",
    "category": "trading",
    "cover": "assets/cover-trading2027-es.jpg",
    "pages": 30,
    "price": "$9.99",
    "buyLabel": "Buy the Spanish edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "2027年のトレーディング — 新時代のプレイブック",
    "author": "Victor Hale",
    "language": "Japanese",
    "category": "trading",
    "cover": "assets/cover-trading2027-ja.jpg",
    "pages": 28,
    "price": "$9.99",
    "buyLabel": "Buy the Japanese edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading em 2027 — O playbook da nova era",
    "author": "Victor Hale",
    "language": "Portuguese (Brazil)",
    "category": "trading",
    "cover": "assets/cover-trading2027-pt-br.jpg",
    "pages": 30,
    "price": "$9.99",
    "buyLabel": "Buy the Portuguese (Brazil) edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "2027년 트레이딩 — 새로운 시대의 플레이북",
    "author": "Victor Hale",
    "language": "Korean",
    "category": "trading",
    "cover": "assets/cover-trading2027-ko.jpg",
    "pages": 28,
    "price": "$9.99",
    "buyLabel": "Buy the Korean edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading di 2027 — Playbook Era Baru",
    "author": "Victor Hale",
    "language": "Indonesian",
    "category": "trading",
    "cover": "assets/cover-trading2027-id.jpg",
    "pages": 30,
    "price": "$9.99",
    "buyLabel": "Buy the Indonesian edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  },
  {
    "title": "Trading pada 2027 — Playbook Era Baharu",
    "author": "Victor Hale",
    "language": "Malay",
    "category": "trading",
    "cover": "assets/cover-trading2027-ms.jpg",
    "pages": 29,
    "price": "$9.99",
    "buyLabel": "Buy the Malay edition",
    "description": [
      "What changed in trading going into 2027 — and the one change to make this year",
      "Learn one strategy with AI feedback instead of jumping between systems",
      "Cheaper entry routes: small prop-firm accounts, micro/nano contracts and crypto",
      "23-hour markets, red-folder news and avoiding the AI hype trap",
      "The two-account plan: one for growth, one for payouts",
      "Bonus: 6 ready-to-paste AI prompts, setup checklist, tracker, risk table and 30-day plan",
      "Educational guide — trading involves risk, no profit is guaranteed"
    ],
    "contents": [
      "The new era overview",
      "One strategy, learned with AI feedback",
      "Cheaper ways to start trading",
      "The 23-hour trading clock",
      "AI journaling loop",
      "Red-folder news and headlines",
      "The AI hype trap",
      "The two-account plan: growth vs payouts",
      "Your 2027 setup, step by step",
      "Bonus: prompt pack, checklists, tracker and 30-day plan"
    ],
    "paymentLink": ""
  }
];
