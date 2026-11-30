/* Reproduce el MP3 que Raül añadirá en assets/audio/christmas-bells.mp3. */
(function () {
  "use strict";
  var element = document.getElementById("ambient-audio");
  var active = false;

  if (element) {
    element.loop = true;
    element.volume = 0.22;
  }

  async function start() {
    if (!element) return { ok: false, reason: "missing" };
    try {
      await element.play();
      active = true;
      return { ok: true };
    } catch (error) {
      active = false;
      return { ok: false, reason: error && error.name === "NotAllowedError" ? "blocked" : "missing" };
    }
  }

  function stop() {
    if (element) {
      element.pause();
      try { element.currentTime = 0; } catch (error) {}
    }
    active = false;
  }

  window.CalendarAudio = {
    start: start,
    stop: stop,
    effect: function () {},
    isActive: function () { return active; }
  };
})();