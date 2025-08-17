// قائمة الأذكار
const adhkar = [
  { text: "أصبحنا وأصبح الملك لله... (3 مرات)", count: 3 },
  { text: "سبحان الله وبحمده (100 مرة)", count: 100 },
  { text: "لا إله إلا الله وحده لا شريك له... (10 مرات)", count: 10 },
  { text: "أعوذ بكلمات الله التامات من شر ما خلق (3 مرات)", count: 3 }
];

// عرض الأذكار مع العدّاد
window.onload = () => {
  const list = document.getElementById("adhkar-list");
  if (list) {
    adhkar.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "adhkar-item";
      div.textContent = `${item.text} (${item.count})`;
      div.dataset.index = index;
      div.addEventListener("click", handleClick);
      list.appendChild(div);
    });
  }

  // زر سورة اليوم
  const surahBtn = document.getElementById("daily-surah-btn");
  if (surahBtn) {
    surahBtn.addEventListener("click", suggestSurah);
  }
};

// تشغيل الصوت عند النقر
function playSound() {
  const sound = document.getElementById("click-sound");
  if (sound) sound.play();
}

// التعامل مع الذكر
function handleClick(e) {
  playSound();
  const index = e.target.dataset.index;
  adhkar[index].count--;

  if (adhkar[index].count > 0) {
    e.target.textContent = `${adhkar[index].text.split("(")[0]} (${adhkar[index].count})`;
  } else {
    e.target.remove(); // يختفي الذكر بعد الانتهاء
  }
}

// سور القرآن (باستثناء البقرة لأنها ثابتة)
const surahs = [
  "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف",
  "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد",
  "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم",
  "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان",
  "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان",
  "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص",
  "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان",
  "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
  "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة",
  "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة",
  "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم",
  "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر",
  "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
  "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق",
  "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل",
  "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة",
  "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة",
  "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
  "المسد", "الإخلاص", "الفلق", "الناس"
];

// سجل لتفادي التكرار
let usedSurahs = new Set();

function suggestSurah() {
  if (usedSurahs.size === surahs.length) {
    alert("🎉 لقد أكملت جميع السور!");
    return;
  }

  let surah;
  do {
    surah = surahs[Math.floor(Math.random() * surahs.length)];
  } while (usedSurahs.has(surah));

  usedSurahs.add(surah);
  document.getElementById("daily-surah-note").textContent = `📖 وردك اليوم: سورة ${surah}`;
}