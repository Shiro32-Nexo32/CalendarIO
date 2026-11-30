(function () {
  "use strict";

  var content = window.CALENDAR_CONTENT;
  var storageKey = "calendar-io-lara-" + content.seasonYear;
  var openedDays = [];
  var storageAvailable = true;
  var toastTimer = null;

  var grid = document.getElementById("door-grid");
  var progressNumber = document.getElementById("progress-number");
  var progressFill = document.getElementById("progress-fill");
  var progressCaption = document.getElementById("progress-caption");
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

  function readProgress() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (saved) {
        var parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.openedDays)) {
          openedDays = parsed.openedDays.filter(function (day) {
            return Number.isInteger(day) && day >= 1 && day <= 24;
          });
        }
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
      showToast("El navegador no ha permitido guardar el progreso.");
    }
  }

  function unlockedCount() {
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth();
    if (year < content.seasonYear) return 0;
    if (year > content.seasonYear) return 24;
    if (month < 11) return 0;
    if (month > 11) return 24;
    return Math.max(0, Math.min(24, now.getDate()));
  }

  function dayIsOpened(day) {
    return openedDays.indexOf(day) !== -1;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function updateProgress() {
    var total = openedDays.length;
    progressNumber.textContent = total + " / 24";
    progressFill.style.width = ((total / 24) * 100) + "%";
    if (total === 0) progressCaption.textContent = "Tu historia acaba de empezar";
    else if (total < 24) progressCaption.textContent = total === 1 ? "Una puerta descubierta" : "Un montón de recuerdos por descubrir";
    else progressCaption.textContent = "Has descubierto los 24 capítulos ♥";

    var available = unlockedCount();
    if (available === 0) {
      calendarStatus.textContent = "El calendario empieza el 1 de diciembre. La primera puerta se iluminará mañana.";
    } else if (available === 24) {
      calendarStatus.textContent = "¡Ya están disponibles las 24 puertas! Puedes volver a cualquiera de ellas.";
    } else {
      calendarStatus.textContent = "Ya puedes abrir hasta el día " + String(available).padStart(2, "0") + ". Los anteriores siempre estarán disponibles.";
    }
  }

  function renderDoors() {
    var available = unlockedCount();
    grid.innerHTML = "";
    content.days.forEach(function (item) {
      var unlocked = item.day <= available;
      var opened = dayIsOpened(item.day);
      var button = document.createElement("button");
      var classes = ["door-tile"];
      if (!unlocked) classes.push("is-locked");
      else if (opened) classes.push("is-opened");
      else classes.push("is-ready");
      if (item.type === "final") classes.push("is-final");
      button.className = classes.join(" ");
      button.type = "button";
      button.disabled = !unlocked;
      button.setAttribute("aria-label", "Día " + item.day + (unlocked ? (opened ? ", volver a ver" : ", abrir sorpresa") : ", bloqueado"));
      var symbol = item.type === "photo" ? "♥" : (item.type === "final" ? "✦" : (item.symbol || "✧"));
      button.innerHTML =
        '<span class="door-symbol" aria-hidden="true">' + symbol + '</span>' +
        '<span class="door-number">' + String(item.day).padStart(2, "0") + '</span>' +
        '<span class="door-day-label">' + (opened ? "DESCUBIERTO" : (unlocked ? "ABRIR" : "DÍA")) + '</span>' +
        '<span class="door-knob" aria-hidden="true"></span>';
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
      '<div class="route-stop"><span class="route-number">01</span><div><strong>Passeig de Gràcia</strong><span>Paseamos juntos y disfrutamos de las luces navideñas. Aquí encaja nuestro Bubble Tea + crepes.</span></div></div>' +
      '<div class="route-stop"><span class="route-number">02</span><div><strong>Sagrada Família</strong><span>Seguimos el paseo hasta la Sagrada Família y vemos el ambiente navideño.</span></div></div>' +
      '<div class="route-stop"><span class="route-number">03</span><div><strong>Cena japonesa y vuelta</strong><span>Canjeamos el vale del Japo, cenamos juntos y volvemos a casa.</span></div></div>' +
      '</div><div class="voucher-ribbon">DOS VALES · UN PLAN PARA LOS DOS</div>';
  }

  function rouletteBlock() {
    var products = ["MÁSCARA DE PESTAÑAS", "COLORETE", "GLOSS", "SOMBRA", "ILUMINADOR", "BROCHA", "LÁPIZ DE LABIOS", "BASE", "CORRECTOR", "EYELINER"];
    var rows = products.map(function (product) {
      return '<div class="roulette-item">' + product + '</div>';
    }).join("");
    return '<div class="roulette-box">' +
      '<div class="roulette-heading">RULETA DE PRODUCTOS · EDICIÓN ESPECIAL</div>' +
      '<div class="roulette-window"><div class="roulette-track" id="roulette-track">' + rows + '</div></div>' +
      '<div class="roulette-pointer">▼</div>' +
      '<div class="roulette-result" id="roulette-result">A VER QUÉ DICE LA SUERTE…</div>' +
      '<div class="roulette-caption">La ruleta ya tiene algo preparado para ti.</div>' +
      '</div>';
  }

  function renderModal(item) {
    var media = "";
    if (item.type === "photo") {
      media = photoBlock(item.photo, "Aquí va vuestra foto", "Añade el recuerdo correspondiente en assets/photos para la versión de entrega.");
      if (item.gallery && item.gallery.length) {
        media += '<div class="photo-gallery">' +
          photoBlock(item.gallery[0], "Otro recuerdo", "Foto 2") +
          photoBlock(item.gallery[1], "Y otro más", "Foto 3") +
          '</div>';
      }
    } else if (item.photo) {
      media = photoBlock(item.photo, item.day === 13 ? "Fotografía del Nunchuk de Wii" : "Imagen prototípica del Boo Basket", "Esta imagen se añadirá a la copia local antes de preparar el ZIP.");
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
    var images = modalContent.querySelectorAll(".photo-frame img");
    images.forEach(function (img) {
      img.addEventListener("error", function () {
        img.parentElement.classList.add("is-missing");
      }, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        img.parentElement.classList.add("is-missing");
      }
    });

    if (item.type === "roulette") runRoulette();
  }

  function runRoulette() {
    var track = document.getElementById("roulette-track");
    var result = document.getElementById("roulette-result");
    if (!track || !result) return;
    window.setTimeout(function () {
      track.style.transform = "translateY(-396px)";
    }, 180);
    window.setTimeout(function () {
      result.textContent = "¡EYELINER! ♥";
      result.classList.add("is-winner");
      if (window.CalendarAudio) window.CalendarAudio.effect("special");
    }, 3900);
  }

  function openDay(dayNumber) {
    var item = content.days.find(function (entry) { return entry.day === dayNumber; });
    if (!item) return;
    if (dayNumber > unlockedCount()) {
      showToast("Esta puerta todavía está esperando su día.");
      return;
    }
    if (!dayIsOpened(dayNumber)) {
      openedDays.push(dayNumber);
      openedDays.sort(function (a, b) { return a - b; });
      saveProgress();
      renderDoors();
    }
    if (window.CalendarAudio) window.CalendarAudio.effect(item.type === "final" ? "special" : "open");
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
    soundLabel.textContent = active ? "SONIDO ON" : "SONIDO OFF";
    soundToggle.setAttribute("aria-label", active ? "Silenciar sonidos" : "Activar sonido");
  }

  startButton.addEventListener("click", async function () {
    introScreen.classList.add("is-hidden");
    var started = window.CalendarAudio ? await window.CalendarAudio.start() : false;
    updateSoundButton(started);
    if (!storageAvailable) {
      showToast("El navegador puede no conservar el progreso entre sesiones.");
    } else {
      showToast("El pueblo te estaba esperando, Lara ♥");
    }
  });

  soundToggle.addEventListener("click", async function () {
    if (!window.CalendarAudio) return;
    if (window.CalendarAudio.isActive()) {
      window.CalendarAudio.stop();
      updateSoundButton(false);
    } else {
      var started = await window.CalendarAudio.start();
      updateSoundButton(started);
      if (!started) showToast("Este navegador no ha permitido activar el sonido.");
    }
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  readProgress();
  renderDoors();
  updateSoundButton(false);
})();