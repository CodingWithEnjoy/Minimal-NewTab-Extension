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
  halloweenPopup.classList.remove("show");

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

  const firstDateGregorian = jalaali.toGregorian(jy, jm, 1);
  const hijriDate = new Intl.DateTimeFormat("ar-u-ca-islamic", {
    month: "long",
    year: "numeric",
  }).format(
    new Date(
      firstDateGregorian.gy,
      firstDateGregorian.gm - 1,
      firstDateGregorian.gd
    )
  );
  const gregorianDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(
    new Date(
      firstDateGregorian.gy,
      firstDateGregorian.gm - 1,
      firstDateGregorian.gd
    )
  );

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
  datePopup.innerHTML = html;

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

let weatherData = [];

function loadWeather() {
  fetch(
    "https://api.dastyar.io/express/weather?lat=35.70290756&lng=51.34975815"
  )
    .then((res) => res.json())
    .then((data) => {
      if (!data || !data.length) return;
      weatherData = data;

      const today = data[0];
      document.getElementById(
        "weather-icon"
      ).src = `https://openweathermap.org/img/wn/${today.weather.icon}@2x.png`;
      document.getElementById("weather-temp").textContent = `${Math.round(
        today.current
      )}°C`;
    })
    .catch((err) => console.error(err));
}
loadWeather();

const weather = document.querySelector("#weather");
const weatherContainer = document.querySelector(".weather-container");
const weatherPopup = document.getElementById("weather-popup");

weather.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = weatherPopup.classList.contains("show");
  datePopup.classList.remove("show");
  popup.classList.remove("show");
  halloweenPopup.classList.remove("show");
  if (isOpen) {
    weatherPopup.classList.remove("show");
  }
  if (!isOpen) {
    weatherPopup.classList.add("show");
    renderWeatherPopup();
  }
});

function renderWeatherPopup() {
  if (!weatherData || !weatherData.length) return;

  const today = weatherData[0];
  const min = today.min,
    max = today.max,
    current = today.current;
  let percent = ((current - min) / (max - min)) * 100;
  percent = Math.max(0, Math.min(100, percent));

  const weatherEmojis = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌁",
    Haze: "🌤️",
  };

  const todayEmoji = weatherEmojis[today.weather.main] || "🌡️";

  let html = `
    <div class="today-header">
      <div>
        <div class="today-weather">
            <span>${todayEmoji}</span>
            <div>${Math.round(today.current)}°</div>
        </div>

        <span class="custom-description">
          ${today.customDescription.text} ${today.customDescription.emoji}
        </span>
      </div>

      <div class="weather-progress">
        <span>${Math.round(max)}°</span>

        <div class="weather-progress-bar">
            <div class="bar-bg"></div>
            <div class="bar-fill-dot" style="left: ${percent}%;"></div>
            <div class="dot start-dot"></div>
            <div class="dot end-dot"></div>
        </div>

        <span>${Math.round(min)}°</span>
      </div>
    </div>

    <div class="future-days">
  `;

  weatherData.forEach((day, i) => {
    if (i === 0) return;
    const emoji = weatherEmojis[day.weather.main] || "🌡️";
    html += `
      <div class="day">
        <div>
            <span>${emoji}</span>
            <span>${day.dateTitle}</span>
        </div>

        <span>${Math.round(day.min)}° / ${Math.round(day.max)}°</span>
      </div>
    `;
  });

  html += `</div>`;
  weatherPopup.innerHTML = html;
}

const time = document.querySelector("#time");
const timeContainer = document.querySelector(".time-container");
const popup = document.getElementById("time-popup");

time.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = popup.classList.contains("show");
  datePopup.classList.remove("show");
  weatherPopup.classList.remove("show");
  halloweenPopup.classList.remove("show");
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

const engineButtons = document.querySelectorAll(".search-engines .engine");
const highlight = document.querySelector(".search-engines .highlight");
let activeEngine = document.querySelector(".search-engines .engine.active");

function moveHighlight(button) {
  highlight.style.width = button.offsetWidth + "px";
  highlight.style.left = button.offsetLeft + "px";
}

moveHighlight(activeEngine);

engineButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeEngine.classList.remove("active");
    btn.classList.add("active");
    activeEngine = btn;
    moveHighlight(btn);
  });
});

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {
  const query = encodeURIComponent(searchInput.value);
  if (!query) return;

  const searchUrl = activeEngine.getAttribute("data-url") + query;
  window.open(searchUrl, "_blank");
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

async function loadTrends() {
  try {
    const res = await fetch(
      "https://api.widgetify.ir/extension/searchbox?region=IR&limit=10"
    );
    const data = await res.json();
    const trendsWrapper = document.getElementById("trends-wrapper");

    data.trends.forEach((trend) => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.textContent = trend.title;
      slide.addEventListener("click", () => {
        const query = encodeURIComponent(trend.title);
        const searchUrl = activeEngine.getAttribute("data-url") + query;
        window.open(searchUrl, "_blank");
      });
      trendsWrapper.appendChild(slide);
    });

    new Swiper(".trends-swiper", {
      slidesPerView: "auto",
      spaceBetween: 10,
      freeMode: true,
      grabCursor: true,
      mousewheel: {
        forceToAxis: true,
      },
    });
  } catch (error) {
    console.error("Error fetching trends:", error);
  }
}

loadTrends();

const settingsBtn = document.querySelector(".settings");

const modalOverlay = document.createElement("div");
modalOverlay.classList.add("modal-overlay");
modalOverlay.innerHTML = `
  <div class="modal-content">
    <h2>تنظیمات</h2>
    <p>پس‌زمینه را انتخاب کنید:</p>
    <div class="background-grid" id="background-grid"></div>
    <button id="close-modal">بستن</button>
  </div>
`;
document.body.appendChild(modalOverlay);

settingsBtn.addEventListener("click", () => {
  modalOverlay.style.display = "flex";
  requestAnimationFrame(() => {
    modalOverlay.classList.add("show");
  });
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay || e.target.id === "close-modal") {
    modalOverlay.classList.remove("show");
    modalOverlay.addEventListener(
      "transitionend",
      () => {
        if (!modalOverlay.classList.contains("show")) {
          modalOverlay.style.display = "none";
        }
      },
      { once: true }
    );
  }
});

const bgGrid = document.getElementById("background-grid");

const backgrounds = [
  "assets/bg/bg1.jpg",
  "assets/bg/bg2.jpg",
  "assets/bg/bg3.jpg",
  "assets/bg/bg4.jpg",
  "assets/bg/bg5.jpg",
];

let savedBg = localStorage.getItem("backgroundImage");
if (savedBg) {
  document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${savedBg})`;
}

backgrounds.forEach((src) => {
  const img = document.createElement("img");
  img.src = src;
  if (savedBg === src) img.classList.add("active");

  img.addEventListener("click", () => {
    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${src})`;

    localStorage.setItem("backgroundImage", src);

    document
      .querySelectorAll(".background-grid img")
      .forEach((el) => el.classList.remove("active"));
    img.classList.add("active");
  });

  bgGrid.appendChild(img);
});

const bookmarksModalOverlay = document.createElement("div");
bookmarksModalOverlay.classList.add("modal-overlay");
bookmarksModalOverlay.innerHTML = `
  <div class="modal-content">
    <h2>افزودن بوکمارک</h2>
    <label>
      نام:
      <input type="text" id="bookmark-name" />
    </label>
    <label>
      لینک لوگو:
      <input type="text" id="bookmark-logo" placeholder="URL لوگو" />
    </label>
    <label>
      لینک سایت:
      <input type="text" id="bookmark-link" placeholder="URL سایت" />
    </label>
    <button id="save-bookmark">ذخیره</button>
    <button id="close-bookmark-modal">بستن</button>
  </div>
`;
document.body.appendChild(bookmarksModalOverlay);

const bookmarksGrid = document.getElementById("bookmarks-grid");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

function renderBookmarks() {
  bookmarksGrid.innerHTML = "";

  const addTile = document.createElement("div");
  addTile.className = "bookmark-tile add-tile";
  addTile.innerHTML = `<img src="assets/icons/plus-square.svg" alt="" />`;
  addTile.addEventListener("click", () => {
    bookmarksModalOverlay.style.display = "flex";
    requestAnimationFrame(() => bookmarksModalOverlay.classList.add("show"));
  });
  bookmarksGrid.appendChild(addTile);

  bookmarks.forEach((bm, index) => {
    const tile = document.createElement("div");
    tile.className = "bookmark-tile";
    tile.innerHTML = `
      <img src="${bm.logo}" alt="${bm.name}" />
      <span>${bm.name}</span>
      <div class="delete-x">×</div>
    `;

    tile.addEventListener("click", (e) => {
      if (!e.target.classList.contains("delete-x")) {
        window.location.href = bm.link;
      }
    });

    const deleteBtn = tile.querySelector(".delete-x");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteIndex = index;
      deleteModalOverlay.style.display = "flex";
      requestAnimationFrame(() => deleteModalOverlay.classList.add("show"));
    });

    bookmarksGrid.appendChild(tile);
  });
}

renderBookmarks();

document.getElementById("save-bookmark").addEventListener("click", () => {
  const name = document.getElementById("bookmark-name").value.trim();
  const logo = document.getElementById("bookmark-logo").value.trim();
  const link = document.getElementById("bookmark-link").value.trim();

  if (!name || !logo || !link) return alert("همه فیلدها را پر کنید!");

  bookmarks.push({ name, logo, link });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  bookmarksModalOverlay.classList.remove("show");
  bookmarksModalOverlay.addEventListener(
    "transitionend",
    () => {
      bookmarksModalOverlay.style.display = "none";
    },
    { once: true }
  );
  document.getElementById("bookmark-name").value = "";
  document.getElementById("bookmark-logo").value = "";
  document.getElementById("bookmark-link").value = "";

  renderBookmarks();
});

document
  .getElementById("close-bookmark-modal")
  .addEventListener("click", () => {
    bookmarksModalOverlay.classList.remove("show");
    bookmarksModalOverlay.addEventListener(
      "transitionend",
      () => {
        bookmarksModalOverlay.style.display = "none";
      },
      { once: true }
    );
  });

const deleteModalOverlay = document.createElement("div");
deleteModalOverlay.classList.add("modal-overlay");
deleteModalOverlay.innerHTML = `
  <div class="modal-content">
    <h2>آیا مطمئن هستید؟</h2>
    <button id="confirm-delete">بله</button>
    <button id="cancel-delete">خیر</button>
  </div>
`;
document.body.appendChild(deleteModalOverlay);

let deleteIndex = null;

document.getElementById("confirm-delete").addEventListener("click", () => {
  if (deleteIndex !== null) {
    bookmarks.splice(deleteIndex, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    renderBookmarks();
    deleteIndex = null;
  }
  closeDeleteModal();
});

document.getElementById("cancel-delete").addEventListener("click", () => {
  closeDeleteModal();
});

function closeDeleteModal() {
  deleteModalOverlay.classList.remove("show");
  deleteModalOverlay.addEventListener(
    "transitionend",
    () => {
      deleteModalOverlay.style.display = "none";
    },
    { once: true }
  );
}

const searchPopup = document.getElementById("search-popup");
const searchInputBox = document.getElementById("search-input");

searchInputBox.addEventListener("focus", () => {
  searchPopup.classList.add("show");
});

document.addEventListener("click", (e) => {
  if (!document.querySelector(".search-container").contains(e.target)) {
    searchPopup.classList.remove("show");
  }
});

async function fetchRSS(url, source) {
  try {
    const res = await fetch(
      `https://corsproxy.io/?url=${encodeURIComponent(url)}`
    );
    const text = await res.text();
    const parser = new DOMParser();
    const xml = parser.parseFromString(text, "text/xml");

    return Array.from(xml.querySelectorAll("item")).map((item) => {
      const title = item.querySelector("title")?.textContent || "";
      const link = item.querySelector("link")?.textContent || "#";

      // ✅ Fix date parsing
      const pubDateRaw = item.querySelector("pubDate")?.textContent || "";
      const pubDate = pubDateRaw
        ? new Date(pubDateRaw.replace(" +0000", " GMT"))
        : new Date();

      // ✅ Multiple image fallbacks
      const image =
        item.querySelector("enclosure")?.getAttribute("url") ||
        item.querySelector("media\\:content")?.getAttribute("url") ||
        item.querySelector("media\\:thumbnail")?.getAttribute("url") ||
        item.querySelector("image > url")?.textContent ||
        item
          .querySelector("content\\:encoded")
          ?.textContent.match(/<img.*?src="(.*?)"/)?.[1] ||
        "";

      return { title, link, pubDate, image, source };
    });
  } catch (err) {
    console.error("RSS fetch error", err);
    return [];
  }
}

async function loadRSSFeeds() {
  const feeds = [
    { url: "https://digiato.com/feed", source: "Digiato" },
    { url: "https://vigiato.net/feed", source: "Vigiato" },
  ];

  let allItems = [];
  for (const feed of feeds) {
    const items = await fetchRSS(feed.url, feed.source);
    allItems = allItems.concat(items);
  }

  allItems.sort((a, b) => b.pubDate - a.pubDate);

  const rssContainer = document.getElementById("rss-feed");
  rssContainer.innerHTML = "";

  allItems.slice(0, 30).forEach((item) => {
    const div = document.createElement("div");
    div.className = "rss-item";
    div.innerHTML = `
      <a href="${item.link}" target="_blank">
        ${item.image ? `<img src="${item.image}" alt="">` : ""}
        <div>
          <h4>${item.title}</h4>
          <small>${item.source} - ${item.pubDate.toLocaleDateString(
      "fa-IR"
    )}</small>
        </div>
      </a>
    `;
    rssContainer.appendChild(div);
  });
}

loadRSSFeeds();

const halloweenCountdown = document.getElementById("halloween-countdown");
const halloweenPopup = document.getElementById("halloween-popup");
const halloweenClose = document.getElementById("close-halloween");

function updateHalloweenCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  let halloween = new Date(year, 9, 31, 0, 0, 0); // October 31
  if (now > halloween) halloween = new Date(year + 1, 9, 31, 0, 0, 0);

  const diff = halloween - now;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);

  halloweenCountdown.textContent = `🎃 ${d} روز و ${h} ساعت`;
}

setInterval(updateHalloweenCountdown, 1000);
updateHalloweenCountdown();

halloweenCountdown.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = halloweenPopup.classList.contains("show");

  popup.classList.remove("show");
  datePopup.classList.remove("show");
  weatherPopup.classList.remove("show");

  halloweenPopup.classList.toggle("show", !isOpen);
});

document.addEventListener("click", (e) => {
  if (!halloweenPopup.contains(e.target) && e.target !== halloweenCountdown) {
    halloweenPopup.classList.remove("show");
  }
});
