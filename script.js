// الوقت الحالي (تلقائي)
function nowTime() {
  return new Date().getTime();
}

// تواريخ 2026 (تقديرية)
const ramadan = new Date(2026, 1, 18).getTime();   // 18 فبراير
const eidFitr = new Date(2026, 2, 20).getTime();  // 20 مارس
const eidAdha = new Date(2026, 4, 27).getTime();  // 27 مايو
const nextRamadan = new Date(2027, 1, 8).getTime(); // رمضان القادم

let targetDate;
let titleText;

// تحديد الحدث القادم
function setTarget() {
  const now = nowTime();

  if (now < ramadan) {
    targetDate = ramadan;
    titleText = "كم باقي على رمضان 🌙";
  }
  else if (now >= ramadan && now < eidFitr) {
    targetDate = eidFitr;
    titleText = "كم باقي على عيد الفطر 🎉";
  }
  else if (now >= eidFitr && now < eidAdha) {
    targetDate = eidAdha;
    titleText = "كم باقي على عيد الأضحى 🐑";
  }
  else {
    targetDate = nextRamadan;
    titleText = "كم باقي على رمضان 🌙";
  }

  document.getElementById("title").innerText = titleText;
}

// العدّ التنازلي
function startCountdown() {
  setTarget();

  setInterval(() => {
    const diff = targetDate - nowTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
  }, 1000);
}

// تشغيل الموقع
startCountdown();