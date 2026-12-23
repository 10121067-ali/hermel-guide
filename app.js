const body = document.body;
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const search = document.getElementById("placeSearch");
const chips = document.querySelectorAll(".chip");
const places = document.querySelectorAll("#city .place");

function setLang(lang) {
  body.classList.toggle("lang-ar", lang === "ar");
  body.classList.toggle("lang-en", lang === "en");
  body.dir = lang === "ar" ? "rtl" : "ltr";
  body.lang = lang;
  langBtn.textContent = lang === "ar" ? "English" : "العربية";
  search.placeholder = lang === "ar" ? "ابحث: صيدلية، مطعم، سوق، هاتف..." : "Search: pharmacy, restaurant, market, phone...";
  localStorage.setItem("hermel-lang", lang);
}

langBtn.addEventListener("click", () => {
  setLang(body.classList.contains("lang-ar") ? "en" : "ar");
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

let activeFilter = "all";

function applyFilters() {
  const q = (search.value || "").trim().toLowerCase();
  places.forEach((place) => {
    const hay = `${place.dataset.search} ${place.innerText}`.toLowerCase();
    const catOk = activeFilter === "all" || place.dataset.cat === activeFilter;
    const textOk = !q || hay.includes(q);
    place.style.display = catOk && textOk ? "" : "none";
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    applyFilters();
  });
});

search.addEventListener("input", applyFilters);

setLang(localStorage.getItem("hermel-lang") || "ar");
