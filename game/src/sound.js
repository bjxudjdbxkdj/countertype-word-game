'use strict';

const NOTES = {
  front: [[310, 0, .048, 'triangle', .065]],
  back: [[204, 0, .06, 'triangle', .07]],
  miss: [[160, 0, .08, 'sine', .06]],
  print: [[138, 0, .087, 'triangle', .1], [440, .069, .105, 'sine', .078], [586, .092, .16, 'sine', .073]],
};

function createSound() {
  let context;
  let enabled = false;

  function play(name) {
    if (!enabled || !window.AudioContext) return;
    try {
      context ??= new AudioContext();
      if (context.state === 'suspended') void context.resume().catch(() => {});
      const now = context.currentTime;
      for (const [frequency, delay, duration, type, volume] of NOTES[name]) {
        const start = now + delay;
        const voice = context.createOscillator();
        const envelope = context.createGain();
        voice.frequency.setValueAtTime(frequency, start);
        voice.type = type;
        envelope.gain.setValueAtTime(.0001, start);
        envelope.gain.exponentialRampToValueAtTime(volume, start + .01);
        envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
        voice.connect(envelope).connect(context.destination);
        voice.start(start);
        voice.stop(start + duration);
      }
    } catch {
      enabled = false;
    }
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) play('front');
    return enabled;
  }

  return { play, toggle };
}
