/* Загружает script.js, вносит дизайнерские правки и запускает. Сам script.js не меняется.
   Работает через сервер (Live Server, GitHub Pages), но не при открытии файла двойным кликом. */
(async () => {
  const EDITS = [
    // яркость слоёв
    ["const k = (Y < 40 ? 1.9 : 1.2) * rand(.85, 1.1), j",
     "const k = (Y < 40 ? 1.5 : 1.15) * rand(.85, 1.1) * ([.6, .9, .9, .7, .55, 1.15, 1.2][cLay[id]] ?? 1), j"],
    // тихий дождь после сборки ёлки
    ["* Math.min(1, lvl + 0.2);", "* Math.min(1, lvl + 0.2) * (1 - 0.55 * clamp((now - T.tree) / 6));"],
    // звезда и свечение
    ["R = V.font * 2.2;", "R = V.font * 3;"],
    ["sprite(glow('#ffd479'), x, y, cs * 5 * (1 + 0.1 * Math.sin(now * 3)), 0.8 * sa);",
     "sprite(glow('#ffb347'), x, y, cs * 14, 0.22 * sa); sprite(glow('#ffd479'), x, y, cs * 7 * (1 + 0.1 * Math.sin(now * 2)), 0.85 * sa);"],
    // огоньки волной, тёплые цвета
    ["const a = depth * (0.55 + 0.45 * Math.sin(now * o.sp + o.ph));",
     "const a = depth * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(now * 2.2 + o.Y * 0.035), 3));"],
    ["LIGHTS = ['#ffd166', '#ff4d6d', '#4cc9f0', '#ffffff', '#ff9f1c', '#c77dff'];",
     "LIGHTS = ['#ffd166', '#ffb347', '#fff3c4', '#ff6b6b', '#ffd166'];"],
    // салюты по бокам и реже
    [": { x: rand(V.W * .12, V.W * .88), y: V.groundY, ty: rand(V.H * .1, V.H * .38),",
     ": { x: V.W * (Math.random() < .5 ? rand(.08, .26) : rand(.74, .92)), y: V.groundY, ty: rand(V.H * .2, V.H * .42),"],
    ["nextShot = now + rand(1.1, 2.4);", "nextShot = now + rand(2, 3.8);"],
    // меньше снега
    ["const n = reduced ? 60 : V.low ? 90 : 170;", "const n = reduced ? 60 : V.low ? 60 : 110;"]
  ];

  const response = await fetch('script.js', { cache: 'no-store' });
  if (!response.ok) throw new Error('script.js не найден');
  let code = await response.text();
  for (const [from, to] of EDITS) {
    if (code.includes(from)) code = code.replace(from, () => to);
    else console.warn('vibe.js: не найдена строка:', from);
  }
  const script = document.createElement('script');
  script.textContent = code;
  document.body.append(script);
})().catch(err => console.error('vibe.js:', err));