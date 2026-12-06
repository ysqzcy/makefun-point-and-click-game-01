// Draws the people of Gull Rock: Wren the apprentice, Old Marlow the
// keeper, and the gull that nests on the cottage roof. Each reads by
// silhouette — Wren by her red scarf, Marlow by his grey beard and lantern.

export const MARLOW_SPOT = { x: 620, y: 560 };
export const GULL_SPOT = { x: 300, y: 404 };

export function paintCharacters(ctx, state, timeMs) {
  paintGull(ctx, timeMs);
  paintMarlow(ctx, state, timeMs);
  paintWren(ctx, state, timeMs);
}

function paintWren(ctx, state, timeMs) {
  // Wren: small, quick, red scarf fluttering. She bobs while she walks.
  const x = state.wrenX;
  const groundY = state.wrenY;
  const bob = state.walking ? Math.abs(Math.sin(timeMs / 110)) * 4 : Math.sin(timeMs / 900) * 1.5;
  const y = groundY - bob;
  const facing = state.wrenFacing;

  // Legs: two steps alternating while walking.
  const step = state.walking ? Math.sin(timeMs / 110) * 7 : 0;
  ctx.strokeStyle = '#2e2620';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - 26);
  ctx.lineTo(x - 5 + step, y);
  ctx.moveTo(x, y - 26);
  ctx.lineTo(x + 5 - step, y);
  ctx.stroke();

  // Coat: deep teal, flared at the hem.
  ctx.fillStyle = '#2f6d6a';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 26);
  ctx.lineTo(x + 13, y - 26);
  ctx.lineTo(x + 17, y - 62);
  ctx.lineTo(x - 17, y - 62);
  ctx.closePath();
  ctx.fill();

  // Head and hair bun.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(x, y - 72, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(x, y - 76, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 9 * facing, y - 84, 5, 0, Math.PI * 2);
  ctx.fill();

  // Red scarf: the silhouette that says "Wren" from across the scene.
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 60);
  ctx.quadraticCurveTo(x - 26 - facing * 8, y - 56, x - 30 - facing * 10, y - 44 + Math.sin(timeMs / 300) * 3);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.arc(x, y - 60, 7, 0, Math.PI * 2);
  ctx.fill();

  // Arm reaching toward where she faces.
  ctx.strokeStyle = '#2f6d6a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 6 * facing, y - 52);
  ctx.lineTo(x + 18 * facing, y - 40);
  ctx.stroke();
}

function paintMarlow(ctx, state, timeMs) {
  // Old Marlow: broad, grey-bearded, leaning on his stick, lantern at his
  // feet. He stands by the path and watches the sea — and Wren.
  const x = MARLOW_SPOT.x;
  const y = MARLOW_SPOT.y;
  const sway = Math.sin(timeMs / 1400) * 1.5;

  // Stick.
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 26, y - 78);
  ctx.lineTo(x + 30, y);
  ctx.stroke();

  // Long coat, dark brown.
  ctx.fillStyle = '#4a3826';
  ctx.beginPath();
  ctx.moveTo(x - 20, y);
  ctx.lineTo(x - 16, y - 74);
  ctx.lineTo(x + 16, y - 74);
  ctx.lineTo(x + 20, y);
  ctx.closePath();
  ctx.fill();

  // Grey beard, down to his chest.
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 78);
  ctx.lineTo(x + 9, y - 78);
  ctx.lineTo(x + 5, y - 52);
  ctx.lineTo(x - 5, y - 52);
  ctx.closePath();
  ctx.fill();

  // Head, cap and face turned toward Wren.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 86, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c1e';
  ctx.beginPath();
  ctx.arc(x, y - 92, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 14, y - 94, 28, 5);

  // His lantern glows at his feet: the old keeper never walks dark.
  const glow = ctx.createRadialGradient(x - 26, y - 8, 2, x - 26, y - 8, 40);
  glow.addColorStop(0, 'rgba(255, 215, 106, 0.5)');
  glow.addColorStop(1, 'rgba(255, 215, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 66, y - 48, 80, 80);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(x - 32, y - 18, 12, 18);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(x - 30, y - 15, 8, 12);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 18);
  ctx.lineTo(x - 26, y - 24);
  ctx.stroke();

  // When the lamp is lit he raises his stick: a small cheer, wordless.
  if (state.lampLit) {
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 26, y - 78);
    ctx.lineTo(x + 44, y - 108 + sway);
    ctx.stroke();
  }
}

function paintGull(ctx, timeMs) {
  // The gull on the cottage roof: it watches everything and says nothing.
  const x = GULL_SPOT.x;
  const y = GULL_SPOT.y + Math.sin(timeMs / 700) * 1.5;
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 14, y - 8, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 9);
  ctx.lineTo(x + 28, y - 6);
  ctx.lineTo(x + 20, y - 5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.arc(x + 15, y - 10, 1.8, 0, Math.PI * 2);
  ctx.fill();
}
