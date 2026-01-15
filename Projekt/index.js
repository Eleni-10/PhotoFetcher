const gallery = document.getElementById("gallery");
const fetchBtn = document.getElementById("fetchBtn");
const moreBtn = document.getElementById("moreBtn");
const grayscaleToggle = document.getElementById("grayscaleToggle");

let photoCount = 4;
const savedGrayscale = localStorage.getItem("grayscale") === "true";

grayscaleToggle.checked = savedGrayscale;

function showSkeleton(count) {
  for (let i = 0; i < count; i++) {
    const div = document.createElement("div");
    div.className = "skeleton";
    gallery.appendChild(div);
  }
}

function fetchPhotos(count, reset = false) {
  if (reset) gallery.innerHTML = "";

  showSkeleton(count);

  setTimeout(() => {
    document.querySelectorAll(".skeleton").forEach(s => s.remove());

    for (let i = 0; i < count; i++) {
      const id = Math.floor(Math.random() * 1000);
      const card = document.createElement("div");
      card.className = "photo-card";

      card.innerHTML = `
        <img src="https://picsum.photos/id/${id}/400/300" />
        <div class="photo-info">
          <strong>Random Author</strong><br>
          https://picsum.photos/id/${id}
        </div>
      `;

      gallery.appendChild(card);
    }

    applyGrayscale();
  }, 800);
}

function applyGrayscale() {
  gallery.classList.toggle("grayscale", grayscaleToggle.checked);
  localStorage.setItem("grayscale", grayscaleToggle.checked);
}

fetchPhotos(4, true);

fetchBtn.addEventListener("click", () => {
  photoCount = 4;
  fetchPhotos(4, true);
});

moreBtn.addEventListener("click", () => {
  fetchPhotos(4);
  photoCount += 4;
});

grayscaleToggle.addEventListener("change", applyGrayscale);
