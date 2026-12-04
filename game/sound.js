(() => {
  // Each voice gives its waveform, start and end frequencies, duration, level,
  // and optional delay. Short sweeps distinguish impacts from reward motifs.
  const cues = {
    flip: [['triangle', 250, 125, .045, .12]],
    flipperHit: [['triangle', 330, 150, .075, .19], ['sine', 760, 420, .035, .06]],
    wall: [['triangle', 470, 160, .045, .13]],
    post: [['triangle', 420, 220, .075, .17], ['sine', 840, 500, .048, .08]],
    rock: [['triangle', 180, 95, .09, .16], ['triangle', 590, 260, .034, .07]],
    mushroom: [['sine', 215, 475, .12, .23], ['triangle', 565, 345, .08, .08, .025]],
    bunny: [['sine', 610, 1010, .065, .20], ['sine', 930, 650, .075, .115, .055]],
    sheep: [['triangle', 300, 410, .11, .13], ['triangle', 370, 245, .13, .11, .07]],
    deer: [['triangle', 410, 180, .105, .20], ['sine', 505, 690, .095, .14, .06]],
    frog: [['triangle', 150, 265, .10, .17], ['sine', 480, 210, .16, .15, .065]],
    cage: [['triangle', 510, 155, .095, .20], ['triangle', 680, 610, .16, .09, .055], ['sine', 320, 235, .15, .14, .10]],
    cageTap: [['triangle', 530, 240, .065, .09]],
    serve: [['sine', 220, 540, .14, .20], ['triangle', 390, 670, .08, .07, .035]],
    flower: [['sine', 523, 523, .18, .19], ['sine', 1046, 1046, .13, .06]],
    multiball: [['triangle', 392, 392, .15, .15], ['sine', 523, 523, .18, .19, .085], ['triangle', 659, 659, .18, .14, .17], ['sine', 880, 880, .28, .17, .255]],
    tunnelIn: [['sine', 650, 155, .19, .20], ['triangle', 275, 130, .12, .07, .045]],
    tunnelOut: [['sine', 160, 590, .17, .19], ['triangle', 310, 560, .12, .09, .045]],
    boost: [['sine', 380, 660, .09, .10]],
    drain: [['sine', 470, 175, .24, .20], ['triangle', 230, 105, .17, .08, .07]],
    win: [['triangle', 523, 523, .2, .15], ['sine', 659, 659, .22, .18, .12], ['triangle', 784, 784, .24, .15, .24], ['sine', 1047, 1047, .45, .19, .36], ['sine', 523, 523, .45, .13, .36], ['triangle', 659, 659, .38, .08, .36]],
    lose: [['triangle', 392, 392, .26, .15], ['sine', 311, 311, .28, .20, .14], ['triangle', 262, 262, .42, .15, .29], ['sine', 131, 131, .44, .14, .29]]
  };

  const storageKey = 'pinpaws.soundMuted';
  const recent = new Map();
  const voices = new Set();
  let context, output, resuming, pending;
  let muted = false;
  try { muted = localStorage.getItem(storageKey) === 'true'; } catch (_) {}

  function unlock() {
    if (muted) return;
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        context = new Audio();
        output = context.createDynamicsCompressor();
        output.connect(context.destination);
      } catch (_) { context = null; return; }
    }
    if (context.state === 'running') return;
    // A touch release can carry user activation when its press did not.
    const attempt = context.resume().then(() => {
      const cue = pending;
      pending = null;
      if (cue && performance.now() - cue.at < 700) play(cue.name, cue.strength, cue.pitch);
    }).catch(() => {}).finally(() => {
      if (resuming === attempt) resuming = null;
    });
    resuming = attempt;
  }

  function play(name, strength = 1, pitch = 1) {
    if (muted || !context || !Object.hasOwn(cues, name)) return;
    if (context.state !== 'running') {
      if (resuming && !pending) pending = { name, strength, pitch, at: performance.now() };
      return;
    }
    const now = context.currentTime;
    if (now - (recent.get(name) ?? -Infinity) < (name === 'flip' ? .028 : .065) || voices.size >= 24) return;
    recent.set(name, now);
    for (const [wave, from, to, length, volume, delay = 0] of cues[name]) {
      const start = now + delay, end = start + length;
      const osc = context.createOscillator(), envelope = context.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(from * pitch, start);
      osc.frequency.exponentialRampToValueAtTime(to * pitch, end);
      envelope.gain.setValueAtTime(.0001, start);
      envelope.gain.exponentialRampToValueAtTime(volume * Math.max(.05, Math.min(1, strength)), start + .008);
      envelope.gain.exponentialRampToValueAtTime(.0001, end);
      osc.connect(envelope);
      envelope.connect(output);
      voices.add(osc);
      osc.onended = () => { voices.delete(osc); osc.disconnect(); envelope.disconnect(); };
      osc.start(start);
      osc.stop(end);
    }
  }

  function stop() {
    pending = null;
    for (const osc of voices) osc.stop();
    voices.clear();
    recent.clear();
  }

  function setMuted(value) {
    muted = Boolean(value);
    if (muted) stop();
    try { localStorage.setItem(storageKey, String(muted)); } catch (_) {}
  }

  window.PinPawsSound = { unlock, play, stop, setMuted, get muted() { return muted; } };
})();
