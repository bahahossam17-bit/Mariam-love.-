
/* =================================
   ❤️ رسائل مريوم
   عدّل الكلام بين العلامات فقط
================================= */

// الرسالة الأولى 💌
const firstMessage = `
معك سابد عامي الجديد كل عام وانت بقلبي ❤
والله يديمك لي بكل سنيني ❤
احبك في ختام السنه واحبك في بداية العام الجديد
وحتي نهاية العمر ❤
`;

// الرسالة الثانية 💗
const secondMessage = `
12/12 حبيت أقولك إنك بقيت حاجه حلوه أوي في حياتي وإن وجودك خلي أيامي ألطف وأحلى♥️ 
يمكن مش بعرف أعبر دايمًا عن الي جوايا بس بجد أنا مبسوطه إنك في حياتي وبحب تفاصيلك وكلامك ربنا يخليك ويفضل بينا الحب دايمًا وتفضل منور أيامي يا حبيبي 🥹♥️♥️♥️♥️
`;


// =================================
// عرض الرسائل
// =================================

function openEnvelope() {
  const box = document.getElementById("firstMessage");
  const text = document.getElementById("firstText");

  text.textContent = firstMessage;
  box.classList.remove("hidden");

  document.getElementById("envelope").style.display = "none";

  box.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function showSecondMessage() {
  const box = document.getElementById("secondMessage");
  const text = document.getElementById("secondText");

  text.textContent = secondMessage;
  box.classList.remove("hidden");

  box.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}


// =================================
// التنقل بين الأقسام
// =================================

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}


// =================================
// نجوم متحركة في الخلفية
// =================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 55; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.textContent = "✦";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 12 + 5) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";
  star.style.animationDuration = (Math.random() * 3 + 2) + "s";

  starsContainer.appendChild(star);
}


// =================================
// العد التنازلي لبداية 2027
// =================================

function updateCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const now = Date.now();

  let difference = Math.max(0, target - now);

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

console.log("❤️ Maryam Love Website is ready!");

