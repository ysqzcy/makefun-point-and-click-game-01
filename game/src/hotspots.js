// Hotspots: the things in the scene a player can click. Each one knows
// where it is, when it can be seen, what it is called, and where Wren
// should stand to reach it.

import { LAMP_ROOM_DOOR } from './scene.js';
import { MARLOW_SPOT, GULL_SPOT } from './characters.js';

export function listHotspots(state) {
  const spots = [
    {
      id: 'marlow',
      label: 'Old Marlow',
      x: MARLOW_SPOT.x, y: MARLOW_SPOT.y - 50, radius: 58,
      standX: MARLOW_SPOT.x - 90, standY: MARLOW_SPOT.y,
      visible: true,
    },
    {
      id: 'keyHook',
      label: 'Brass Key',
      x: 356, y: 516, radius: 34,
      standX: 400, standY: 580,
      visible: !state.hasBrassKey,
    },
    {
      id: 'lampRoomDoor',
      label: 'Lamp Room Door',
      x: LAMP_ROOM_DOOR.x + LAMP_ROOM_DOOR.w / 2,
      y: LAMP_ROOM_DOOR.y + LAMP_ROOM_DOOR.h / 2,
      radius: 62,
      standX: 800, standY: 560,
      visible: true,
    },
    {
      id: 'oilCan',
      label: 'Oil Can',
      x: LAMP_ROOM_DOOR.x + 42, y: LAMP_ROOM_DOOR.y + 100, radius: 34,
      standX: 800, standY: 560,
      visible: state.lampRoomUnlocked && !state.hasOilCan,
    },
    {
      id: 'lamp',
      label: 'The Great Lamp',
      x: 920, y: 123, radius: 70,
      standX: 800, standY: 560,
      visible: true,
    },
    {
      id: 'matches',
      label: 'Matches',
      x: 258, y: 556, radius: 30,
      standX: 320, standY: 580,
      visible: !state.hasMatches,
    },
    {
      id: 'ship',
      label: 'The Mail Ship',
      x: 1080, y: 452, radius: 56,
      standX: 900, standY: 600,
      visible: true,
    },
    {
      id: 'gull',
      label: 'The Gull',
      x: GULL_SPOT.x + 10, y: GULL_SPOT.y - 4, radius: 30,
      standX: 360, standY: 560,
      visible: true,
    },
  ];
  return spots.filter((spot) => spot.visible);
}

// The topmost hotspot under a canvas point, or null when the click lands
// on plain scenery. Later spots win, so small items beat the big lamp.
export function hotspotAt(state, canvasX, canvasY) {
  const spots = listHotspots(state);
  for (let i = spots.length - 1; i >= 0; i--) {
    const spot = spots[i];
    const dx = canvasX - spot.x;
    const dy = canvasY - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

// Draws each hotspot's soft pulsing ring, so the scene always shows what
// can be touched. The hovered one glows brighter and gets a solid ring.
export function paintHotspotRings(ctx, state, hoveredId, timeMs) {
  for (const spot of listHotspots(state)) {
    const pulse = 0.45 + 0.25 * Math.sin(timeMs / 500 + spot.x);
    const isHovered = spot.id === hoveredId;
    ctx.strokeStyle = isHovered ? 'rgba(255, 215, 106, 0.95)' : `rgba(255, 215, 106, ${pulse})`;
    ctx.lineWidth = isHovered ? 3 : 2;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.radius * (isHovered ? 1.05 : 0.92), 0, Math.PI * 2);
    ctx.stroke();
    // A small dot at the centre, so the ring reads as a button, not a halo.
    ctx.fillStyle = isHovered ? 'rgba(255, 215, 106, 0.95)' : `rgba(255, 215, 106, ${pulse})`;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}
