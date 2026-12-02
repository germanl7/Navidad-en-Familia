const gallery = document.getElementById("gallery");
const carousel = document.getElementById("carousel");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxMessage = document.getElementById("lightboxMessage");
const photoCounter = document.getElementById("photoCounter");

let currentPhoto = 0;

const photos = [["img/foto1.png.jpeg","Que nunca falten motivos para sonreír y agradecer por la vida."],["img/foto2.png.jpeg","La Navidad es más hermosa cuando se comparte con quienes amamos."],["img/foto3.png.jpeg","Que la unión y el cariño hagan de cada instante un recuerdo inolvidable."],["img/foto4.png.png","Que la alegría de estas fechas ilumine cada rincón de nuestro hogar."],["img/foto5.png.png","Una familia unida es el regalo más bonito de la Navidad."],["img/foto6.png.jpeg","Que cada estrella nos recuerde que siempre hay esperanza."],["img/foto7.png.jpeg","Los recuerdos más especiales se construyen con amor."],["img/foto8.png.jpeg","Que nunca se apague la luz de la felicidad en nuestro hogar."],["img/foto9.png.jpeg","La magia está en disfrutar juntos de las pequeñas cosas."],["img/foto10.png.png","Cada sonrisa hace que esta Navidad sea todavía más especial."],["img/foto11.png.jpeg","Que la paz y el amor sean nuestros mejores compañeros."],["img/foto12.png.jpeg","Hay momentos que pasan y recuerdos que viven para siempre."],["img/foto13.png.jpeg","La felicidad se multiplica cuando tenemos con quién compartirla."],["img/foto14.png.jpeg","Que la ilusión de la Navidad permanezca viva en nuestros corazones."],["img/foto15.png.jpeg","El amor convierte cualquier lugar en el hogar más hermoso."],["img/foto16.png.png","Que cada abrazo sea una promesa de cariño y unión."],["img/foto17.png.png","La Navidad nos enseña que estar juntos es una bendición."],["img/foto18.png.png","Que los buenos deseos se conviertan en momentos inolvidables."],["img/foto19.png.png","Nuestro hogar brilla más cuando está lleno de amor."],["img/foto20.png.png","Que nunca nos falten sueños, esperanza y razones para celebrar."],["img/foto21.png.png","La magia de la Navidad vive aquí, en cada recuerdo y en cada corazón."]].map(([image, message]) => ({ image, message }));

// Primeras 8 fotografías: carrusel 3D.
photos.slice(0, 8).forEach((photo, index) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "carousel-card";
  card.style.setProperty("--angle", `${index * 45}deg`);
  card.setAttribute("aria-label", `Abrir recuerdo ${index + 1}`);
  card.addEventListener("click", () => openPhoto(index));

  const img = document.createElement("img");
  img.src = photo.image;
  img.alt = `Recuerdo navideño ${index + 1}`;
  img.loading = "lazy";

  const number = document.createElement("p");
  number.className = "carousel-number";
  number.textContent = `✨ Recuerdo ${index + 1} ✨`;

  const message = document.createElement("span");
  message.className = "carousel-message";
  message.textContent = photo.message;

  card.append(img, number, message);
  carousel.appendChild(card);
});

// Fotografías 9 a 17: nuevo carrusel horizontal con desplazamiento y ajuste por tarjeta.
const memoryCarousel = document.getElementById("memoryCarousel");
const memoryDots = document.getElementById("memoryCarouselDots");
const memoryPrev = document.getElementById("memoryPrev");
const memoryNext = document.getElementById("memoryNext");
const memoryCards = [];

photos.slice(8, 17).forEach((photo, offset) => {
  const index = offset + 8;
  const card = document.createElement("article");
  card.className = "memory-carousel-card";

  const title = document.createElement("h4");
  title.textContent = `✨ Recuerdo ${index + 1} ✨`;

  const img = document.createElement("img");
  img.className = "memory-carousel-image";
  img.src = photo.image;
  img.alt = `Recuerdo navideño ${index + 1}`;
  img.loading = "lazy";
  img.addEventListener("click", () => openPhoto(index));

  const message = document.createElement("p");
  message.textContent = photo.message;

  card.append(title, img, message);
  memoryCarousel.appendChild(card);
  memoryCards.push(card);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "memory-dot";
  dot.setAttribute("aria-label", `Mostrar recuerdo ${index + 1}`);
  dot.addEventListener("click", () => {
    const cardRect = card.getBoundingClientRect();
    const trackRect = memoryCarousel.getBoundingClientRect();
    const targetLeft = memoryCarousel.scrollLeft
      + (cardRect.left - trackRect.left)
      - (memoryCarousel.clientWidth - cardRect.width) / 2;
    memoryCarousel.scrollTo({ left: targetLeft, behavior: "smooth" });
  });
  memoryDots.appendChild(dot);
});

const memoryDotButtons = Array.from(memoryDots.querySelectorAll(".memory-dot"));

function updateMemoryCarouselControls() {
  if (!memoryCarousel || !memoryCards.length) return;

  const trackRect = memoryCarousel.getBoundingClientRect();
  const trackCenter = trackRect.left + trackRect.width / 2;
  let closestIndex = 0;
  let closestDistance = Infinity;

  memoryCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(center - trackCenter);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  memoryDotButtons.forEach((dot, index) => {
    const active = index === closestIndex;
    dot.classList.toggle("active", active);
    if (active) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });

  memoryPrev.disabled = memoryCarousel.scrollLeft <= 3;
  memoryNext.disabled = memoryCarousel.scrollLeft + memoryCarousel.clientWidth >= memoryCarousel.scrollWidth - 3;
}

function moveMemoryCarousel(direction) {
  const card = memoryCards[0];
  if (!card) return;
  const styles = window.getComputedStyle(memoryCarousel);
  const gap = parseFloat(styles.columnGap || styles.gap) || 0;
  const distance = card.getBoundingClientRect().width + gap;
  memoryCarousel.scrollBy({ left: direction * distance, behavior: "smooth" });
}

memoryPrev.addEventListener("click", () => moveMemoryCarousel(-1));
memoryNext.addEventListener("click", () => moveMemoryCarousel(1));

let memoryScrollTicking = false;
memoryCarousel.addEventListener("scroll", () => {
  if (!memoryScrollTicking) {
    window.requestAnimationFrame(() => {
      updateMemoryCarouselControls();
      memoryScrollTicking = false;
    });
    memoryScrollTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", updateMemoryCarouselControls);
updateMemoryCarouselControls();

// Fotografías 18 a 21: últimos recuerdos de la galería.
photos.slice(17).forEach((photo, offset) => {
  const index = offset + 17;
  const card = document.createElement("article");
  card.className = "photo-card";

  const img = document.createElement("img");
  img.src = photo.image;
  img.alt = `Recuerdo navideño ${index + 1}`;
  img.loading = "lazy";
  img.addEventListener("click", () => openPhoto(index));

  const number = document.createElement("p");
  number.className = "photo-number";
  number.textContent = `✨ Recuerdo ${index + 1} ✨`;

  const message = document.createElement("p");
  message.className = "photo-message";
  message.textContent = photo.message;

  card.append(img, number, message);
  gallery.appendChild(card);
});

// Animación de aparición de las tarjetas inferiores.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".photo-card").forEach((card) => observer.observe(card));
} else {
  document.querySelectorAll(".photo-card").forEach((card) => card.classList.add("visible"));
}

function openPhoto(index) {
  currentPhoto = index;
  updatePhoto();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function updatePhoto() {
  const photo = photos[currentPhoto];
  lightboxImage.src = photo.image;
  lightboxImage.alt = `Recuerdo navideño ${currentPhoto + 1}`;
  lightboxMessage.textContent = photo.message;
  photoCounter.textContent = `${currentPhoto + 1} de ${photos.length}`;
}

function closePhoto() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("closeLightbox").addEventListener("click", closePhoto);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closePhoto();
});

document.getElementById("prevPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  updatePhoto();
});
document.getElementById("nextPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto + 1) % photos.length;
  updatePhoto();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closePhoto();
  if (event.key === "ArrowRight") {
    currentPhoto = (currentPhoto + 1) % photos.length;
    updatePhoto();
  }
  if (event.key === "ArrowLeft") {
    currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
    updatePhoto();
  }
});

// Nieve animada.
const snow = document.getElementById("snow");
for (let i = 0; i < 45; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = "❄";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 14}px`;
  flake.style.animationDuration = `${8 + Math.random() * 14}s`;
  flake.style.animationDelay = `${Math.random() * 12}s`;
  snow.appendChild(flake);
}

// Música navideña.
const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "🔇 Pausar música";
    } catch (error) {
      musicButton.textContent = "⚠️ No se pudo reproducir";
    }
  } else {
    music.pause();
    musicButton.textContent = "🎵 Activar música";
  }
});
