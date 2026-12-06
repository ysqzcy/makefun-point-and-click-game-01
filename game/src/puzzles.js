// Puzzles: what happens when Wren acts on a hotspot. Every rule follows
// the story, never "combine everything with everything": a key opens a
// door, oil feeds a lamp, a flame lights it — and a wrong pairing answers
// in character instead of silently failing.

import { marlowGreeting, lookLine, sayLines } from './dialogue.js';

// Wren arrives at a hotspot with nothing selected: look, talk, or take.
export function actOnHotspot(state, hotspotId, renderDialogue, renderInventory, playSound) {
  switch (hotspotId) {
    case 'marlow': {
      state.hasTalkedToMarlow = true;
      playSound('talk');
      sayLines(state, marlowGreeting(state), renderDialogue);
      return;
    }
    case 'keyHook': {
      state.hasBrassKey = true;
      state.inventory.push({ id: 'brassKey', name: 'Brass Key', glyph: '🔑' });
      playSound('take');
      sayLines(state, [
        { speaker: 'Wren', text: 'The brass key. Heavy, cold — and it fits the lamp room door, or Marlow\'s stories are lies.' },
      ], renderDialogue);
      renderInventory(state);
      return;
    }
    case 'oilCan': {
      state.hasOilCan = true;
      state.inventory.push({ id: 'oilCan', name: 'Oil Can', glyph: '🛢️' });
      playSound('take');
      sayLines(state, [
        { speaker: 'Wren', text: 'The oil can, full to the brim. The lamp is thirsty — let\'s fix that.' },
      ], renderDialogue);
      renderInventory(state);
      return;
    }
    case 'matches': {
      state.hasMatches = true;
      state.inventory.push({ id: 'matches', name: 'Matches', glyph: '🔥' });
      playSound('take');
      sayLines(state, [
        { speaker: 'Wren', text: 'Matches, dry as bone. One spark and the lamp wakes up.' },
      ], renderDialogue);
      renderInventory(state);
      return;
    }
    default:
      // Lamp, door, ship and gull: looking is the action.
      playSound('look');
      sayLines(state, [lookLine(hotspotId, state)], renderDialogue);
  }
}

// Wren arrives at a hotspot carrying a selected item: try to use it there.
export function useItemOnHotspot(state, itemId, hotspotId, renderDialogue, renderInventory, playSound) {
  const wrong = (text) => {
    playSound('wrong');
    sayLines(state, [{ speaker: 'Wren', text }], renderDialogue);
  };

  if (itemId === 'brassKey' && hotspotId === 'lampRoomDoor') {
    if (state.lampRoomUnlocked) {
      wrong('The door is already open. The key has done its work.');
      return;
    }
    state.lampRoomUnlocked = true;
    removeFromInventory(state, 'brassKey');
    playSound('unlock');
    sayLines(state, [
      { speaker: 'Wren', text: 'The key turns — the padlock clicks open. The lamp room smells of oil and old rain.' },
      { speaker: 'Old Marlow', text: 'There. The oil can\'s on the shelf inside, girl. Mind the step.' },
    ], renderDialogue);
    renderInventory(state);
    return;
  }

  if (itemId === 'oilCan' && hotspotId === 'lamp') {
    if (state.lampOiled) {
      wrong('The lamp is already full. Any more oil and it will spill down the tower.');
      return;
    }
    state.lampOiled = true;
    removeFromInventory(state, 'oilCan');
    playSound('pour');
    sayLines(state, [
      { speaker: 'Wren', text: 'Oil glugs into the lamp\'s belly. It drinks it down like it has been thirsty for a year.' },
    ], renderDialogue);
    renderInventory(state);
    return;
  }

  if (itemId === 'matches' && hotspotId === 'lamp') {
    if (!state.lampOiled) {
      wrong('Strike a match now and it will burn down to my fingers — the lamp is dry. Oil first, then a flame. Marlow said so.');
      return;
    }
    if (state.lampLit) {
      wrong('The lamp is already burning. No need to waste a good match.');
      return;
    }
    state.lampLit = true;
    removeFromInventory(state, 'matches');
    playSound('light');
    sayLines(state, [
      { speaker: 'Wren', text: 'The wick catches — and the light comes home. Gull Rock burns again.' },
    ], renderDialogue);
    renderInventory(state);
    return;
  }

  // Every other pairing is a story answer, not a dead end.
  const mismatchLines = {
    brassKey: 'The key rattles uselessly. It opens one door in this whole place, and this is not it.',
    oilCan: 'Pouring oil here would only make a mess Marlow would make me clean up.',
    matches: 'A match struck here would burn for a second and die, and the dark would laugh at me.',
  };
  wrong(mismatchLines[itemId] ?? 'That does nothing here.');
}

function removeFromInventory(state, itemId) {
  state.inventory = state.inventory.filter((item) => item.id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}
