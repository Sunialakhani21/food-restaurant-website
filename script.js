document.addEventListener("DOMContentLoaded", () => {
  // ========================
  // ❤️ Hearts on Video Click
  // ========================
  const videoBox = document.querySelector(".video");
  let intervalId = null;

  if (videoBox) {
    videoBox.addEventListener("click", () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      } else {
        intervalId = setInterval(() => {
          const emoji = document.createElement("div");
          emoji.classList.add("emoji");
          emoji.textContent = "❤️";
          emoji.style.left = Math.random() * 90 + "%";
          emoji.style.bottom = "10px";
          videoBox.appendChild(emoji);

          setTimeout(() => emoji.remove(), 3000);
        }, 400);
      }
    });
  }

  // ========================
  // 📸 Gallery Navigation
  // ========================
  const galleryBox = document.querySelector(".gallery_box");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (galleryBox && nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      galleryBox.scrollBy({ left: 320, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      galleryBox.scrollBy({ left: -320, behavior: "smooth" });
    });
  }

  // ========================
  // 🎥 Video End → Show Explore Btn
  // ========================
  const video = document.querySelector("video");
  const exploreBtn = document.querySelector(".exploreBtn");

  if (video && exploreBtn) {
    video.addEventListener("ended", () => {
      exploreBtn.classList.add("show");
    });
  }

  // ========================
  // 📩 Contact Form Success Overlay
  // ========================
  const form = document.getElementById("contactForm");
  const overlay = document.getElementById("successOverlay");
  const closeBtn = document.querySelector(".closeBtn");

  if (form && overlay && closeBtn) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      overlay.style.display = "flex";
      form.reset();
    });

    closeBtn.addEventListener("click", function () {
      overlay.style.display = "none";
    });
  }

  // ========================
  // 🖼️ Lightbox for Gallery Images
  // ========================
  const images = document.querySelectorAll(".gallery_box img");
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  document.body.appendChild(lightbox);

  if (images.length > 0) {
    images.forEach((img) => {
      img.addEventListener("click", () => {
        lightbox.classList.add("active");
        const imgElement = document.createElement("img");
        imgElement.src = img.src;
        lightbox.innerHTML = "";
        lightbox.appendChild(imgElement);
      });
    });

    lightbox.addEventListener("click", () => {
      lightbox.classList.remove("active");
    });
  }

  // ========================
  // 👤 Review Profile → Show Name on Click
  // ========================
  const reviewProfiles = document.querySelectorAll(".review_profile img");

  reviewProfiles.forEach((img) => {
    img.addEventListener("click", () => {
      const card = img.closest(".review_card");
      const nameEl = card.querySelector(".name");

      if (nameEl.classList.contains("show")) {
        nameEl.classList.remove("show");
        setTimeout(() => { nameEl.style.display = "none"; }, 500);
      } else {
        nameEl.style.display = "block";
        setTimeout(() => { nameEl.classList.add("show"); }, 10);
      }
    });
  });
});
