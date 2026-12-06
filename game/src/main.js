// The Last Light of Gull Rock — entry point. Boots the canvas scene,
// runs the render loop, and wires mouse and keyboard input to the
// hotspots, the dialogue box and the inventory strip.

import { createInitialState, resetState } from './state.js';
import { paintScene } from './scene.js';
import { paintCharacters } from './characters.js';
import { listHotspots, hotspotAt, paintHotspotRings } from './hotspots.js';
import { sayLines, showNextLine } from './dialogue.js';
import { actOnHotspot, useItemOnHotspot } from './puzzles.js';
import { renderInventorySlots, toggleSelectedItem } from './inventory.js';
import { eventToCanvasPoint, updateHover, showFocusedHotspot, hideHoverLabel } from './cursor.js';
import { playSound } from './audio.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dialogueBox = document.getElementById('dialogue');
const speakerElement = document.getElementById('speaker');
const lineElement = document.getElementById('line');
const slotsElement = document.getElementById('slots');
const hoverLabel = document.getElementById('hoverLabel');
const endingCard = document.getElementById('ending');
const playAgainButton = document.getElementById('playAgain');
const statusElement = document.getElementById('status');
const selectedHint = document.getElementById('selectedHint');

const state = createInitialState();
let hoveredHotspot = null;
let focusedHotspotIndex = -1;
let typewriterTimer = null;

bootGame();

function bootGame() {
  renderInventory();
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('mousemove', onCanvasMouseMove);
  canvas.addEventListener('mouseleave', () => hideHoverLabel(canvas, hoverLabel));
  dialogueBox.addEventListener('click', advanceDialogue);
  playAgainButton.addEventListener('click', restartGame);
  document.addEventListener('keydown', onKeyDown);
  requestAnimationFrame(renderLoop);
  announceStatus(state.statusText);
}

// ---- rendering ----------------------------------------------------------

function renderLoop(timeMs) {
  stepWren(timeMs);
  paintScene(ctx, state, timeMs);
  paintCharacters(ctx, state, timeMs);
  paintHotspotRings(ctx, state, hoveredHotspot ? hoveredHotspot.id : null, timeMs);
  requestAnimationFrame(renderLoop);
}

// Moves Wren toward her target a little each frame; when she arrives, the
// action she was walking to finally happens, so clicks answer at once.
function stepWren(timeMs) {
  if (state.wrenTargetX === null) {
    state.walking = false;
    return;
  }
  const speed = 4.2;
  const dx = state.wrenTargetX - state.wrenX;
  if (Math.abs(dx) <= speed) {
    state.wrenX = state.wrenTargetX;
    state.wrenTargetX = null;
    state.walking = false;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action) action();
    return;
  }
  state.walking = true;
  state.wrenFacing = dx > 0 ? 1 : -1;
  state.wrenX += Math.sign(dx) * speed;
  if (Math.floor(timeMs / 220) !== Math.floor((timeMs - 16) / 220)) playSound('walk');
}

// ---- input: mouse -------------------------------------------------------

function onCanvasMouseMove(event) {
  const point = eventToCanvasPoint(canvas, event);
  hoveredHotspot = updateHover(state, canvas, hoverLabel, point.x, point.y);
}

function onCanvasClick(event) {
  if (state.dialogueOpen) {
    advanceDialogue();
    return;
  }
  const point = eventToCanvasPoint(canvas, event);
  const spot = hotspotAt(state, point.x, point.y);
  if (!spot) {
    state.selectedItem = null;
    renderInventory();
    return;
  }
  walkToHotspotAndAct(spot);
}

// Walks Wren to the hotspot, then acts: uses the selected item there, or
// acts on the hotspot itself.
function walkToHotspotAndAct(spot) {
  const itemId = state.selectedItem;
  state.wrenTargetX = spot.standX;
  state.pendingAction = () => {
    if (itemId) {
      useItemOnHotspot(state, itemId, spot.id, renderDialogue, renderInventory, playSound);
    } else {
      actOnHotspot(state, spot.id, renderDialogue, renderInventory, playSound);
    }
    state.selectedItem = null;
    renderInventory();
    checkEnding();
  };
}

// ---- input: keyboard ----------------------------------------------------

function onKeyDown(event) {
  if (event.key === 'Enter' || event.key === ' ') {
    if (state.dialogueOpen) {
      event.preventDefault();
      advanceDialogue();
    } else if (focusedHotspotIndex >= 0) {
      const spot = listHotspots(state)[focusedHotspotIndex];
      if (spot) walkToHotspotAndAct(spot);
    }
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    cycleFocusedHotspot(event.shiftKey ? -1 : 1);
    return;
  }
  if (event.key === 'Escape') {
    state.selectedItem = null;
    focusedHotspotIndex = -1;
    hideHoverLabel(canvas, hoverLabel);
    renderInventory();
  }
  const number = Number.parseInt(event.key, 10);
  if (number >= 1 && number <= 9) {
    const spot = listHotspots(state)[number - 1];
    if (spot) {
      focusedHotspotIndex = number - 1;
      showFocusedHotspot(state, canvas, hoverLabel, spot);
    }
  }
}

function cycleFocusedHotspot(direction) {
  const spots = listHotspots(state);
  if (spots.length === 0) return;
  focusedHotspotIndex = (focusedHotspotIndex + direction + spots.length) % spots.length;
  showFocusedHotspot(state, canvas, hoverLabel, spots[focusedHotspotIndex]);
}

// ---- dialogue box -------------------------------------------------------

function renderDialogue(nextState, line) {
  if (!line) {
    dialogueBox.hidden = true;
    return;
  }
  dialogueBox.hidden = false;
  speakerElement.textContent = line.speaker;
  typeLine(line.text);
}

function typeLine(text) {
  if (typewriterTimer) clearInterval(typewriterTimer);
  lineElement.textContent = '';
  lineElement.dataset.full = text;
  let shown = 0;
  typewriterTimer = setInterval(() => {
    shown += 2;
    lineElement.textContent = text.slice(0, shown);
    if (shown >= text.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 18);
}

function advanceDialogue() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
    lineElement.textContent = currentDialogueText();
    return;
  }
  showNextLine(state, renderDialogue);
}

function currentDialogueText() {
  // The full text of the line being typed: the queue's head was already
  // shifted off, so it lives in the box's own speaker/text pair.
  return lineElement.dataset.full ?? lineElement.textContent;
}

// ---- inventory and status -----------------------------------------------

function onSelectInventoryItem(itemId) {
  toggleSelectedItem(state, itemId);
  playSound('look');
  renderInventory();
}

function renderInventory() {
  renderInventorySlots(state, slotsElement, onSelectInventoryItem);
  selectedHint.textContent = state.selectedItem
    ? 'holding it — now click where to use it'
    : 'click an item, then click where to use it';
}

function announceStatus(text) {
  state.statusText = text;
  statusElement.textContent = text;
}

// ---- ending ---------------------------------------------------------------

function checkEnding() {
  if (state.lampLit && !state.endingShown) {
    state.endingShown = true;
    setTimeout(() => {
      endingCard.hidden = false;
      announceStatus('The lamp is lit. Gull Rock stands.');
    }, 1400);
  }
}

function restartGame() {
  resetState(state);
  endingCard.hidden = true;
  dialogueBox.hidden = true;
  focusedHotspotIndex = -1;
  renderInventory();
  announceStatus(state.statusText);
  sayLines(state, [
    { speaker: 'Wren', text: 'Dusk on Gull Rock again. The lamp is dark, and the mail ship is due.' },
  ], renderDialogue);
}
