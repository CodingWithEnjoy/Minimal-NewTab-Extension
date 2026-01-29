const bookmarksModalOverlay = document.createElement("div");
bookmarksModalOverlay.classList.add("modal-overlay");
bookmarksModalOverlay.innerHTML = `
  <div class="modal-content">
    <h2>افزودن بوکمارک</h2>
    <input type="text" id="bookmark-name" placeholder="نام بوکمارک" />
    <input type="text" id="bookmark-logo" placeholder="لینک لوگو" />
    <input type="text" id="bookmark-link" placeholder="لینک سایت" />
    <button id="save-bookmark">ذخیره</button>
    <button id="close-bookmark-modal">بستن</button>
  </div>
`;
document.body.appendChild(bookmarksModalOverlay);

const bookmarksGrid = document.getElementById("bookmarks-grid");

let userBookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
let bookmarks = [...userBookmarks];

async function loadBookmarksJSON() {
  try {
    const res = await fetch("/data/bookmarks.json");
    if (!res.ok) throw new Error("Cannot load bookmarks.json");
    const jsonBookmarks = await res.json();
    bookmarks = [
      ...jsonBookmarks,
      ...userBookmarks.filter(
        (b) => !jsonBookmarks.some((jb) => jb.link === b.link)
      ),
    ];
    renderBookmarks();
  } catch {
    bookmarks = [...userBookmarks];
    renderBookmarks();
  }
}

loadBookmarksJSON();

const dbRequest = indexedDB.open("BookmarksDB", 1);

dbRequest.onupgradeneeded = (event) => {
  const db = event.target.result;
  db.createObjectStore("bookmarks", { keyPath: "link" });
};

dbRequest.onsuccess = (event) => {
  const db = event.target.result;
};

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

  const newBookmark = { name, logo, link };
  userBookmarks.push(newBookmark);
  localStorage.setItem("bookmarks", JSON.stringify(userBookmarks));

  bookmarks.push(newBookmark);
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
    const bmToDelete = bookmarks[deleteIndex];
    userBookmarks = userBookmarks.filter((b) => b.link !== bmToDelete.link);
    localStorage.setItem("bookmarks", JSON.stringify(userBookmarks));
    bookmarks.splice(deleteIndex, 1);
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
