(() => {
  function initHeroVideo() {
    const video = document.querySelector(".hero-bg-video");
    if (!(video instanceof HTMLVideoElement)) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const tryPlay = () => {
      if (reducedMotion.matches || document.hidden) {
        video.pause();
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    if (video.readyState >= 2) {
      tryPlay();
    } else {
      video.addEventListener("canplay", tryPlay, { once: true });
    }

    document.addEventListener("visibilitychange", tryPlay);
    reducedMotion.addEventListener("change", tryPlay);

    const source = video.querySelector("source");
    if (source) {
      source.addEventListener("error", () => {
        const hero = video.closest(".hero-section");
        if (hero instanceof HTMLElement && video.poster) {
          hero.style.backgroundImage = `url("${video.poster}")`;
          hero.style.backgroundSize = "cover";
          hero.style.backgroundPosition = "center";
        }
        video.style.display = "none";
      });
    }
  }

  function initServiceSelect() {
    const select = document.getElementById("service-select");
    if (!(select instanceof HTMLSelectElement)) return;

    const applySelection = (value) => {
      if (!value) return;

      const exact = Array.from(select.options).find((option) => option.value === value);
      if (exact) {
        select.value = exact.value;
        return;
      }

      const lower = value.toLowerCase();
      const match = Array.from(select.options).find((option) =>
        option.value.toLowerCase().includes(lower)
      );
      if (match) {
        select.value = match.value;
      }
    };

    const querySelection = new URLSearchParams(window.location.search).get("select");
    if (querySelection) {
      applySelection(querySelection);
    }

    document.addEventListener("click", (event) => {
      const link = event.target instanceof Element ? event.target.closest("a[data-select]") : null;
      if (!link) return;
      applySelection(link.getAttribute("data-select"));
    });
  }

  initHeroVideo();
  initServiceSelect();
})();
