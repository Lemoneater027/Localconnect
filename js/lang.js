// ─── TRANSLATIONS ───
const translations = {
  en: {
    heroLabel: "Northeast India's Farmer-First Marketplace",
    heroTitle: "Fresh from the <em>Hills</em> to Your Table",
    heroSub: "Connecting small farmers in Meghalaya, Mizoram & Assam directly with buyers — in your language, on your terms.",
    browseTitle: "Fresh from the Farm"
  },
  kh: {
    heroLabel: "Meghalaya ha ka Thma Pomaw",
    heroTitle: "Ïa ka <em>Rynsan</em> sha ka Jingkieng",
    heroSub: "Ka Local Connect la tip sha ki nongkynmaw bad ki samla hi.",
    browseTitle: "Ki Nongkynmaw Rynsan"
  },
  mz: {
    heroLabel: "Mimal Vanzai Bazaar",
    heroTitle: "Lo chhim <em>Mual</em> attangin i bawrh",
    heroSub: "Mizoram, Meghalaya leh Assam ramah mi hming ber nena inkawr theih.",
    browseTitle: "Mimal Vanzai"
  },
  hi: {
    heroLabel: "पूर्वोत्तर भारत का किसान बाज़ार",
    heroTitle: "पहाड़ों से <em>सीधे</em> आपकी थाली में",
    heroSub: "मेघालय, मिज़ोरम और असम के किसानों को सीधे खरीदारों से जोड़ता है — आपकी भाषा में।",
    browseTitle: "ताजा फसल"
  }
};

// ─── SET LANGUAGE ───
function setLang(lang, btn) {
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const t = translations[lang];
  document.getElementById('heroLabel').textContent = t.heroLabel;
  document.getElementById('heroTitle').innerHTML = t.heroTitle;
  document.getElementById('heroSub').textContent = t.heroSub;
  document.getElementById('browseTitle').textContent = t.browseTitle;
}
