'use strict';

const PLATES = [
  {
    title: 'Galley raid',
    strip: 'PIRATE',
    caption: 'The first plate came from a ship’s galley, dusted with flour.',
    proofs: [{
      front: { word: 'PIE', clue: 'Dessert baked in a crust.' },
      back: { word: 'TAR', clue: 'Black stuff spread on roads.' },
      impression: 'A pie up front. Tar on the reverse. Mind which side you taste.',
    }],
  },
  {
    title: 'Track marks',
    strip: 'FOOTSTEP',
    caption: 'Two T’s in the same strip. Which one leaves the right trace?',
    proofs: [{
      front: { word: 'FOOT', clue: 'What you put in a sock.' },
      back: { word: 'PEST', clue: 'An unwelcome critter in the pantry.' },
      impression: 'Use the second T: a PEST, not a parade of PETS.',
    }],
  },
  {
    title: 'Field notes',
    strip: 'DREAMER',
    caption: 'A curious impression from the far side of the riverbank.',
    proofs: [{
      front: { word: 'RAM', clue: 'A male sheep.' },
      back: { word: 'REED', clue: 'A tall, hollow-stemmed plant by the water.' },
      impression: 'A ram slips through the reeds without waking the dreamer.',
    }],
  },
  {
    title: 'The decoy',
    strip: 'TREASURY',
    caption: 'Someone left a tea service in the vault. How suspicious.',
    proofs: [{
      front: { word: 'TRAY', clue: 'What a server uses to carry several cups.' },
      back: { word: 'RUSE', clue: 'A trick meant to fool someone.' },
      impression: 'The tray was a ruse. The good silver was never in the vault.',
    }],
  },
  {
    title: 'Cold embers',
    strip: 'FIREPLACE',
    caption: 'There’s more than soot at the back of the hearth.',
    proofs: [{
      front: { word: 'FILE', clue: 'A tool with a rough face, used to smooth metal.' },
      back: { word: 'CAPER', clue: 'A mischievous escapade.' },
      impression: 'A file in the fireplace. A caper in the making.',
    }],
  },
  {
    title: 'Double exposure',
    strip: 'SPOTLIGHTS',
    caption: 'This plate takes two impressions. Set the first one.',
    proofs: [
      {
        front: { word: 'LIGHT', clue: 'What lets you see in the dark.' },
        back: { word: 'STOPS', clue: 'Comes to a halt.' },
        impression: 'Hold that setting. The next proof uses the same strip.',
      },
      {
        front: { word: 'SLIGHT', clue: 'Small in degree, like a faint chance.' },
        back: { word: 'STOP', clue: 'A place where a bus picks up riders.' },
        impression: 'One S moved across. It changed both meanings at once.',
      },
    ],
  },
];

const PROOF_COUNT = PLATES.reduce((total, plate) => total + plate.proofs.length, 0);
