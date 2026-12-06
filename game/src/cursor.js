// Cursor feedback: the pointer says what answers back. Hovering a
// hotspot turns the cursor into a hand and shows the hotspot's name beside
// it; anywhere else the cursor is the plain arrow and the label hides.

import { hotspotAt } from './hotspots.js';

// Converts a mouse event into canvas coordinates (the canvas is scaled to
// fit the window, so client pixels and canvas pixels differ).
export function eventToCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

// Recomputes the hovered hotspot for a mouse position and updates the
// cursor and the floating label. Returns the hotspot, or null.
export function updateHover(state, canvas, labelElement, canvasX, canvasY) {
  const spot = hotspotAt(state, canvasX, canvasY);
  if (spot) {
    canvas.style.cursor = state.selectedItem ? 'copy' : 'pointer';
    labelElement.hidden = false;
    labelElement.textContent = state.selectedItem
      ? `Use ${itemName(state)} on ${spot.label}`
      : spot.label;
    const rect = canvas.getBoundingClientRect();
    labelElement.style.left = `${((canvasX / canvas.width) * rect.width) + rect.left - canvas.getBoundingClientRect().left}px`;
    labelElement.style.top = `${(canvasY / canvas.height) * rect.height}px`;
  } else {
    canvas.style.cursor = 'default';
    labelElement.hidden = true;
  }
  return spot;
}

function itemName(state) {
  const item = state.inventory.find((entry) => entry.id === state.selectedItem);
  return item ? item.name : 'item';
}

// Keyboard users cycle hotspots instead of hovering: the label names the
// focused one and the canvas cursor follows it.
export function showFocusedHotspot(state, canvas, labelElement, spot) {
  canvas.style.cursor = 'pointer';
  labelElement.hidden = false;
  labelElement.textContent = state.selectedItem
    ? `Use ${itemName(state)} on ${spot.label} (Enter)`
    : `${spot.label} (Enter)`;
  const rect = canvas.getBoundingClientRect();
  labelElement.style.left = `${(spot.x / canvas.width) * rect.width}px`;
  labelElement.style.top = `${(spot.y / canvas.height) * rect.height}px`;
}

export function hideHoverLabel(canvas, labelElement) {
  canvas.style.cursor = 'default';
  labelElement.hidden = true;
}
