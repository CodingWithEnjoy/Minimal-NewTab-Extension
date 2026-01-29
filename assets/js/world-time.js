const time = document.querySelector("#time");
const timeContainer = document.querySelector(".time-container");
const popup = document.getElementById("time-popup");

time.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = popup.classList.contains("show");
  datePopup.classList.remove("show");
  weatherPopup.classList.remove("show");
  eventsPopup.classList.remove("show");
  if (isOpen) {
    popup.classList.remove("show");
  }
  if (!isOpen) {
    popup.classList.add("show");
    updateWorldTimes();
  }
});

function updateWorldTimes() {
  const now = new Date();

  const tz = {
    "time-tehran": "Asia/Tehran",
    "time-paris": "Europe/Paris",
    "time-vancouver": "America/Vancouver",
    "time-newyork": "America/New_York",
    "time-london": "Europe/London",
  };

  for (const id in tz) {
    const d = new Date(now.toLocaleString("en-US", { timeZone: tz[id] }));
    document.getElementById(id).textContent =
      d.getHours().toString().padStart(2, "0") +
      ":" +
      d.getMinutes().toString().padStart(2, "0");
  }
}
