// Dialogue: every line anyone says, and the box that shows it one line at
// a time. Marlow remembers what Wren has done — his greeting changes with
// the story flags, so talking to him twice is never the same conversation.

// Marlow's greeting, chosen by how far the lamp is from burning again.
export function marlowGreeting(state) {
  if (state.lampLit) {
    return [
      { speaker: 'Old Marlow', text: 'There she burns, Wren. Your mother would have been proud — she lit this lamp on worse nights than this.' },
      { speaker: 'Wren', text: 'Three blasts from the Sable. She saw us.' },
      { speaker: 'Old Marlow', text: 'Aye. Gull Rock stands another night. Now come inside, girl — the kettle is on, and you have earned the warm seat.' },
    ];
  }
  if (state.lampOiled) {
    return [
      { speaker: 'Old Marlow', text: 'Oil in the lamp — good. Now a flame, and mind the wick. The matches are on the cottage window sill, where they always are.' },
      { speaker: 'Wren', text: 'And if the wick catches wrong?' },
      { speaker: 'Old Marlow', text: 'Then you trim it and try again. A keeper is just someone who tries again.' },
    ];
  }
  if (state.hasOilCan) {
    return [
      { speaker: 'Old Marlow', text: 'Oil in hand — good. Pour it into the great lamp, up in the lamp room, and mind your step on the stairs.' },
      { speaker: 'Wren', text: 'And then a flame?' },
      { speaker: 'Old Marlow', text: 'Then a flame. The matches are on the cottage window sill. One spark, girl — that is all it takes.' },
    ];
  }
  if (state.lampRoomUnlocked) {
    return [
      { speaker: 'Old Marlow', text: 'Door\'s open. The oil can is on the shelf inside — mind the step, the floor\'s uneven there.' },
      { speaker: 'Wren', text: 'Why do you keep the oil locked up at all?' },
      { speaker: 'Old Marlow', text: 'Because the last gull that got at it drank half a can and flew in circles for a week.' },
    ];
  }
  if (state.hasBrassKey) {
    return [
      { speaker: 'Old Marlow', text: 'That\'s the key. The lamp room door, at the foot of the tower — it sticks, so give it your shoulder.' },
    ];
  }
  return [
    { speaker: 'Old Marlow', text: 'Wren. The lamp\'s gone dark, and the mail ship Sable is due before dawn. My knee won\'t take the stairs tonight — this one\'s yours.' },
    { speaker: 'Wren', text: 'What does the lamp need?' },
    { speaker: 'Old Marlow', text: 'Oil first, then a flame. The oil can\'s in the lamp room, and the door\'s locked — the brass key hangs on the hook by the cottage door.' },
  ];
}

// Wren's one-line narration when she looks at something.
export function lookLine(hotspotId, state) {
  switch (hotspotId) {
    case 'marlow':
      return { speaker: 'Wren', text: state.hasTalkedToMarlow
        ? 'Marlow, watching the sea like it owes him an apology.'
        : 'Old Marlow, keeper of Gull Rock for forty years. His knee is bad tonight — that is why this is my job.' };
    case 'keyHook':
      return { speaker: 'Wren', text: state.hasBrassKey
        ? 'The hook where the brass key hung. It is empty now.'
        : 'The brass key, hanging by the cottage door. It opens the lamp room.' };
    case 'lampRoomDoor':
      return { speaker: 'Wren', text: state.lampRoomUnlocked
        ? 'The lamp room door stands open. The oil can waits on the shelf inside.'
        : 'The lamp room door. Locked tight, with a brass padlock the size of my fist.' };
    case 'oilCan':
      return { speaker: 'Wren', text: 'The oil can — heavy, dented, and full. Exactly what a dark lamp needs.' };
    case 'lamp':
      return { speaker: 'Wren', text: state.lampLit
        ? 'The lamp burns bright. From the sea it must look like a second sun.'
        : state.lampOiled
          ? 'The lamp is oiled and waiting. It only needs a flame now.'
          : 'The great lamp, dark and cold. No ship can find Gull Rock while it sleeps.' };
    case 'matches':
      return { speaker: 'Wren', text: state.hasMatches
        ? 'The matches are in my satchel. One of them is going to wake this lamp.'
        : 'A box of matches on the cottage window sill, next to Marlow\'s cold tea.' };
    case 'ship':
      return { speaker: 'Wren', text: 'The mail ship Sable, out on the horizon. She carries letters for the whole coast — and she is steering by our light.' };
    case 'gull':
      return { speaker: 'Wren', text: 'The gull on the roof. It once drank lamp oil and flew in circles for a week. Marlow still tells that story.' };
    default:
      return { speaker: 'Wren', text: 'Just the cliff, the sea, and the dark tower.' };
  }
}

// Queues lines into the dialogue box and shows the first one.
export function sayLines(state, lines, renderDialogue) {
  state.dialogueQueue = [...lines];
  state.dialogueOpen = true;
  showNextLine(state, renderDialogue);
}

// Shows the next queued line, or closes the box when the queue is empty.
export function showNextLine(state, renderDialogue) {
  const next = state.dialogueQueue.shift();
  if (!next) {
    state.dialogueOpen = false;
    renderDialogue(state, null);
    return;
  }
  renderDialogue(state, next);
}
