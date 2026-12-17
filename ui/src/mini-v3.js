// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-MINI plugin face, v3 — the pages on the line's kit:
//   SOUND — the three oscillators' mix through the ladder as a phosphor surface, each slice at the cutoff the filter
//           contour gives that far into the note; the slice the voice is at lit cyan; the filter beside it, to drag
//   MOD   — the MOD source (OSC 3 or the LFO, and NOISE, blended by MOD MIX) as cables to the oscillators and the filter
//   PLAY  — the voice: the output as the engine plays it, its pitch, glide and contours; keys, velocity, output, effects
// Names start mn / v3.

// ---- SOUND -------------------------------------------------------------------------------------------------------------------------
function mnSoundScreen() {
  var x = V3X, y = V3Y, w = V3W, note = mnNote(), S = mnMix(note), j, live = eng.aenv > 0.002;
  var on = ['1', '2', '3'].filter(function (n) { return vals['on' + n] > 0.5; }).map(function (n) { return 'OSC ' + n; }); if (vals.nzon > 0.5) on.push('NOISE'); if (vals.fbon > 0.5) on.push('FEEDBACK');
  v3ScreenHead(on.length ? on.join(' + ') : 'SILENT', (vals.ftype > 0.5 ? '12 dB' : '24 dB') + ' · KEYBOARD ' + KBD_TXT[(vals.kb1 > 0.5 ? 1 : 0) + (vals.kb2 > 0.5 ? 2 : 0)] + ' · ' + (vals.envt > 0.5 ? 'ADSR' : 'CLASSIC'));
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('CUTOFF', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(hz(20 * Math.pow(2, shown.cut / 100 * 9.9)).toUpperCase(), x + w - 22, y + 66, 32, V3C.amber, 1);
    text('EMPHASIS ' + fmt('emph', vals.emph), x + w - 22, y + 88, F3NM, 13, V3C.amber, 0.75, 1, 0);
    if (live) { text('NOW', x + w - 22, y + 118, F3B, 11, V3C.cyan, 0.7, 1, 1.4); glowOn(V3C.cyan, 2.8, 0.8); text(noteName(eng.pitch) + ' · ' + hz(eng.fc).toUpperCase(), x + w - 22, y + 136, F3NM, 14, V3C.cyan, 1, 1, 0); glowOff(); dirty = true; }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(1 - 0.92 * V3A.dim);
  var n = 16, e = mnTimes(1), T = Math.max(0.25, Math.min(6, e.a + e.d * 0.9)), fcs = [], sl = [];
  for (j = 0; j < n; j++) { var t = T * j / (n - 1); if (j === 0 && e.a < T / (n - 1)) t = e.a; fcs.push(mnCutAt(note, mnEnv(1, t))); }
  fcs.forEach(function (fc) { sl.push(v3thru(S, function (f) { return mnResp(f, fc); })); });
  var lead = mnLead();
  v3surface(sl, lead ? v3nearest(fcs, lead) : -1, 1 / Math.max(0.3, S.peak), T);
  v3fgraph(x + 668, y + 66, 206, 112, mnDb, mnCutAt(note, 0), shown.cont > 0.5 ? mnCutAt(note, 1) : null, lead, { drag: true });
  g.restore();
}
function mnOscLcd(w, rev, x, y, wd, h) { var pts = []; for (var i = 0; i <= 64; i++) pts.push([x + wd * i / 64, y + h / 2 - (h / 2 - 2) * mnWave(w, (2 * i / 64) % 1, rev)]); v3path(pts); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.3); g.set_line_join('round'); g.stroke(); glowOff(); }
function mnSoundDeck() {
  var T0 = V3TOP;
  // OSCILLATORS: each its range, its wave (a small display of it), OSC 2 and OSC 3 their frequency
  v3title(24, 580, T0 + 12, 'OSCILLATORS');
  [1, 2, 3].forEach(function (n, j) {
    var x = 24 + j * 190, wk = 'w' + n, wl = n === 3 ? WAVES3 : WAVES;
    text('OSC ' + n, x, T0 + 44, F3B, 11, V3C.dim, 1, 0, 1.2);
    v3stepper('rg' + n, 'r' + n, x, T0 + 54, 176, 28, RANGE_TXT, RANGE_TXT);
    v3stepper('wv' + n, wk, x, T0 + 90, 120, 28, wl.map(function (t) { return t.toUpperCase(); }), wl);
    v3lcd(x + 126, T0 + 90, 50, 28); mnOscLcd(vals[wk], n === 3 ? 1 : 0, x + 130, T0 + 94, 42, 20);
    if (n > 1) v3knob('d' + n, x + 88, T0 + 162, 18, 'FREQUENCY', T0 + 196);
  });
  // FILTER: cutoff, emphasis, contour amount, the keyboard's share, the slope
  v3title(600, 974, T0 + 12, 'FILTER'); v3lcd(986, T0 - 2, 90, 26);
  v3fgraph(990, T0 + 1, 82, 20, mnDb, mnCutAt(mnNote(), 0), null, mnLead(), { small: true });
  v3knob('cut', 664, T0 + 96, 32, 'CUTOFF', T0 + 154); v3knob('emph', 790, T0 + 96, 24, 'EMPHASIS', T0 + 154); v3knob('cont', 906, T0 + 96, 24, 'CONTOUR', T0 + 154);
  v3tog('kb1', 990, T0 + 50, 86, 28, 'KBD 1/3'); v3tog('kb2', 990, T0 + 86, 86, 28, 'KBD 2/3');
  v3seg('sw:ftype', 'ftype', 990, T0 + 130, 86, 28, ['24', '12'], 3, { noLed: true }); text('dB', 1033, T0 + 176, F3S, 11, V3C.label, 1, 0.5, 0.9);
  // MIXER and the contours
  var EY = V3EY;
  v3title(24, 432, EY + 6, 'MIXER'); v3tog('pink', 440, EY - 10, 80, 24, 'PINK');
  [['on1', 'v1', 'OSC 1'], ['on2', 'v2', 'OSC 2'], ['on3', 'v3', 'OSC 3'], ['nzon', 'nzv', 'NOISE'], ['fbon', 'fbv', 'FEEDBACK']].forEach(function (q, j) {
    var cx = 24 + 496 / 5 * (j + 0.5); v3tog(q[0], cx - 44, EY + 20, 88, 28, q[2]); v3knob(q[1], cx, EY + 98, 18, 'VOLUME', EY + 136, { dim: vals[q[0]] < 0.5 });
  });

  v3title(560, 860, EY + 6, 'CONTOURS'); v3tog('dsw', 870, EY - 10, 96, 24, 'DECAY'); v3seg('sw:envt', 'envt', 972, EY - 10, 104, 24, ['CLASSIC', 'ADSR'], 3, { noLed: true });
  [[1, 560, ['fa', 'fd', 'fsus', 'fr'], 'FILTER'], [2, 822, ['aa', 'ad', 'asus', 'ar'], 'LOUDNESS']].forEach(function (c) {
    var n = c[0], x = c[1], cw = 254, kw = cw / 4;
    v3lcd(x, EY + 20, cw, 46); var ex = x + 8, ew = cw - 16, ey = EY + 25, eh = 36, Y = function (l) { return ey + eh - (eh - 4) * l - 2; };
    v3envLcd(mnEnvG(n, ex, ew, Y), ex, ey, ew, eh, eng.aenv > 0.002 ? (n === 2 ? eng.aenv : eng.fenv) : null);
    text(c[3], x + cw / 2, EY + 82, F3B, 11, V3C.dim, 1, 0.5, 1.2);
    c[2].forEach(function (k, j) { v3knob(k, x + kw * (j + 0.5), EY + 112, 13, ['ATTACK', 'DECAY', 'SUSTAIN', 'RELEASE'][j], EY + 142, { dim: j === 3 && vals.envt < 0.5 }); });
  });
}

// ---- MOD ---------------------------------------------------------------------------------------------------------------------------
function mnModScreen() {
  var x = V3X, y = V3Y, w = V3W, nr = 0; for (var si = 0; si < 2; si++) for (var di = 0; di < 2; di++) if (mnRoute(si, di).on) nr++;
  v3ScreenHead(nr ? nr + (nr > 1 ? ' ROUTES' : ' ROUTE') : 'NO ROUTES', 'MOD MIX ' + fmt('mmix', vals.mmix) + ' · AMOUNT ' + fmt('mamt', vals.mamt) + ' · + MOD WHEEL');
  if (V3A.headA > 0.01) { g.save(); if (g.set_alpha) g.set_alpha(V3A.headA); text('LFO', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4); v3big(fmt('lfor', vals.lfor).toUpperCase(), x + w - 22, y + 62, 26, V3C.amber, 1); g.restore(); }
  v3cables(mnCablesCfg());
}
function mnModDeck() {
  var T0 = V3TOP;
  // MODULATION: the source (OSC 3 or, with OSC 3 on the keyboard, the LFO), the mix with noise, the amount, where it goes
  v3title(24, 640, T0 + 12, 'MODULATION', 'AMOUNT + MOD WHEEL');
  v3tog('o3kbd', 24, T0 + 34, 200, 30, 'OSC 3 KEYBOARD');
  text(vals.o3kbd > 0.5 ? 'SOURCE: THE LFO' : 'SOURCE: OSC 3', 24, T0 + 86, F3B, 11, V3C.dim, 1, 0, 1.2);
  v3knob('mmix', 300, T0 + 112, 30, vals.o3kbd > 0.5 ? 'LFO › NOISE' : 'OSC 3 › NOISE', T0 + 170); v3knob('mamt', 440, T0 + 112, 30, 'AMOUNT', T0 + 170);
  v3tog('oscm', 520, T0 + 60, 120, 32, 'OSC MOD'); v3tog('film', 520, T0 + 104, 120, 32, 'FILTER MOD');

  // LFO: its rate (it is the source while OSC 3 follows the keyboard)
  v3title(680, 1076, T0 + 12, 'LFO', 'TRIANGLE');
  var lx = 680, lw = 240, ly = T0 + 34, lh = 150, mid = ly + lh / 2, pts = [];
  v3lcd(lx, ly, lw, lh); hline(lx + 8, lx + lw - 8, mid, V3C.amber, 0.18);
  for (var k = 0; k <= 120; k++) { var p = (k / 120 * 2) % 1; pts.push([lx + 12 + (lw - 34) * k / 120, mid - (lh / 2 - 16) * (4 * Math.abs(p - 0.5) - 1)]); }
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, vals.o3kbd > 0.5 ? 1 : 0.4); g.set_line_width(1.6); g.stroke(); glowOff();
  if (eng.active > 0 && typeof eng.mod === 'number' && vals.mamt > 0.5) { v3circle(lx + lw - 12, mid - (lh / 2 - 16) * Math.max(-1, Math.min(1, eng.mod / Math.max(0.01, vals.mamt / 100))), 4); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
  v3knob('lfor', 1000, T0 + 112, 30, 'RATE', T0 + 170);
  // VELOCITY and the bender
  var EY = V3EY;
  v3title(24, 640, EY + 6, 'VELOCITY');
  [['velg', 'LEVEL'], ['velf', 'CUTOFF'], ['velc', 'CONTOUR']].forEach(function (q, j) { v3knob(q[0], 24 + 616 / 3 * (j + 0.5), EY + 92, 26, q[1], EY + 144); });

  v3title(680, 1076, EY + 6, 'BENDER');
  v3knob('bendr', 878, EY + 92, 26, 'RANGE', EY + 144);
}

// ---- PLAY --------------------------------------------------------------------------------------------------------------------------
function mnPlayScreen() {
  var x = V3X, y = V3Y, w = V3W, live = eng.aenv > 0.002;
  v3ScreenHead(live ? noteName(eng.pitch) : 'IDLE', (vals.legato > 0.5 ? 'LEGATO' : 'RETRIGGER') + ' · GLIDE ' + (vals.glon > 0.5 ? fmt('glide', vals.glide).toUpperCase() : 'OFF') + ' · OCTAVE ' + spec.octave.e[Math.round(vals.octave)]);
  // the output as the engine plays it (two periods, triggered on a rising zero), the contours' levels beside it
  var sx = x + 22, sy = y + 52, sw = w - 260, sh = 180, my = sy + sh / 2; rr(sx + 0.5, sy + 0.5, sw - 1, sh - 1, 3); rgba(live ? V3C.cyan : V3C.amber, live ? 0.4 : 0.14); g.set_line_width(1); g.stroke(); hline(sx + 8, sx + sw - 8, my, V3C.amber, 0.12);
  if (scope.length && live) {
    var period = (eng.fs || 48000) / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 2))), st = scope.length - n - 1, pk = 0.05, j, pts = [];
    while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    for (j = 0; j < n; j++) pk = Math.max(pk, Math.abs(scope[st + j]));
    for (j = 0; j < n; j++) pts.push([sx + 12 + (sw - 24) * j / (n - 1), my - (scope[st + j] / pk) * (sh * 0.4)]);
    v3path(pts); glowOn(V3C.cyan, 5, 0.85); rgba(V3C.cyan, 1); g.set_line_width(2); g.set_line_join('round'); g.stroke(); glowOff(); dirty = true;
  } else text('PLAY A NOTE', sx + sw / 2, my + 5, F3B, 13, V3C.amber, 0.5, 0.5, 2);
  var mx = x + w - 214; [['FILTER', eng.fenv], ['LOUDNESS', eng.aenv]].forEach(function (q, i) {
    var bx = mx + i * 100, lv = live ? clamp01(q[1] || 0) : 0; rr(bx + 0.5, sy + 0.5, 70, sh - 1, 3); rgba(V3C.amber, 0.2); g.set_line_width(1); g.stroke();
    if (lv > 0.003) { glowOn(V3C.cyan, 4, 0.8); fillBox(bx + 22, sy + sh - 8 - (sh - 40) * lv, 26, (sh - 40) * lv, 2, V3C.cyan, 1); glowOff(); }
    text(q[0], bx + 35, sy + 18, F3B, 11, V3C.amber, 0.6, 0.5, 1.2);
  });
}
function mnPlayDeck() {
  var T0 = V3TOP;
  // KEYS: legato, glide, the octave, tune
  v3title(24, 560, T0 + 12, 'KEYS');
  v3tog('legato', 24, T0 + 34, 130, 30, 'LEGATO'); v3tog('glon', 164, T0 + 34, 130, 30, 'GLIDE');
  v3seg('sw:octave', 'octave', 304, T0 + 34, 256, 30, spec.octave.e, 4, { noLed: true });
  v3knob('glide', 100, T0 + 140, 28, 'GLIDE TIME', T0 + 196, { dim: vals.glon < 0.5 }); v3knob('tune', 300, T0 + 140, 24, 'TUNE', T0 + 196);

  // OUTPUT
  v3title(600, 1076, T0 + 12, 'OUTPUT');
  v3knob('vol', 720, T0 + 112, 32, 'VOLUME', T0 + 170); v3knob('drift', 920, T0 + 112, 26, 'DRIFT', T0 + 170);
  // the effects: drive, chorus, delay, reverb
  var EY = V3EY;
  var mods = [[24, 200, 'DRIVE', 'drvon', [['drv', 'DRIVE'], ['drvtone', 'TONE']]], [244, 280, 'CHORUS', 'choon', [['chorate', 'RATE'], ['chodepth', 'DEPTH'], ['chomix', 'MIX']]],
    [544, 300, 'DELAY', 'dlyon', [['dlyfb', 'FEEDBACK'], ['dlymix', 'MIX'], ['dlytone', 'TONE']]], [864, 212, 'REVERB', 'revon', [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revmix', 'MIX']]]];
  mods.forEach(function (m, i) {
    var x = m[0], w = m[1], on = vals[m[3]] > 0.5;
    v3title(x, x + w, EY + 6, m[2]); v3tog(m[3], x, EY + 20, 62, 32, 'ON');
    if (m[2] === 'DELAY') { v3stepper('dlt', 'dlydiv', x + 68, EY + 20, 108, 32, spec.dlydiv.e, spec.dlydiv.e); v3tog('dlypp', x + 182, EY + 20, w - 182, 32, 'PING-PONG'); }
    m[4].forEach(function (q, j) { v3knob(q[0], x + w / m[4].length * (j + 0.5), EY + 114, 16, q[1], EY + 148, { dim: !on }); });
  });
}
