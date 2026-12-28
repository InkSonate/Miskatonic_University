document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");
  style.textContent = `
    .snow-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9998;
      overflow: hidden;
    }
    .snowflake {
      position: absolute;
      top: -40px;
      user-select: none;
      animation: snow-fall linear forwards;
    }
    .snowflake-dot {
      color: #ffffff;
      text-shadow: 0 0 4px rgba(0, 0, 0, 0.45);
      line-height: 1;
      pointer-events: none;
    }
    .snowflake-matthias {
      pointer-events: auto;
      cursor: pointer;
      transition: transform 0.15s ease;
    }
    .snowflake-matthias:hover {
      filter: drop-shadow(0 0 8px rgba(79, 179, 174, 0.9));
    }
    @keyframes snow-fall {
      0% {
        transform: translateY(0) rotate(0deg);
      }
      100% {
        transform: translateY(105vh) rotate(360deg);
      }
    }
    .matthias-video-modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(10, 18, 19, 0.92);
      backdrop-filter: blur(8px);
      z-index: 10000;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }
    .matthias-video-modal.active {
      display: flex;
    }
    .matthias-video-box {
      position: relative;
      max-width: 90vw;
      max-height: 85vh;
      background: #14282a;
      border: 2px solid rgba(79, 179, 174, 0.6);
      border-radius: 16px;
      padding: 12px;
      box-shadow: 0 0 40px rgba(79, 179, 174, 0.3);
    }
    .matthias-video-box video {
      display: block;
      max-width: 100%;
      max-height: 78vh;
      border-radius: 10px;
    }
    .matthias-video-close {
      position: absolute;
      top: -16px;
      right: -16px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 2px solid #4fb3ae;
      background: #14282a;
      color: #f2ecd8;
      font-size: 1.3rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
    }
    .matthias-video-close:hover {
      background: #4fb3ae;
      color: #14282a;
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.className = "snow-container";
  document.body.appendChild(container);

  // Создаём модальное окно для видео
  const modal = document.createElement("div");
  modal.className = "matthias-video-modal";
  modal.innerHTML = `
    <div class="matthias-video-box">
      <button class="matthias-video-close" title="Закрыть">✕</button>
      <video controls playsinline>
        <source src="./matthias%205%2030.mp4" type="video/mp4">
      </video>
    </div>
  `;
  document.body.appendChild(modal);

  const video = modal.querySelector("video");
  const closeBtn = modal.querySelector(".matthias-video-close");
  const bgMusic = document.getElementById("bgMusic");
  let wasMusicPlaying = false;

  function openMatthiasVideo() {
    if (bgMusic && !bgMusic.paused) {
      wasMusicPlaying = true;
      bgMusic.pause();
    } else {
      wasMusicPlaying = false;
    }
    modal.classList.add("active");
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  function closeMatthiasVideo() {
    video.pause();
    modal.classList.remove("active");
    if (bgMusic && wasMusicPlaying) {
      bgMusic.play().catch(() => {});
    }
  }

  closeBtn.addEventListener("click", closeMatthiasVideo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeMatthiasVideo();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeMatthiasVideo();
    }
  });

  // Вероятность появления matthias.png (0.04 = примерно 4%, или 1 из 25 снежинок)
  const MATTHIAS_CHANCE = 0.04;

  function createFlake() {
    if (document.hidden) return;

    const isMatthias = Math.random() < MATTHIAS_CHANCE;
    const flake = document.createElement(isMatthias ? "img" : "div");

    flake.classList.add("snowflake");

    if (isMatthias) {
      flake.src = "./matthias.png";
      flake.alt = "Matthias";
      flake.classList.add("snowflake-matthias");
      const size = Math.random() * 14 + 26; // чуть крупнее, чтобы удобнее нажимать (26–40 px)
      flake.style.width = `${size}px`;
      flake.style.height = "auto";
      flake.addEventListener("click", (e) => {
        e.stopPropagation();
        openMatthiasVideo();
      });
    } else {
      flake.classList.add("snowflake-dot");
      flake.textContent = "❄";
      const size = Math.random() * 10 + 10;
      flake.style.fontSize = `${size}px`;
    }

    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.opacity = (Math.random() * 0.4 + 0.6).toFixed(2);

    const duration = Math.random() * 5 + 6;
    flake.style.animationDuration = `${duration}s`;

    container.appendChild(flake);

    setTimeout(() => {
      flake.remove();
    }, duration * 1000 + 100);
  }

  setInterval(createFlake, 250);
});
