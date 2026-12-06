// The whole game state in one small object, so every other file reads the
// same truth: what Wren carries, what the lighthouse remembers, and where
// the story stands.

export function createInitialState() {
  return {
    // Story flags. Marlow's lines and the puzzles read these, never the
    // other way round: the story drives what can happen.
    hasTalkedToMarlow: false,
    hasBrassKey: false,
    lampRoomUnlocked: false,
    hasOilCan: false,
    lampOiled: false,
    hasMatches: false,
    lampLit: false,
    endingShown: false,

    // Wren walks to a hotspot before acting on it, so a click answers at
    // once with movement and then the action lands when she arrives.
    wrenX: 300,
    wrenY: 560,
    wrenTargetX: null,
    wrenFacing: 1,
    walking: false,
    pendingAction: null,

    // Inventory: the items Wren carries, in the order she picked them up.
    // The strip always shows two slots at least; empty ones stay dashed.
    inventory: [],
    selectedItem: null,

    // Dialogue: a queue of { speaker, text } lines; the box shows the
    // first and advances on click or Enter.
    dialogueQueue: [],
    dialogueOpen: false,

    // One-line narration shown while Wren walks or after an action.
    statusText: 'Dusk on Gull Rock. The lamp is dark, and the mail ship is due.',
  };
}

// A fresh state for "Play again": same shape, nothing carried over.
export function resetState(state) {
  const fresh = createInitialState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
