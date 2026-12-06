'use strict';

function readStrip(strip, mask) {
  let front = '';
  let back = '';
  for (let index = 0; index < strip.length; index += 1) {
    if (onFront(mask, index)) front += strip[index];
    else back = strip[index] + back;
  }
  return { front, back };
}

function onFront(mask, index) {
  return Boolean(mask & (1 << index));
}

function distance(first, second) {
  let difference = first ^ second;
  let count = 0;
  while (difference) {
    difference &= difference - 1;
    count += 1;
  }
  return count;
}

function createPress() {
  let plateIndex = 0;
  let proofIndex = 0;
  let mask = 0;
  let baseline = 0;
  let hints = 0;
  let hintTile = -1;
  let phase = 'setting';
  let checked = false;
  let feedback = '';
  const printed = [];

  const plate = () => PLATES[plateIndex];
  const proof = () => plate().proofs[proofIndex];
  const reprint = () => proofIndex > 0;
  const readings = () => readStrip(plate().strip, mask);

  function snapshot() {
    const words = readings();
    const target = proof();
    return {
      plate: plate(), target, plateIndex, proofIndex, mask, hints, hintTile, phase, checked,
      printed: [...printed], words, reprint: reprint(), changed: distance(mask, baseline),
      matches: { front: words.front === target.front.word, back: words.back === target.back.word },
      feedback: feedback || (reprint()
        ? 'Same strip, new clues. Finish with exactly one tile changed.'
        : 'Set both words to match their clues, then check the proof.'),
    };
  }

  function flip(index) {
    if (phase !== 'setting' || !Number.isInteger(index) || index < 0 || index >= plate().strip.length) return false;
    mask ^= 1 << index;
    checked = false;
    hintTile = -1;
    feedback = '';
    return true;
  }

  function reset() {
    if (phase !== 'setting') return;
    mask = baseline;
    checked = false;
    hintTile = -1;
    feedback = reprint() ? 'Restored the first impression.' : 'All tiles returned to the back.';
  }

  function hint() {
    if (phase !== 'setting') return false;
    let nearest = mask;
    let moves = Infinity;
    const target = proof();
    const strip = plate().strip;
    for (let candidate = 0; candidate < (1 << strip.length); candidate += 1) {
      if (reprint() && distance(baseline, candidate) !== 1) continue;
      const difference = distance(mask, candidate);
      if (difference >= moves) continue;
      const words = readStrip(strip, candidate);
      if (words.front !== target.front.word || words.back !== target.back.word) continue;
      nearest = candidate;
      moves = difference;
    }
    if (!Number.isFinite(moves) || moves === 0) {
      feedback = moves === 0 ? 'Both words are ready. Check the proof!' : 'No hint is available for this setting.';
      return false;
    }
    const index = [...strip].findIndex((_, position) => onFront(mask ^ nearest, position));
    flip(index);
    hintTile = index;
    hints += 1;
    feedback = `Hint moved ${strip[index]} (tile ${index + 1}) to the ${onFront(mask, index) ? 'front' : 'back'}.`;
    return true;
  }

  function check() {
    if (phase !== 'setting') return false;
    const { words, target, matches, changed } = snapshot();
    hintTile = -1;
    if (reprint() && changed !== 1) {
      feedback = `Reprint with exactly one tile changed. You have ${changed}.`;
      checked = false;
      return false;
    }
    if (words.front.length !== target.front.word.length) {
      const extra = words.front.length - target.front.word.length;
      feedback = `Move ${Math.abs(extra)} ${Math.abs(extra) === 1 ? 'tile' : 'tiles'} ${extra > 0 ? 'to the back' : 'to the front'} to fit the clues.`;
      checked = false;
      return false;
    }
    checked = true;
    if (!matches.front || !matches.back) {
      feedback = matches.front ? 'Front fits. Check the order of the letters on the back.'
        : matches.back ? 'Back fits. Try a different set of tiles on the front.'
          : 'Neither word fits its clue yet. Try another split.';
      return false;
    }
    printed.push({ ...words, plateIndex, proofIndex, strip: plate().strip, hints });
    phase = 'printed';
    feedback = target.impression;
    return true;
  }

  function advance() {
    if (phase !== 'printed') return;
    if (printed.length === PROOF_COUNT) {
      phase = 'finished';
      return;
    }
    if (proofIndex + 1 < plate().proofs.length) {
      proofIndex += 1;
      baseline = mask;
    } else {
      plateIndex += 1;
      proofIndex = 0;
      baseline = 0;
    }
    resetForProof();
  }

  function resetForProof() {
    mask = baseline;
    hints = 0;
    hintTile = -1;
    phase = 'setting';
    checked = false;
    feedback = '';
  }

  return { snapshot, flip, reset, hint, check, advance };
}
