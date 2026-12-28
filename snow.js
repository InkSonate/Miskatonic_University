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
      z-index: 9999;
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
    }
    @keyframes snow-fall {
      0% {
        transform: translateY(0) rotate(0deg);
      }
      100% {
        transform: translateY(105vh) rotate(360deg);
      }
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.className = "snow-container";
  document.body.appendChild(container);

  // Вероятность появления matthias.png (0.04 = примерно 4%, или 1 из 25 снежинок)
  const MATTHIAS_CHANCE = 0.04;

  function createFlake() {
    // Не спамим снежинками, если вкладка свернута
    if (document.hidden) return;

    const isMatthias = Math.random() < MATTHIAS_CHANCE;
    const flake = document.createElement(isMatthias ? "img" : "div");

    flake.classList.add("snowflake");

    if (isMatthias) {
      flake.src = "./matthias.png";
      flake.alt = "";
      const size = Math.random() * 14 + 22; // размер от 22 до 36 px
      flake.style.width = `${size}px`;
      flake.style.height = "auto";
    } else {
      flake.classList.add("snowflake-dot");
      flake.textContent = "❄";
      const size = Math.random() * 10 + 10; // размер от 10 до 20 px
      flake.style.fontSize = `${size}px`;
    }

    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.opacity = (Math.random() * 0.4 + 0.6).toFixed(2);

    const duration = Math.random() * 5 + 6; // время падения: от 6 до 11 секунд
    flake.style.animationDuration = `${duration}s`;

    container.appendChild(flake);

    setTimeout(() => {
      flake.remove();
    }, duration * 1000 + 100);
  }

  // Частота появления новых снежинок (каждые 250 мс)
  setInterval(createFlake, 250);
});
