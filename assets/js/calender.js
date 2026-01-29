function updateTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  document.getElementById("time").textContent = `${hours}:${minutes}`;
}
setInterval(updateTime, 1000);
updateTime();

function updateDate() {
  const today = new Date();
  const days = [
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنجشنبه",
    "جمعه",
    "شنبه",
  ];
  const jDate = jalaali.toJalaali(today);
  const dayOfWeek = days[today.getDay()];
  const day = jDate.jd;
  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  const month = months[jDate.jm - 1];
  document.getElementById(
    "date"
  ).innerHTML = `${dayOfWeek} <span><p>${day}</p> <p>${month}</p></span>`;
}
updateDate();

const datebtn = document.querySelector("#date");
const dateContainer = document.querySelector(".date-container");
const datePopup = document.querySelector(".date-popup");

let currentJMonth = null;
let currentJYear = null;

datebtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = datePopup.classList.contains("show");

  weatherPopup.classList.remove("show");
  popup.classList.remove("show");
  eventsPopup.classList.remove("show");

  if (isOpen) {
    datePopup.classList.remove("show");
  }

  if (!isOpen) {
    datePopup.classList.add("show");
    const today = new Date();
    const jDate = jalaali.toJalaali(today);
    currentJMonth = currentJMonth || jDate.jm;
    currentJYear = currentJYear || jDate.jy;
    renderCalendar(currentJYear, currentJMonth);
  }
});

function renderCalendar(jy, jm) {
  const daysOfWeek = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  const daysInMonth = jalaali.jalaaliMonthLength(jy, jm);

  function jalaliWeekday(jy, jm, jd) {
    const g = jalaali.toGregorian(jy, jm, jd);
    const date = new Date(g.gy, g.gm - 1, g.gd);
    let weekday = date.getDay();
    weekday = (weekday + 1) % 7;
    return weekday;
  }

  const firstDayOfWeek = jalaliWeekday(jy, jm, 1);

  // Get "today" in Gregorian
  const today = new Date();

  // Hijri month for today
  const hijriDate = new Intl.DateTimeFormat("ar-u-ca-islamic", {
    month: "long",
    year: "numeric",
  }).format(today);

  // Gregorian month for today
  const gregorianDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(today);

  // 🧩 Preserve today-events before re-render
  const existingEvents = datePopup.querySelector(".today-events");
  const savedEventsHTML = existingEvents ? existingEvents.outerHTML : "";

  let html = `
    <div class="month-header">
      <button id="prev-month"><img src="assets/icons/right.svg" alt="" /></button>
      <span>${months[jm - 1]} ${jy}</span>
      <button id="next-month"><img src="assets/icons/left.svg" alt="" /></button>
    </div>
    <div class="dates">
      ${hijriDate} | ${gregorianDate}
    </div>
    <div class="calendar-grid">
      ${daysOfWeek.map((d) => `<div><strong>${d}</strong></div>`).join("")}
  `;

  for (let i = 0; i < firstDayOfWeek; i++) html += `<div></div>`;

  const todayJ = jalaali.toJalaali(new Date());
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === todayJ.jd && jm === todayJ.jm && jy === todayJ.jy;
    html += `<div class="${isToday ? "today" : ""}">${d}</div>`;
  }

  html += `</div>`;

  // 🧩 Re-attach today-events content
  html += savedEventsHTML;

  datePopup.innerHTML = html;

  // re-bind navigation buttons
  document.getElementById("prev-month").onclick = () => {
    currentJMonth--;
    if (currentJMonth < 1) {
      currentJMonth = 12;
      currentJYear--;
    }
    renderCalendar(currentJYear, currentJMonth);
  };

  document.getElementById("next-month").onclick = () => {
    currentJMonth++;
    if (currentJMonth > 12) {
      currentJMonth = 1;
      currentJYear++;
    }
    renderCalendar(currentJYear, currentJMonth);
  };
}
