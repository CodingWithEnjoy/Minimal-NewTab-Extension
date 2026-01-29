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
    const res = await fetch(`https://${decodeURIComponent(url)}`);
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
  const feeds = [{ url: "digiato.com/feed", source: "دیجیاتو" }];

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
