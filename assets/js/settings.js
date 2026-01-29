const settingsBtn = document.querySelector(".settings");

// Create modal structure with sidebar
const modalOverlay = document.createElement("div");
modalOverlay.classList.add("modal-overlay");
modalOverlay.innerHTML = `
  <div class="modal-content settings-modal">
    <button id="close-modal">×</button>
    <div class="settings-container">
      <div class="settings-sidebar">
        <button class="settings-tab active" data-tab="wallpapers">🎨 پس‌زمینه</button>
        <button class="settings-tab" data-tab="about">ℹ️ درباره</button>
      </div>
      <div class="settings-pages">
        <div class="settings-page" id="wallpapers-page">
          <h2>پس‌زمینه</h2>
          <p>پس‌زمینه را انتخاب کنید:</p>
          <div class="background-grid" id="background-grid"></div>
          <button id="load-more">بارگذاری بیشتر</button>
        </div>
        <div class="settings-page" id="about-page" style="display:none">
          <h2>🌟 درباره Nava</h2>
          <p>نسخه: <strong>2.0</strong> 🚀</p>
          <p>سلام! من <strong>Nava</strong> هستم، داشبورد شخصی شما که همیشه سر وقت هستم ⏰ و هیچ وقت قهوه نمی‌خورم ☕😎</p>
          <p>می‌تونم زمان، تاریخ، وضعیت هوا و حتی پس‌زمینه‌ی شما رو مدیریت کنم. همه چیز با ❤️ ساخته شده و هیچ راز پنهانی ندارم (حداقل تا حالا 😏)</p>
          <p>کدهای من با JavaScript، CSS و HTML پیچیده و با عشق کنار هم چیده شدن 💻✨</p>
          <p>این نسخه با نسخه‌های قبلی فرق داره: سریع‌تر، جذاب‌تر و با قابلیت انتخاب پس‌زمینه‌های بهتر 🎨</p>
          <p>وب‌سایت رسمی: <a href="https://nava.example.com" target="_blank">nava.example.com</a> 🌐</p>
          <p>نکته: هیچ رباتی در این برنامه آسیب نمی‌بینه 🤖💚</p>
          <p style="text-align:center; margin-top:20px;">💡 از Nava لذت ببرید!</p>
        </div>
      </div>
    </div>
  </div>
`;
document.body.appendChild(modalOverlay);

// Open modal
settingsBtn.addEventListener("click", () => {
  modalOverlay.style.display = "flex";
  requestAnimationFrame(() => modalOverlay.classList.add("show"));
});

// Close modal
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

// Sidebar tab switching
const tabs = modalOverlay.querySelectorAll(".settings-tab");
const pages = modalOverlay.querySelectorAll(".settings-page");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // remove active from all tabs
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.tab;
    pages.forEach(
      (p) => (p.style.display = p.id === target + "-page" ? "block" : "none")
    );
  });
});

// Wallpapers logic
const bgGrid = modalOverlay.querySelector("#background-grid");
const loadMoreBtn = modalOverlay.querySelector("#load-more");
let wallpapers = [];
let currentPage = 0;
const PAGE_SIZE = 20;
let savedBg = localStorage.getItem("backgroundImage");

if (savedBg) {
  document.body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${savedBg})`;
}

// Fetch wallpapers dynamically
async function loadWallpapers() {
  try {
    const res = await fetch("https://api.dastyar.io/cms/v2/wallpapers");
    const data = await res.json();

    if (!data.responseCode || !Array.isArray(data.data)) {
      console.error("Invalid wallpaper API response", data);
      bgGrid.innerHTML = "<p>خطا در دریافت تصاویر پس‌زمینه</p>";
      return;
    }

    wallpapers = data.data.flatMap((category) =>
      category.wallpapers.map((w) => ({
        mainImage: w.mainImage,
        thumbnail: w.thumbnail,
        title: w.name || category.title,
      }))
    );

    currentPage = 0;
    bgGrid.innerHTML = "";
    loadNextPage();
  } catch (error) {
    console.error("Error fetching wallpapers:", error);
    bgGrid.innerHTML = "<p>خطا در برقراری ارتباط با سرور</p>";
  }
}

// Load next page with staggered rendering
function loadNextPage() {
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageItems = wallpapers.slice(start, end);
  let i = 0;

  function appendNext() {
    if (i >= pageItems.length) return;

    const wp = pageItems[i];
    const img = document.createElement("img");
    img.src = wp.thumbnail || wp.mainImage;
    img.alt = wp.title;
    img.loading = "lazy";
    img.style.opacity = 0;
    img.style.transform = "scale(0.95)";
    img.style.transition = "opacity 0.3s ease, transform 0.3s ease";

    if (savedBg === wp.mainImage) img.classList.add("active");

    img.addEventListener("click", () => {
      document.body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${wp.mainImage})`;
      localStorage.setItem("backgroundImage", wp.mainImage);
      bgGrid
        .querySelectorAll("img")
        .forEach((el) => el.classList.remove("active"));
      img.classList.add("active");
    });

    bgGrid.appendChild(img);

    requestAnimationFrame(() => {
      img.style.opacity = 1;
      img.style.transform = "scale(1)";
    });

    i++;
    requestAnimationFrame(appendNext);
  }

  appendNext();
  currentPage++;
  loadMoreBtn.style.display =
    currentPage * PAGE_SIZE >= wallpapers.length ? "none" : "block";
}

loadMoreBtn.addEventListener("click", loadNextPage);

loadWallpapers();
