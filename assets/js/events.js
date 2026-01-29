const eventsBtn = document.getElementById("events-btn");
const eventsPopup = document.getElementById("events-popup");

eventsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = eventsPopup.classList.contains("show");

  datePopup.classList.remove("show");
  weatherPopup.classList.remove("show");
  popup.classList.remove("show");

  if (isOpen) {
    eventsPopup.classList.remove("show");
  } else {
    eventsPopup.classList.add("show");
  }
});

const eventsList = document.getElementById("events-list");

const baseEvents = [
  { name: "🎃 هالووین", month: 9, day: 31, class: "event-halloween" },
  { name: "🎄 کریسمس", month: 11, day: 25, class: "event-christmas" },
  { name: "🎉 شب یلدا", month: 11, day: 20, class: "event-yalda" },
  { name: "🌸 نوروز", month: 2, day: 20, class: "event-nowruz" },
  { name: "🔥 چهارشنبه‌سوری", month: 2, day: 13, class: "event-chaharshanbe" },
  // { name: "💘 ولنتاین", month: 1, day: 14, class: "event-valentine" },
];

function getNextDate(month, day) {
  const now = new Date();
  let date = new Date(now.getFullYear(), month, day);
  if (date < now) date = new Date(now.getFullYear() + 1, month, day);
  return date;
}

function getTimeRemaining(targetDate) {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) return "🎊 فرا رسیده!";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return `${days} روز`;
}

function renderCountdowns() {
  const now = new Date();
  const upcomingEvents = baseEvents.map((e) => ({
    ...e,
    date: getNextDate(e.month, e.day),
  }));

  // Sort by soonest date
  upcomingEvents.sort((a, b) => a.date - b.date);

  // Render event list
  eventsList.innerHTML = "";
  upcomingEvents.forEach((event) => {
    const li = document.createElement("li");
    li.classList.add(event.class);
    li.innerHTML = `${event.name}<span>${getTimeRemaining(event.date)}</span>`;
    eventsList.appendChild(li);
  });

  // 🎨 Change button background to nearest event’s theme
  const nextEvent = upcomingEvents[0];
  eventsBtn.classList.remove(
    "btn-halloween",
    "btn-christmas",
    "btn-yalda",
    "btn-nowruz",
    "btn-chaharshanbe",
    "btn-valentine"
  );

  switch (nextEvent.class) {
    case "event-halloween":
      eventsBtn.classList.add("btn-halloween");
      break;
    case "event-christmas":
      eventsBtn.classList.add("btn-christmas");
      break;
    case "event-yalda":
      eventsBtn.classList.add("btn-yalda");
      break;
    case "event-nowruz":
      eventsBtn.classList.add("btn-nowruz");
      break;
    case "event-chaharshanbe":
      eventsBtn.classList.add("btn-chaharshanbe");
      break;
    case "event-valentine":
      eventsBtn.classList.add("btn-valentine");
      break;
  }
}

renderCountdowns();
