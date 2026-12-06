// Inventory: the satchel strip along the bottom of the screen. It shows
// what Wren carries, lets her pick one item up to use, and always keeps
// two empty slots visible so the strip reads as a strip even at the start.

const SLOT_COUNT = 4;

export function renderInventorySlots(state, slotsElement, onSelectItem) {
  slotsElement.replaceChildren();
  for (let i = 0; i < SLOT_COUNT; i++) {
    const item = state.inventory[i];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot' + (item ? '' : ' empty');
    if (item) {
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = item.glyph;
      const name = document.createElement('span');
      name.textContent = item.name;
      slot.append(glyph, name);
      slot.setAttribute('aria-label', `Use ${item.name}`);
      if (state.selectedItem === item.id) slot.classList.add('selected');
      slot.addEventListener('click', () => onSelectItem(item.id));
    } else {
      slot.textContent = '· · ·';
      slot.setAttribute('aria-label', 'Empty satchel slot');
      slot.disabled = true;
    }
    slotsElement.append(slot);
  }
}

// Toggles which item Wren is holding ready to use; clicking the same item
// again puts it away.
export function toggleSelectedItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  return state.selectedItem;
}
