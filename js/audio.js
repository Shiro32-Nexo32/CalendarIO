/* Audio generado localmente con Web Audio: no necesita MP3 ni conexión. */
(function () {
  var context = null;
  var ambientTimer = null;
  var active = false;
  var volume = 0.12;

  function getContext() {
    if (!context) {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      context = new AudioContextClass();
    }
    return context;
  }

  function bell(frequency, startAt, duration, strength) {
    var ctx = getContext();
    if (!ctx) return;
    var oscillator = ctx.createOscillator();
    var overtone = ctx.createOscillator();
    var gain = ctx.createGain();
    var overtoneGain = ctx.createGain();
    oscillator.type = "sine";
    overtone.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, startAt);
    overtone.frequency.setValueAtTime(frequency * 2.01, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(strength, startAt + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    overtoneGain.gain.setValueAtTime(0.0001, startAt);
    overtoneGain.gain.exponentialRampToValueAtTime(strength * 0.22, startAt + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration * 0.65);
    oscillator.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);
    oscillator.start(startAt);
    overtone.start(startAt);
    oscillator.stop(startAt + duration + 0.03);
    overtone.stop(startAt + duration + 0.03);
  }

  function playAmbientPhrase() {
    if (!active) return;
    var ctx = getContext();
    if (!ctx) return;
    var now = ctx.currentTime + 0.05;
    var notes = [659.25, 783.99, 987.77, 783.99];
    for (var i = 0; i < notes.length; i += 1) {
      bell(notes[i], now + i * 0.72, 2.4, volume * 0.21);
    }
  }

  async function start() {
    var ctx = getContext();
    if (!ctx) return false;
    try {
      await ctx.resume();
      if (active) return true;
      active = true;
      playAmbientPhrase();
      ambientTimer = window.setInterval(playAmbientPhrase, 9200);
      return true;
    } catch (error) {
      return false;
    }
  }

  function stop() {
    active = false;
    if (ambientTimer) {
      window.clearInterval(ambientTimer);
      ambientTimer = null;
    }
    if (context && context.state === "running") context.suspend();
  }

  function effect(kind) {
    if (!active) return;
    var ctx = getContext();
    if (!ctx) return;
    var now = ctx.currentTime + 0.01;
    if (kind === "open") {
      bell(523.25, now, 0.65, 0.045);
      bell(783.99, now + 0.09, 0.9, 0.035);
    } else if (kind === "special") {
      bell(659.25, now, 0.9, 0.05);
      bell(880, now + 0.12, 1.05, 0.04);
      bell(1174.66, now + 0.24, 1.2, 0.032);
    } else if (kind === "spin") {
      bell(987.77, now, 0.28, 0.025);
      bell(1318.51, now + 0.12, 0.38, 0.035);
    }
  }

  window.CalendarAudio = {
    start: start,
    stop: stop,
    effect: effect,
    isActive: function () { return active; }
  };
})();