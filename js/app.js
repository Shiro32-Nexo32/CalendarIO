(function () {
  "use strict";

  var content = window.CALENDAR_CONTENT;
  var params = new URLSearchParams(window.location.search);
  var devMode = params.get("dev") === "1";
  var storageKey = "calendar-io-lara-" + content.seasonYear + (devMode ? "-dev" : "");
  var openedDays = [];
  var storageAvailable = true;
  var toastTimer = null;

  var grid = document.getElementById("door-grid");
  var progressNumber = document.getElementById("progress-number");
  var progressFill = document.getElementById("progress-fill");
  var calendarStatus = document.getElementById("calendar-status");
  var introScreen = document.getElementById("intro-screen");
  var startButton = document.getElementById("start-button");
  var soundToggle = document.getElementById("sound-toggle");
  var soundLabel = document.getElementById("sound-label");
  var modalBackdrop = document.getElementById("modal-backdrop");
  var modalContent = document.getElementById("modal-content");
  var modalDayLabel = document.getElementById("modal-day-label");
  var modalClose = document.getElementById("modal-close");
  var toast = document.getElementById("toast");
  var devToolbar = document.getElementById("dev-toolbar");
  var devReset = document.getElementById("dev-reset");

  function readProgress() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (!saved) return;
      var parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.openedDays)) {
        openedDays = parsed.openedDays.filter(function (day) {
          return Number.isInteger(day) && day >= 1 && day <= 24;
        });
      }
    } catch (error) {
      storageAvailable = false;
      openedDays = [];
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        seasonYear: content.seasonYear,
        openedDays: openedDays,
        updatedAt: new Date().toISOString()
      }));
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
      showToast("El navegador no ha podido guardar el progreso.");
    }
  }

  function unlockedCount() {
    if (devMode) return 24;
    var now = new Date();
    if (now.getFullYear() < content.seasonYear) return 0;
    if (now.getFullYear() > content.seasonYear) return 24;
    if (now.getMonth() < 11) return 0;
    if (now.getMonth() > 11) return 24;
    return Math.max(0, Math.min(24, now.getDate()));
  }

  function dayIsOpened(day) {
    return openedDays.indexOf(day) !== -1;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function updateProgress() {
    var total = openedDays.length;
    progressNumber.textContent = total + " / 24";
    progressFill.style.width = ((total / 24) * 100) + "%";

    if (devMode) {
      calendarStatus.textContent = "El calendario empieza el 1 de diciembre. La primera puerta se iluminará mañana.";
      return;
    }

    var now = new Date();
    var available = unlockedCount();
    if (available === 0) {
      calendarStatus.textContent = "El calendario empieza el 1 de diciembre. La primera puerta se iluminará mañana.";
    } else if (available === 24) {
      calendarStatus.textContent = "Ya están disponibles las 24 cartas. Puedes volver a cualquiera de ellas.";
    } else {
      calendarStatus.textContent = "Ya puedes descubrir hasta el día " + String(available).padStart(2, "0") + ".";
    }
  }

  function renderDoors() {
    var available = unlockedCount();
    grid.innerHTML = "";

    content.days.forEach(function (item, index) {
      var unlocked = item.day <= available;
      var opened = dayIsOpened(item.day);
      var button = document.createElement("button");
      var classes = ["door-tile", "playing-card"];

      if (!unlocked) classes.push("is-locked");
      else if (opened) classes.push("is-opened");
      else classes.push("is-ready");
      if (item.type === "final") classes.push("is-final");

      button.className = classes.join(" ");
      button.type = "button";
      button.disabled = !unlocked;
      button.style.setProperty("--card-x", (index % 6) * 20 + "%");
      button.style.setProperty("--card-y", Math.floor(index / 6) * (100 / 3) + "%");
      button.setAttribute("aria-label", "Día " + item.day + (unlocked ? (opened ? ", volver a ver" : ", abrir carta") : ", carta bloqueada"));
      var dayLabel = String(item.day).padStart(2, "0");
      button.innerHTML =
        '<span class="card-number">' + dayLabel + '</span>' +
        (opened ? '<span class="card-opened" aria-hidden="true">♥</span>' : '');

      var cardImage = document.createElement("img");
      cardImage.className = "card-art";
      cardImage.alt = "";
      cardImage.draggable = false;
      cardImage.src = "assets/cards/portraits/card-" + dayLabel + ".webp";
      cardImage.addEventListener("error", function () {
        cardImage.style.display = "none";
      }, { once: true });
      button.appendChild(cardImage);

      if (unlocked) {
        button.addEventListener("click", function () { openDay(item.day); });
      }
      grid.appendChild(button);
    });
    updateProgress();
  }

  function photoBlock(path, label, detail) {
    return '<div class="photo-frame">' +
      '<img src="' + path + '" alt="' + label + '">' +
      '<div class="photo-placeholder"><span class="placeholder-heart">♡</span><strong>' + label + '</strong><span>' + detail + '</span></div>' +
      '</div>';
  }

  function giftBlock(item) {
    var tone = item.tone ? " tone-" + item.tone : "";
    return '<div class="gift-art' + tone + '">' +
      '<span class="gift-symbol">' + (item.symbol || "♡") + '</span>' +
      '<span class="gift-tag">' + (item.tag || "UNA SORPRESA") + '</span>' +
      '</div>';
  }

  function finalRoute() {
    return '<div class="final-route">' +
      '<div class="route-stop"><span class="route-number">01</span><div><strong>Passeig de Gràcia</strong><span>Paseamos juntos y vemos las luces navideñas. Aquí encaja nuestro Bubble Tea + crepes.</span></div></div>' +
      '<div class="route-stop"><span class="route-number">02</span><div><strong>Sagrada Família</strong><span>Seguimos el paseo hasta la Sagrada Família.</span></div></div>' +
      '<div class="route-stop"><span class="route-number">03</span><div><strong>Cena japonesa y vuelta</strong><span>Canjeamos el vale del Japo, cenamos juntos y volvemos a casa.</span></div></div>' +
      '</div><div class="voucher-ribbon">DOS VALES · UN PLAN PARA LOS DOS</div>';
  }

  function rouletteBlock() {
    var products = ["MÁSCARA DE PESTAÑAS", "COLORETE", "GLOSS", "SOMBRA", "ILUMINADOR", "BROCHA", "LÁPIZ DE LABIOS", "BASE", "CORRECTOR", "EYELINER"];
    var rows = products.map(function (product) {
      return '<div class="roulette-item">' + product + '</div>';
    }).join("");
    return '<div class="roulette-box">' +
      '<div class="roulette-heading">RULETA DE PRODUCTOS</div>' +
      '<div class="roulette-window"><div class="roulette-track" id="roulette-track">' + rows + '</div></div>' +
      '<div class="roulette-pointer">▼</div>' +
      '<div class="roulette-result" id="roulette-result">A VER QUÉ TOCA…</div>' +
      '<div class="roulette-caption">Premio preparado para ti.</div>' +
      '</div>';
  }

  function renderModal(item) {
    var media = "";
    if (item.type === "photo") {
      media = photoBlock(item.photo, "Aquí va vuestra foto", "Añade este recuerdo en assets/photos.");
      if (item.gallery && item.gallery.length) {
        media += '<div class="photo-gallery">' +
          photoBlock(item.gallery[0], "Otro recuerdo", "Foto 2") +
          photoBlock(item.gallery[1], "Y otro más", "Foto 3") +
          '</div>';
      }
    } else if (item.photo) {
      media = photoBlock(item.photo, item.day === 13 ? "Nunchuk de Wii" : "Boo Basket", "Añade la imagen en assets/photos.");
    } else if (item.type === "roulette") {
      media = rouletteBlock();
    } else if (item.type === "final") {
      media = giftBlock(item) + finalRoute();
    } else {
      media = giftBlock(item);
    }

    modalDayLabel.textContent = "DÍA " + String(item.day).padStart(2, "0");
    modalContent.innerHTML =
      '<p class="modal-kicker">' + item.kicker + '</p>' +
      '<h2 class="modal-title" id="modal-title">' + item.title + '</h2>' +
      '<p class="modal-copy">' + item.body + '</p>' +
      media;

    modalContent.querySelectorAll(".photo-frame img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.parentElement.classList.add("is-missing");
      }, { once: true });
      if (img.complete && img.naturalWidth === 0) img.parentElement.classList.add("is-missing");
    });

    if (item.type === "roulette") runRoulette();
  }

  function runRoulette() {
    var track = document.getElementById("roulette-track");
    var result = document.getElementById("roulette-result");
    if (!track || !result) return;
    window.setTimeout(function () { track.style.transform = "translateY(-396px)"; }, 180);
    window.setTimeout(function () {
      result.textContent = "¡EYELINER! ♥";
      result.classList.add("is-winner");
    }, 3900);
  }

  function openDay(dayNumber) {
    var item = content.days.find(function (entry) { return entry.day === dayNumber; });
    if (!item || dayNumber > unlockedCount()) return;

    if (!dayIsOpened(dayNumber)) {
      openedDays.push(dayNumber);
      openedDays.sort(function (a, b) { return a - b; });
      saveProgress();
      renderDoors();
    }

    renderModal(item);
    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function updateSoundButton(active) {
    soundToggle.setAttribute("aria-pressed", active ? "true" : "false");
    soundLabel.textContent = active ? "MÚSICA ON" : "MÚSICA OFF";
    soundToggle.setAttribute("aria-label", active ? "Pausar música" : "Activar música");
  }

  startButton.addEventListener("click", async function () {
    introScreen.classList.add("is-hidden");
    var result = window.CalendarAudio ? await window.CalendarAudio.start() : { ok: false };
    updateSoundButton(result.ok);
    if (result.ok) {
      showToast("Bienvenida, Lara ♥");
    } else {
      showToast("Cuando tengas el MP3, ponlo en assets/audio/christmas-bells.mp3.");
    }
  });

  soundToggle.addEventListener("click", async function () {
    if (!window.CalendarAudio) return;
    if (window.CalendarAudio.isActive()) {
      window.CalendarAudio.stop();
      updateSoundButton(false);
    } else {
      var result = await window.CalendarAudio.start();
      updateSoundButton(result.ok);
      if (!result.ok) showToast("Falta assets/audio/christmas-bells.mp3.");
    }
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  var heroImage = document.querySelector(".hero-scene");
  if (heroImage) {
    heroImage.addEventListener("error", function () {
      if (heroImage.dataset.fallbackApplied !== "1") {
        heroImage.dataset.fallbackApplied = "1";
        heroImage.src = "assets/images/cozy-winter.svg";
      }
    }, { once: true });
  }

  if (devMode) {
    devToolbar.hidden = false;
    devReset.addEventListener("click", function () {
      openedDays = [];
      try { window.localStorage.removeItem(storageKey); } catch (error) { storageAvailable = false; }
      renderDoors();
      showToast("Prueba reiniciada. El progreso real de Lara no se ha tocado.");
    });
  }

  readProgress();
  renderDoors();
  updateSoundButton(false);
})();