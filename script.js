const cards = [...document.querySelectorAll(".photo-card")];
const filterButtons = [...document.querySelectorAll(".filter")];
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxLocation = document.getElementById("lightboxLocation");
const lightboxCount = document.getElementById("lightboxCount");

let currentFilter = "all";
let visibleCards = [...cards];
let currentIndex = 0;
let previousFocus = null;

function refreshGallery() {
  const query = searchInput.value.trim().toLowerCase();

  visibleCards = cards.filter((card) => {
    const categoryMatches = currentFilter === "all" || card.dataset.category === currentFilter;
    const words = `${card.dataset.title} ${card.dataset.location} ${card.dataset.category}`.toLowerCase();
    return categoryMatches && words.includes(query);
  });

  cards.forEach((card) => { card.hidden = !visibleCards.includes(card); });
  resultCount.textContent = `SHOWING ${visibleCards.length} HAPPY MOMENT${visibleCards.length === 1 ? "" : "S"}`;
  emptyState.hidden = visibleCards.length > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    refreshGallery();
  });
});

searchInput.addEventListener("input", refreshGallery);

function displayPhoto(index) {
  if (!visibleCards.length) return;
  currentIndex = (index + visibleCards.length) % visibleCards.length;
  const card = visibleCards[currentIndex];
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.querySelector("img").alt;
  lightboxTitle.textContent = card.dataset.title;
  lightboxLocation.textContent = card.dataset.location;
  lightboxCount.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
}

function openViewer(card) {
  previousFocus = document.activeElement;
  displayPhoto(visibleCards.indexOf(card));
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeLightbox").focus();
}

function closeViewer() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lightboxImage.src = "";
  if (previousFocus) previousFocus.focus();
}

cards.forEach((card) => {
  card.querySelector(".photo-button").addEventListener("click", () => openViewer(card));
});

document.getElementById("closeLightbox").addEventListener("click", closeViewer);
document.getElementById("prevPhoto").addEventListener("click", () => displayPhoto(currentIndex - 1));
document.getElementById("nextPhoto").addEventListener("click", () => displayPhoto(currentIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeViewer();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowLeft") displayPhoto(currentIndex - 1);
  if (event.key === "ArrowRight") displayPhoto(currentIndex + 1);
});

document.getElementById("year").textContent = new Date().getFullYear();
refreshGallery();
