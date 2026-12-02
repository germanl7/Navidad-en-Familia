const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxMessage = document.getElementById("lightboxMessage");
const photoCounter = document.getElementById("photoCounter");

let currentPhoto = 0;

// ==========================================
// 21 FOTOGRAFÍAS CON MENSAJES NAVIDEÑOS
// TODAS LAS IMÁGENES EN FORMATO PNG
// ==========================================

const photos = [
  {
    image: "img/foto1.png.jpeg",
    message: "Que nunca falten motivos para sonreír y agradecer por la vida.",
  },
  {
    image: "img/foto2.png.jpeg",
    message: "La Navidad es más hermosa cuando se comparte con quienes amamos.",
  },
  {
    image: "img/foto3.png.jpeg",
    message: "Que la unión y el cariño hagan de cada instante un recuerdo inolvidable.",
  },
  {
    image: "img/foto4.png.png",
    message:
      "Que la alegría de estas fechas ilumine cada rincón de nuestro hogar.",
  },
  {
    image: "img/foto5.png.png",
    message: "Una familia unida es el regalo más bonito de la Navidad.",
  },
  {
    image: "img/foto6.png.jpeg",
    message: "Que cada estrella nos recuerde que siempre hay esperanza.",
  },
  {
    image: "img/foto7.png.jpeg",
    message: "Los recuerdos más especiales se construyen con amor.",
  },
  {
    image: "img/foto8.png.jpeg",
    message: "Que nunca se apague la luz de la felicidad en nuestro hogar.",
  },
  {
    image: "img/foto9.png.jpeg",
    message: "La magia está en disfrutar juntos de las pequeñas cosas.",
  },
  {
    image: "img/foto10.png.png",
    message: "Cada sonrisa hace que esta Navidad sea todavía más especial.",
  },
  {
    image: "img/foto11.png.jpeg",
    message: "Que la paz y el amor sean nuestros mejores compañeros.",
  },
  {
    image: "img/foto12.png.jpeg",
    message: "Hay momentos que pasan y recuerdos que viven para siempre.",
  },
  {
    image: "img/foto13.png.jpeg",
    message: "La felicidad se multiplica cuando tenemos con quién compartirla.",
  },
  {
    image: "img/foto14.png.jpeg",
    message:
      "Que la ilusión de la Navidad permanezca viva en nuestros corazones.",
  },
  {
    image: "img/foto15.png.jpeg",
    message: "El amor convierte cualquier lugar en el hogar más hermoso.",
  },
  {
    image: "img/foto16.png.png",
    message: "Que cada abrazo sea una promesa de cariño y unión.",
  },
  {
    image: "img/foto17.png.png",
    message: "La Navidad nos enseña que estar juntos es una bendición.",
  },
  {
    image: "img/foto18.png.png",
    message: "Que los buenos deseos se conviertan en momentos inolvidables.",
  },
  {
    image: "img/foto19.png.png",
    message: "Nuestro hogar brilla más cuando está lleno de amor.",
  },
  {
    image: "img/foto20.png.png",
    message: "Que nunca nos falten sueños, esperanza y razones para celebrar.",
  },
  {
    image: "img/foto21.png.png",
    message:
      "La magia de la Navidad vive aquí, en cada recuerdo y en cada corazón.",
  },
];

// ==========================================
// CREAR GALERÍA
// ==========================================

photos.forEach((photo, index) => {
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

  card.appendChild(img);
  card.appendChild(number);
  card.appendChild(message);

  gallery.appendChild(card);
});

// ==========================================
// ANIMACIÓN DE APARICIÓN
// ==========================================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".photo-card").forEach((card) => {
  observer.observe(card);
});

// ==========================================
// ABRIR FOTOGRAFÍA
// ==========================================

function openPhoto(index) {
  currentPhoto = index;
  updatePhoto();

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

// ==========================================
// ACTUALIZAR FOTOGRAFÍA Y MENSAJE
// ==========================================

function updatePhoto() {
  const photo = photos[currentPhoto];

  lightboxImage.src = photo.image;
  lightboxImage.alt = `Recuerdo navideño ${currentPhoto + 1}`;

  lightboxMessage.textContent = photo.message;
  photoCounter.textContent = `${currentPhoto + 1} de ${photos.length}`;
}

// ==========================================
// CERRAR VISOR
// ==========================================

function closePhoto() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("closeLightbox").addEventListener("click", closePhoto);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closePhoto();
  }
});

// ==========================================
// FOTOGRAFÍA ANTERIOR
// ==========================================

document.getElementById("prevPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  updatePhoto();
});

// ==========================================
// FOTOGRAFÍA SIGUIENTE
// ==========================================

document.getElementById("nextPhoto").addEventListener("click", () => {
  currentPhoto = (currentPhoto + 1) % photos.length;
  updatePhoto();
});

// ==========================================
// CONTROLES DEL TECLADO
// ==========================================

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") {
    closePhoto();
  }

  if (event.key === "ArrowRight") {
    currentPhoto = (currentPhoto + 1) % photos.length;
    updatePhoto();
  }

  if (event.key === "ArrowLeft") {
    currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
    updatePhoto();
  }
});

// ==========================================
// NIEVE ANIMADA
// ==========================================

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

// ==========================================
// MÚSICA NAVIDEÑA
// ==========================================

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
