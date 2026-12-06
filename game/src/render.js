'use strict';

const serial = (value) => String(value).padStart(2, '0');

function textElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createView() {
  const get = (id) => document.getElementById(id);
  const screens = { cover: get('cover'), play: get('play'), finish: get('finish') };
  const board = get('tiles').closest('.board');
  const tray = get('tiles');
  const check = get('check');
  const title = get('plate-title');
  const status = get('feedback');
  const runTrack = get('run-track');
  const sideNodes = Object.fromEntries(['front', 'back'].map((side) => [side, {
    card: get(`${side}-card`), count: get(`${side}-count`), word: get(`${side}-word`), clue: get(`${side}-clue`),
  }]));
  let tiles = [];
  let plateShown = -1;

  const track = PLATES.map((plate, index) => {
    const row = document.createElement('li');
    const mark = textElement('span', 'run-mark', '·');
    row.append(textElement('span', 'micro', serial(index + 1)), textElement('span', 'run-name', plate.title), mark);
    runTrack.append(row);
    return { row, mark };
  });

  function show(screen) {
    for (const [key, element] of Object.entries(screens)) element.hidden = key !== screen;
    window.scrollTo(0, 0);
    const heading = screen === 'play' ? title : screen === 'finish' ? get('finish-title') : get('start');
    heading.focus({ preventScroll: true });
  }

  function buildStrip(strip) {
    tiles = [...strip].map((letter, index) => {
      const column = document.createElement('div');
      column.className = 'tile-column';
      const tile = textElement('button', 'tile', letter);
      tile.type = 'button';
      tile.dataset.index = String(index);
      const shortcut = index === 9 ? '0' : String(index + 1);
      tile.setAttribute('aria-label', `Tile ${index + 1}, ${letter}`);
      tile.setAttribute('aria-keyshortcuts', shortcut);
      const number = textElement('span', 'tile-number', shortcut);
      number.setAttribute('aria-hidden', 'true');
      tile.append(number);
      column.append(tile);
      return tile;
    });
    tray.replaceChildren(...tiles.map((tile) => tile.parentElement));
  }

  function renderReading(side, state) {
    const { card, count, word, clue } = sideNodes[side];
    const reading = state.words[side];
    const target = state.target[side];
    const expected = target.word.length;
    card.dataset.grade = state.checked ? state.matches[side] ? 'match' : 'miss' : '';
    count.textContent = state.checked ? state.matches[side] ? '✓ FITS' : 'NOT YET' : `${reading.length} / ${expected}`;
    word.textContent = reading || '·'.repeat(expected);
    word.dataset.blank = String(!reading);
    clue.textContent = target.clue;
  }

  function renderRun(state) {
    get('run-count').textContent = `${serial(state.printed.length)} / ${serial(PROOF_COUNT)}`;
    track.forEach(({ row, mark }, index) => {
      const count = state.printed.filter((proof) => proof.plateIndex === index).length;
      const completed = count === PLATES[index].proofs.length;
      const current = index === state.plateIndex;
      row.dataset.status = current && !completed ? 'active' : completed ? 'printed' : 'waiting';
      if (current) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
      mark.textContent = completed ? '✓' : current ? '→' : '·';
      mark.setAttribute('aria-label', completed ? 'Printed' : current ? 'In progress' : 'Upcoming');
    });
  }

  function render(state) {
    const printed = state.phase === 'printed';
    const lastPlate = state.plateIndex === PLATES.length - 1;
    if (state.plateIndex !== plateShown) {
      buildStrip(state.plate.strip);
      plateShown = state.plateIndex;
    }
    title.textContent = state.plate.title;
    get('plate-kicker').textContent = `PLATE ${serial(state.plateIndex + 1)} / ${serial(PLATES.length)}${state.reprint ? '  ·  ONE-TILE REPRINT' : ''}`;
    get('plate-caption').textContent = state.reprint ? 'Same letters, different meanings. Keep all but one tile where it was.' : state.plate.caption;
    get('proof-number').textContent = serial(state.printed.length + Number(!printed));
    get('carrier').textContent = state.plate.strip;
    get('board-tag').textContent = printed ? '✓ PROOF PRINTED' : state.reprint ? `${state.changed} / 1 TILE CHANGED` : 'FLIP TO SET';
    board.dataset.phase = state.phase;
    tiles.forEach((tile, index) => {
      const front = String(onFront(state.mask, index));
      tile.dataset.front = front;
      tile.dataset.hint = String(index === state.hintTile);
      tile.setAttribute('aria-pressed', front);
      tile.disabled = printed;
    });
    renderReading('front', state);
    renderReading('back', state);
    if (status.textContent !== state.feedback) status.textContent = state.feedback;
    const label = !printed ? 'Check proof' : state.printed.length === PROOF_COUNT ? 'See your edition'
      : lastPlate ? 'Reprint this strip' : 'Next strip';
    check.firstChild.textContent = `${label} `;
    get('hint').disabled = printed;
    get('reset').disabled = printed;
    renderRun(state);
  }

  function renderEdition(printed) {
    const clean = printed.filter((proof) => !proof.hints).length;
    const hints = printed.reduce((total, proof) => total + proof.hints, 0);
    get('finish-message').textContent = clean === PROOF_COUNT
      ? 'Seven proofs, six strips, and not a single hint. A spotless edition.'
      : `Seven proofs and six strips. You printed ${clean} without a hint.`;
    get('receipt-clean').textContent = `${clean} / ${PROOF_COUNT} CLEAN PROOFS`;
    get('receipt-hints').textContent = `${hints} ${hints === 1 ? 'HINT' : 'HINTS'} USED`;
    get('receipt-list').replaceChildren(...printed.map((proof) => {
      const row = document.createElement('li');
      row.setAttribute('aria-label', `${proof.strip}: front ${proof.front}, back ${proof.back}`);
      const carrier = textElement('span', 'receipt-strip', proof.strip);
      if (proof.proofIndex) carrier.append(textElement('small', '', '↻'));
      row.append(carrier, textElement('span', 'front-word', proof.front), textElement('span', 'back-word', proof.back));
      return row;
    }));
  }

  return {
    show, render, renderEdition,
    focusTile: (index) => tiles[index]?.focus({ preventScroll: true }),
    focusHeading: () => title.focus({ preventScroll: true }),
    focusCheck: () => check.focus({ preventScroll: true }),
  };
}
