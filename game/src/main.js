'use strict';

const get = (id) => document.getElementById(id);
const view = createView();
const sound = createSound();
const rules = get('rules');
let press;
let screen = 'cover';

function begin() {
  press = createPress();
  screen = 'play';
  view.render(press.snapshot());
  view.show(screen);
  sound.play('front');
}

function flip(index, focus) {
  if (!press.flip(index)) return;
  const state = press.snapshot();
  sound.play(onFront(state.mask, index) ? 'front' : 'back');
  view.render(state);
  if (focus) view.focusTile(index);
}

function reset() {
  press.reset();
  view.render(press.snapshot());
}

function confirm() {
  if (screen === 'cover' || screen === 'finish') {
    begin();
    return;
  }
  if (press.snapshot().phase === 'setting') {
    const success = press.check();
    view.render(press.snapshot());
    sound.play(success ? 'print' : 'miss');
    if (success) view.focusCheck();
    return;
  }

  press.advance();
  const state = press.snapshot();
  if (state.phase === 'finished') {
    screen = 'finish';
    view.renderEdition(state.printed);
    view.show(screen);
  } else {
    view.render(state);
    view.focusHeading();
  }
}

function showRules() {
  if (!rules.open) rules.showModal();
}

get('start').addEventListener('click', begin);
get('again').addEventListener('click', begin);
get('cover-link').addEventListener('click', () => {
  screen = 'cover';
  view.show(screen);
});
get('check').addEventListener('click', confirm);
get('reset').addEventListener('click', reset);
get('hint').addEventListener('click', () => {
  const moved = press.hint();
  const state = press.snapshot();
  view.render(state);
  if (moved) sound.play(onFront(state.mask, state.hintTile) ? 'front' : 'back');
});
get('tiles').addEventListener('click', (event) => {
  const tile = event.target.closest('[data-index]');
  if (tile) flip(Number(tile.dataset.index), false);
});
get('help').addEventListener('click', showRules);
get('close-rules').addEventListener('click', () => rules.close());
get('done-rules').addEventListener('click', () => rules.close());
get('sound').addEventListener('click', (event) => {
  const enabled = sound.toggle();
  event.currentTarget.setAttribute('aria-pressed', String(enabled));
  get('sound-label').textContent = enabled ? 'On' : 'Off';
});

bindKeys({
  tile: (index) => flip(index, true), confirm, clear: reset, showRules,
  rulesOpen: () => rules.open, playing: () => screen === 'play',
});
