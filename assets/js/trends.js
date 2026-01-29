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

// function loadTrends() {
//   const data = {
//     trends: [
//       {
//         title: "آپارات",
//         url: "https://www.aparat.com",
//         favicon: "https://www.aparat.com/clover/aparat/favicon.ico",
//       },
//       {
//         title: "ویرگول",
//         url: "https://virgool.io",
//         favicon: "https://static.virgool.io/images/favicon.png",
//       },
//       {
//         title: "بیپ تونز",
//         url: "https://beeptunes.com/",
//         favicon: "https://beeptunes.com/img/link-images/32x32.png",
//       },
//       {
//         title: "دیجیاتو",
//         url: "https://digiato.com/",
//         favicon:
//           "https://static.digiato.com/digiato/2022/07/DigiatoVectorLogo-80x80.png",
//       },
//       {
//         title: "ویجیاتو",
//         url: "https://vigiato.net/",
//         favicon:
//           "https://vigiato.net/wp-content/uploads/2019/01/cropped-logo-512-512-300x300.png",
//       },
//       {
//         title: "بله",
//         url: "https://web.bale.ai/",
//         favicon: "https://bale.ai/favicon.ico",
//       },
//       {
//         title: "مهر نیوز",
//         url: "https://www.mehrnews.com/",
//         favicon:
//           "https://www.mehrnews.com/resources/theme/mehrnews/img/favicon.ico",
//       },
//       {
//         title: "فارس نیوز",
//         url: "https://farsnews.ir/",
//         favicon: "https://farsnews.ir/img/favicon.png",
//       },
//       {
//         title: "فیلیمو",
//         url: "https://www.filimo.com/",
//         favicon: "https://www.filimo.com/asparagus/favicon.ico",
//       },
//       {
//         title: "اسنپ فود",
//         url: "https://snappfood.ir/",
//         favicon:
//           "https://cdn.snappfood.ir/pwa/assets/public/favicon/favicon-32.png",
//       },
//     ],
//   };

//   const trendsWrapper = document.getElementById("trends-wrapper");
//   if (!trendsWrapper) return;

//   trendsWrapper.textContent = "";

//   data.trends.forEach((trend) => {
//     const a = document.createElement("a");
//     a.className = "swiper-slide";
//     a.href = trend.url;
//     a.target = "_blank";
//     a.rel = "noopener noreferrer";

//     const img = document.createElement("img");
//     img.src = trend.favicon;
//     img.alt = "";
//     img.width = 18;
//     img.height = 18;
//     img.loading = "lazy";
//     img.style.cssText = "margin-left: 8px;  vertical-align: middle;";

//     img.onerror = () => img.remove();

//     const span = document.createElement("span");
//     span.textContent = trend.title;
//     span.style.verticalAlign = "middle";

//     a.appendChild(img);
//     a.appendChild(span);

//     trendsWrapper.appendChild(a);
//   });

//   new Swiper(".trends-swiper", {
//     slidesPerView: "auto",
//     spaceBetween: 10,
//     freeMode: true,
//     grabCursor: true,
//     mousewheel: { forceToAxis: true },
//   });
// }

// loadTrends();
