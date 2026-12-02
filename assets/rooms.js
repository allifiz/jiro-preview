const gallery = document.querySelector(".gallery-dialog");
const galleryTitle = gallery.querySelector("h2");
const galleryImage = gallery.querySelector("img");
const galleryCount = gallery.querySelector("output");
const photosPerRoom = 3;

let coverUrl;
let photoIndex;

function showPhoto() {
  galleryImage.src = coverUrl.replace(/-1\.webp$/, `-${photoIndex}.webp`);
  galleryImage.alt = `${galleryTitle.textContent} at JIRO Hotel, photo ${photoIndex}`;
  galleryCount.value = `${photoIndex} / ${photosPerRoom}`;
}

function advancePhoto(step) {
  photoIndex = (photoIndex - 1 + step + photosPerRoom) % photosPerRoom + 1;
  showPhoto();
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.hidden = false;
  button.addEventListener("click", () => {
    const room = button.closest(".room");
    coverUrl = room.querySelector("img").src;
    galleryTitle.textContent = room.querySelector("h2").textContent;
    photoIndex = 1;
    showPhoto();
    gallery.showModal();
  });
});

gallery.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => advancePhoto(Number(button.dataset.step)));
});

gallery.addEventListener("keydown", (event) => {
  const steps = { ArrowLeft: -1, ArrowRight: 1 };
  const step = steps[event.key];
  if (step) {
    event.preventDefault();
    advancePhoto(step);
  }
});
