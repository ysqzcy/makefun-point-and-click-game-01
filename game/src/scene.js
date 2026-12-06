// Paints the static cliff-top scene: dusk sky, sea, rocks, the lighthouse
// tower and the keeper's cottage. Everything is drawn with canvas paths and
// gradients, so the game ships no image files at all.

const SKY_TOP = '#1c2a52';
const SKY_MID = '#5d4a7d';
const SKY_LOW = '#e08a4c';
const SEA_DARK = '#1e3a5c';
const SEA_LIGHT = '#3f6d8f';
const CLIFF = '#3a2f28';
const CLIFF_LIGHT = '#57443a';
const TOWER = '#e9ddc4';
const TOWER_SHADE = '#c9b896';
const ROOF = '#7d3b2e';
const WINDOW_GLOW = '#ffd76a';

// The lamp room door on the tower, and the cottage door: the two doors the
// player can read at a glance. Hotspot code uses these same rectangles.
export const LAMP_ROOM_DOOR = { x: 872, y: 300, w: 78, h: 128 };
export const COTTAGE_DOOR = { x: 268, y: 470, w: 64, h: 110 };

export function paintScene(ctx, state, timeMs) {
  paintSky(ctx, timeMs);
  paintSea(ctx, timeMs);
  paintDistantShip(ctx, timeMs);
  paintCliff(ctx);
  paintCottage(ctx, state);
  paintLighthouse(ctx, state, timeMs);
  paintForegroundGrass(ctx, timeMs);
}

function paintSky(ctx, timeMs) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_LOW);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 520);

  // Low sun sinking into the horizon, and a few early stars overhead.
  const sun = ctx.createRadialGradient(1010, 430, 8, 1010, 430, 130);
  sun.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
  sun.addColorStop(0.35, 'rgba(255, 170, 90, 0.55)');
  sun.addColorStop(1, 'rgba(255, 170, 90, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(860, 280, 300, 300);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(1010, 430, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  const stars = [[90, 70], [210, 40], [330, 90], [470, 55], [620, 80], [760, 45], [900, 95], [1120, 60], [1210, 130], [40, 150]];
  for (const [x, y] of stars) {
    const twinkle = 0.5 + 0.4 * Math.sin(timeMs / 700 + x);
    ctx.globalAlpha = twinkle;
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.globalAlpha = 1;

  // Two slow clouds catching the last light.
  paintCloud(ctx, 220, 130, 1, '#8a6a9a');
  paintCloud(ctx, 700, 90, 0.7, '#7d5f8c');
}

function paintCloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.75;
  ctx.beginPath();
  ctx.ellipse(x, y, 90 * scale, 18 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 55 * scale, y + 6 * scale, 60 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 60 * scale, y + 8 * scale, 55 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function paintSea(ctx, timeMs) {
  const sea = ctx.createLinearGradient(0, 470, 0, 640);
  sea.addColorStop(0, SEA_LIGHT);
  sea.addColorStop(1, SEA_DARK);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 470, 1280, 170);

  // Sun glitter on the water, shimmering slowly.
  ctx.fillStyle = 'rgba(255, 205, 110, 0.5)';
  for (let i = 0; i < 7; i++) {
    const w = 60 + 40 * Math.sin(timeMs / 900 + i * 1.7);
    const x = 960 + (i - 3) * 34;
    ctx.fillRect(x - w / 2, 486 + i * 18, w, 4);
  }

  // Wave lines drifting left.
  ctx.strokeStyle = 'rgba(210, 230, 245, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 505 + row * 32;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 40) {
      const wave = Math.sin((x + timeMs / 28) / 90 + row * 2) * 5;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

function paintDistantShip(ctx, timeMs) {
  // The mail ship Sable, small on the horizon: the reason the lamp matters.
  const bob = Math.sin(timeMs / 800) * 2;
  const x = 1080;
  const y = 452 + bob;
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.moveTo(x - 46, y);
  ctx.lineTo(x + 46, y);
  ctx.lineTo(x + 34, y + 12);
  ctx.lineTo(x - 34, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 6, y - 34, 5, 34);
  ctx.fillRect(x + 12, y - 24, 4, 24);
  ctx.fillStyle = '#e8d9a8';
  ctx.fillRect(x - 2, y - 30, 16, 10);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.ellipse(x, y + 16, 60, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintCliff(ctx) {
  ctx.fillStyle = CLIFF;
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(0, 800);
  ctx.lineTo(1280, 800);
  ctx.lineTo(1280, 600);
  ctx.lineTo(980, 585);
  ctx.lineTo(760, 610);
  ctx.lineTo(520, 590);
  ctx.lineTo(300, 615);
  ctx.lineTo(120, 600);
  ctx.closePath();
  ctx.fill();

  // Lighter rock edges and tufts the eye can rest on.
  ctx.fillStyle = CLIFF_LIGHT;
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(300, 615);
  ctx.lineTo(520, 590);
  ctx.lineTo(760, 610);
  ctx.lineTo(980, 585);
  ctx.lineTo(1280, 600);
  ctx.lineTo(1280, 622);
  ctx.lineTo(980, 607);
  ctx.lineTo(760, 632);
  ctx.lineTo(520, 612);
  ctx.lineTo(300, 637);
  ctx.lineTo(0, 662);
  ctx.closePath();
  ctx.fill();
}

function paintCottage(ctx, state) {
  // Keeper's cottage, left of the tower, one warm window lit.
  const x = 210;
  const y = 470;
  ctx.fillStyle = '#6d5138';
  ctx.fillRect(x, y, 180, 130);
  ctx.fillStyle = ROOF;
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 4);
  ctx.lineTo(x + 90, y - 62);
  ctx.lineTo(x + 198, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a2f24';
  ctx.fillRect(x + 158, y - 92, 22, 52);

  // Window glow: warm, the cottage is lived in.
  ctx.fillStyle = WINDOW_GLOW;
  ctx.fillRect(x + 26, y + 34, 44, 44);
  ctx.strokeStyle = '#4a2f1c';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 26, y + 34, 44, 44);
  ctx.beginPath();
  ctx.moveTo(x + 48, y + 34);
  ctx.lineTo(x + 48, y + 78);
  ctx.moveTo(x + 26, y + 56);
  ctx.lineTo(x + 70, y + 56);
  ctx.stroke();

  // Cottage door, with the brass key hook beside it.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(COTTAGE_DOOR.x, COTTAGE_DOOR.y, COTTAGE_DOOR.w, COTTAGE_DOOR.h);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(COTTAGE_DOOR.x + 50, COTTAGE_DOOR.y + 58, 4, 0, Math.PI * 2);
  ctx.fill();

  // A box of matches on the window sill, where it always lives.
  if (!state.hasMatches) {
    ctx.fillStyle = '#8c2f26';
    ctx.fillRect(238, 548, 34, 12);
    ctx.fillStyle = '#e8d9a8';
    ctx.fillRect(238, 548, 34, 4);
  }

  paintKeyHook(ctx, state);
}

function paintKeyHook(ctx, state) {
  // The brass key hangs on a hook by the cottage door until Wren takes it.
  const hookX = 356;
  const hookY = 500;
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hookX, hookY, 8, Math.PI * 0.1, Math.PI * 1.4);
  ctx.stroke();
  if (state.hasBrassKey) return;
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(hookX, hookY + 16, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hookX, hookY + 23);
  ctx.lineTo(hookX, hookY + 40);
  ctx.moveTo(hookX, hookY + 34);
  ctx.lineTo(hookX + 8, hookY + 34);
  ctx.moveTo(hookX, hookY + 40);
  ctx.lineTo(hookX + 8, hookY + 40);
  ctx.stroke();
}

function paintLighthouse(ctx, state, timeMs) {
  // The tower: the scene's focal point, pale stone against the dusk.
  const x = 830;
  ctx.fillStyle = TOWER_SHADE;
  ctx.beginPath();
  ctx.moveTo(x, 640);
  ctx.lineTo(x + 26, 210);
  ctx.lineTo(x + 158, 210);
  ctx.lineTo(x + 184, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = TOWER;
  ctx.beginPath();
  ctx.moveTo(x + 14, 640);
  ctx.lineTo(x + 36, 210);
  ctx.lineTo(x + 148, 210);
  ctx.lineTo(x + 170, 640);
  ctx.closePath();
  ctx.fill();

  // Two red bands, so the tower reads at a glance even shrunk small.
  ctx.fillStyle = '#a84338';
  ctx.fillRect(x + 30, 330, 124, 34);
  ctx.fillRect(x + 20, 480, 144, 34);

  // Gallery railing under the lamp room.
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(x + 6, 196, 172, 14);
  ctx.fillRect(x + 10, 150, 6, 46);
  ctx.fillRect(x + 52, 150, 6, 46);
  ctx.fillRect(x + 92, 150, 6, 46);
  ctx.fillRect(x + 132, 150, 6, 46);
  ctx.fillRect(x + 168, 150, 6, 46);

  paintLampRoom(ctx, state, timeMs);
  paintLampRoomDoor(ctx, state);
}

function paintLampRoom(ctx, state, timeMs) {
  // The lamp room: dark glass until the lamp is lit, then warm and bright.
  const x = 856;
  const y = 96;
  ctx.fillStyle = '#20242e';
  ctx.fillRect(x, y, 128, 54);
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(920, 123, 6, 920, 123, 150);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.9)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(740, -30, 360, 320);
    ctx.fillStyle = '#fff2b8';
    ctx.fillRect(x + 8, y + 6, 112, 42);
    // The beam sweeps the sea once the lamp burns.
    const angle = Math.sin(timeMs / 2400) * 0.5;
    ctx.save();
    ctx.translate(920, 123);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 420, 0);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(420, -52);
    ctx.lineTo(420, 52);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (state.lampOiled) {
    ctx.fillStyle = 'rgba(255, 215, 106, 0.25)';
    ctx.fillRect(x + 8, y + 6, 112, 42);
  }
  // Lamp room glass bars.
  ctx.strokeStyle = '#10131c';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, 128, 54);
  ctx.beginPath();
  ctx.moveTo(x + 42, y);
  ctx.lineTo(x + 42, y + 54);
  ctx.moveTo(x + 85, y);
  ctx.lineTo(x + 85, y + 54);
  ctx.stroke();
  // The cap roof.
  ctx.fillStyle = ROOF;
  ctx.beginPath();
  ctx.moveTo(x - 14, y);
  ctx.lineTo(x + 64, y - 34);
  ctx.lineTo(x + 142, y);
  ctx.closePath();
  ctx.fill();
}

function paintLampRoomDoor(ctx, state) {
  // The lamp room door at the tower's foot: locked until the brass key.
  const d = LAMP_ROOM_DOOR;
  ctx.fillStyle = state.lampRoomUnlocked ? '#3a2a18' : '#4a3220';
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 3;
  ctx.strokeRect(d.x, d.y, d.w, d.h);
  if (!state.lampRoomUnlocked) {
    // Brass padlock.
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(d.x + 28, d.y + 52, 22, 26);
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(d.x + 39, d.y + 52, 9, Math.PI, 0);
    ctx.stroke();
  } else {
    // Open doorway: the oil can waits on the shelf inside.
    ctx.fillStyle = '#1c1410';
    ctx.fillRect(d.x + 8, d.y + 8, d.w - 16, d.h - 16);
    if (!state.hasOilCan) paintOilCanOnShelf(ctx, d.x + 30, d.y + 88);
  }
}

function paintOilCanOnShelf(ctx, x, y) {
  ctx.fillStyle = '#7d8894';
  ctx.fillRect(x, y, 26, 26);
  ctx.beginPath();
  ctx.moveTo(x + 26, y + 6);
  ctx.lineTo(x + 38, y - 6);
  ctx.lineTo(x + 42, y - 2);
  ctx.lineTo(x + 30, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d6874';
  ctx.fillRect(x + 8, y - 8, 10, 8);
}

function paintForegroundGrass(ctx, timeMs) {
  // A few grass tufts and stones in the foreground, swaying gently.
  ctx.strokeStyle = '#2c3a24';
  ctx.lineWidth = 3;
  const tufts = [[80, 700], [180, 760], [420, 720], [640, 770], [1180, 720], [1240, 660]];
  for (const [x, y] of tufts) {
    const sway = Math.sin(timeMs / 1100 + x) * 3;
    for (const dx of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.quadraticCurveTo(x + dx + sway, y - 14, x + dx + sway * 2, y - 24);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#4a3f36';
  ctx.beginPath();
  ctx.ellipse(540, 760, 26, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(1120, 770, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}
