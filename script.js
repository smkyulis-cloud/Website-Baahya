// === MULTI BAHASA ===
const translations = {
  id: {
    warning: "Peringatan: Website ini mengandung konten yang berpotensi berbahaya.",
    title: "Selamat Datang di Website Berbahaya",
    desc: "Website ini mengandung konten yang berpotensi berbahaya. Harap berhati-hati saat menjelajah.",
    continue: "Lanjutkan ke Konten Berbahaya",
    commentTitle: "Komentar Pengguna",
    faqQ: "Apakah situs ini aman?",
    faqA: "Situs ini mengandung konten berbahaya, jadi harap berhati-hati.",
    darkMode: "Mode Gelap"
  },
  en: {
    warning: "Warning: This website contains potentially dangerous content.",
    title: "Welcome to the Dangerous Website",
    desc: "This website contains potentially dangerous content. Please be cautious while browsing.",
    continue: "Continue to Dangerous Content",
    commentTitle: "User Comments",
    faqQ: "Is this site safe?",
    faqA: "This site contains dangerous content, so please be cautious.",
    darkMode: "Dark Mode"
  },
  zh: {
    warning: "警告：本网站包含潜在危险内容。",
    title: "欢迎来到危险网站",
    desc: "本网站包含潜在危险内容。浏览时请小心。",
    continue: "继续访问危险内容",
    commentTitle: "用户评论",
    faqQ: "这个网站安全吗？",
    faqA: "本网站包含危险内容，请小心。",
    darkMode: "黑暗模式"
  },
  ja: {
    warning: "警告：このサイトには危険なコンテンツが含まれています。",
    title: "危険なウェブサイトへようこそ",
    desc: "このサイトには危険なコンテンツが含まれています。閲覧には注意してください。",
    continue: "危険なコンテンツへ進む",
    commentTitle: "ユーザーコメント",
    faqQ: "このサイトは安全ですか？",
    faqA: "このサイトには危険なコンテンツが含まれているため、注意してください。",
    darkMode: "ダークモード"
  },
  jv: {
    warning: "Pèngetan: Situs iki ngemot kontèn sing mbebayani.",
    title: "Sugeng Rawuh ing Situs Mbebayani",
    desc: "Situs iki ngemot kontèn sing mbebayani. Mangga waspada nalika ngakses.",
    continue: "Terus menyang kontèn mbebayani",
    commentTitle: "Komentar Panganggo",
    faqQ: "Apa situs iki aman?",
    faqA: "Situs iki ngemot kontèn mbebayani, mangga waspada.",
    darkMode: "Mode Peteng"
  }
};

function changeLanguage() {
  const lang = document.getElementById("lang").value;
  const t = translations[lang];

  document.querySelector(".warning").textContent = t.warning;
  document.querySelector("h1").textContent = t.title;
  document.querySelectorAll("p")[0].textContent = t.desc;
  document.querySelectorAll("a")[0].textContent = t.continue;
  document.querySelector(".comments-section h2").textContent = t.commentTitle;
  document.querySelector(".faq p:nth-child(2)").textContent = `Q: ${t.faqQ}`;
  document.querySelector(".faq p:nth-child(3)").textContent = `A: ${t.faqA}`;
  document.querySelector(".dark-mode-toggle span").textContent = t.darkMode;
}

// === MODE GELAP ===
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}