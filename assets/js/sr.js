const sr = ScrollReveal({
  distance: "40px",
  duration: 800,
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  opacity: 0,
  reset: false,
});

sr.reveal("header", {
  origin: "bottom",
  delay: 100,
});

sr.reveal(".search-container", {
  origin: "bottom",
  delay: 300,
});

sr.reveal(".trends-container", {
  origin: "bottom",
  delay: 600,
});

sr.reveal(".bookmarks-container", {
  origin: "bottom",
  delay: 900,
});
