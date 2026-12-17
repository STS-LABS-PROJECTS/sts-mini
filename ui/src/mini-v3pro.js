// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-MINI plugin face, v3 — the MINI's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (warm
// orange on the screen), its Quick Controls, the engine's own numbers for what the screen draws
// (the three oscillators' shapes and ranges, the mixer's audio taper, the ladder at 24 or 12 dB, the contours with their
// RC attack and the DECAY switch), the modulation as cables, the overlays that follow the touch and its hooks. The pages
// are ui/src/mini-v3.js. Mono: the engine reports one voice (its cutoff, its two contours). ui/build.mjs appends this
// file after the device's code (ui/src/device.js, without its sequencer) and sts-pro.js.
var V3P = { name: 'MINI', screen: '#ffa04d', deep: '#b8621c', light: '#ffe0bf', dim: '#b07a4a', led: '#ff8a2a', dimAcid: '#9a6638', light2: '#ffe0bf' };
var V3PAGES = [['SOUND', 0], ['MOD', 2], ['PLAY', 3]], PAGES = V3PAGES;
function productTick() { eng.active = eng.aenv > 0.0005 ? 1 : 0; if (buf.meter) eng.mod = buf.meter.peek(1, M.M_MOD); }   // the MOD source now (its depth applied)

var QC_DEFAULT = ['cut', 'emph', 'cont', 'ar', 'vol'], QC = QC_DEFAULT.slice();
var QC_CHOICES = ['d2', 'd3', 'v1', 'v2', 'v3', 'nzv', 'fbv', 'cut', 'emph', 'cont', 'fa', 'fd', 'fsus', 'fr', 'aa', 'ad', 'asus', 'ar', 'mmix', 'mamt', 'lfor', 'glide', 'tune', 'drift', 'vol'];
var QC_NAMES = { d2: 'Osc 2 frequency', d3: 'Osc 3 frequency', v1: 'Osc 1 volume', v2: 'Osc 2 volume', v3: 'Osc 3 volume', nzv: 'Noise', fbv: 'Feedback', cut: 'Cutoff', emph: 'Emphasis', cont: 'Contour amount',
  fa: 'Filter attack', fd: 'Filter decay', fsus: 'Filter sustain', fr: 'Filter release', aa: 'Loudness attack', ad: 'Loudness decay', asus: 'Loudness sustain', ar: 'Loudness release', mmix: 'Mod mix', mamt: 'Mod amount', lfor: 'LFO rate', glide: 'Glide', tune: 'Tune', drift: 'Drift', vol: 'Volume' };
var QC_GROUPS = [['Oscillators', ['d2', 'd3', 'v1', 'v2', 'v3', 'nzv', 'fbv']], ['Filter', ['cut', 'emph', 'cont']], ['Contours', ['fa', 'fd', 'fsus', 'fr', 'aa', 'ad', 'asus', 'ar']], ['Mod', ['mmix', 'mamt', 'lfor']], ['Play', ['glide', 'tune', 'drift', 'vol']]];
var V3QCLAB = { d2: 'FREQ 2', d3: 'FREQ 3', v1: 'OSC 1', v2: 'OSC 2', v3: 'OSC 3', nzv: 'NOISE', fbv: 'FEEDBACK', cut: 'CUTOFF', emph: 'EMPHASIS', cont: 'CONTOUR', fa: 'F ATTACK', fd: 'F DECAY', fsus: 'F SUSTAIN', fr: 'F RELEASE',
  aa: 'L ATTACK', ad: 'L DECAY', asus: 'L SUSTAIN', ar: 'L RELEASE', mmix: 'MOD MIX', mamt: 'MOD AMT', lfor: 'LFO RATE', glide: 'GLIDE', tune: 'TUNE', drift: 'DRIFT', vol: 'VOLUME' };
function infoOf(k) { return INFO[k] || ''; }
function modNow(k) { if (k !== 'cut' || !(eng.aenv > 0.002)) return null; return Math.max(0, Math.min(100, Math.log(Math.max(20, eng.fc) / 20) / Math.LN2 / 9.9 * 100)); }

// ---- the engine's numbers, for drawing only --------------------------------------------------------
function mnRange(r) { return [-7, -2, -1, 0, 1, 2][Math.round(r)]; }
/** a contour: the attack an RC aimed at 1.25 that lands on 1 at its time; decay and release fall at 3 time constants a knob
 *  time (CLASSIC: the release is the decay with DECAY on, short without) */
function mnTimes(n) { var p = n === 1 ? 'f' : 'a', A = n === 1 ? 'fa' : 'aa', D = n === 1 ? 'fd' : 'ad', S = n === 1 ? 'fsus' : 'asus', Rk = n === 1 ? 'fr' : 'ar', d = 0.004 * Math.pow(8750, vals[D] / 100);
  return { a: 0.001 * Math.pow(10000, vals[A] / 100), d: d, s: vals[S] / 100, r: vals.envt > 0.5 ? 0.004 * Math.pow(8750, vals[Rk] / 100) : (vals.dsw > 0.5 ? d : 0.01) }; }
function mnEnv(n, t) { var e = mnTimes(n); if (t < e.a) return Math.min(1, 1.25 * (1 - Math.exp(-1.6094 * t / e.a))); return e.s + (1 - e.s) * Math.exp(-3 * (t - e.a) / e.d); }
function mnEnvG(n, x, w, Y) { var e = mnTimes(n); return v3adsrGeom(e, x, w, Y, function (u) { return Math.min(1, 1.25 * (1 - Math.exp(-1.6094 * u))); }, function (u) { return Math.exp(-6.9 * u); }); }
function mnKbd() { return (vals.kb1 > 0.5 ? 1 / 3 : 0) + (vals.kb2 > 0.5 ? 2 / 3 : 0); }
/** the cutoff (Hz) for a note and the filter contour's level: CUTOFF over 9.9 octaves + CONTOUR × 5 octaves + keyboard */
function mnCutAt(note, env) { var o = shown.cut / 100 * 9.9 + shown.cont / 100 * 5 * env + mnKbd() * (note - 60) / 12; return Math.max(20, Math.min(20000, 20 * Math.pow(2, o))); }
/** the ladder (4 poles, or the second stage for 12 dB) with its emphasis: [re, im] */
function mnResp(f, fc) {
  var e = shown.emph / 100, x = f / fc, s24 = vals.ftype < 0.5;
  if (s24) { var k = Math.min(4.6, 4 * e / 0.85), ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + k, bi = 2 * ar * ai, d = br * br + bi * bi; return [(1 + 0.25 * k / 4) * br / d, -(1 + 0.25 * k / 4) * bi / d]; }
  var k2 = 2.6 * Math.pow(e, 1.3) * 0.38, cr = 1 - x * x + k2, ci = 2 * x, d2 = cr * cr + ci * ci; return [cr / d2, -ci / d2];
}
function mnDb(f, fc) { var h = mnResp(f, fc); return 10 * Math.log(h[0] * h[0] + h[1] * h[1] + 1e-12) / Math.LN10; }
/** an oscillator's shape at phase p (the engine's: triangle, shark, saw, square, wide, narrow; OSC 3 has a reversed saw) */
function mnWave(w, p, rev) {
  w = Math.round(w); if (w === 0) return 4 * Math.abs(p - 0.5) - 1;
  if (w === 1) return rev ? -(2 * p - 1) : 0.5 * (4 * Math.abs(p - 0.5) - 1) + 0.5 * (2 * p - 1);
  if (w === 2) return 2 * p - 1;
  var pw = w === 3 ? 0.5 : w === 4 ? 0.3 : 0.15; return (p < pw ? 1 : -1) - (2 * pw - 1);
}
/** the mixer over two cycles of OSC 1 (each oscillator at its range and frequency; the audio taper of the volumes) */
function mnMix(note) {
  note = Math.round(note);
  var key = [note, vals.r1, vals.w1, vals.r2, vals.w2, shown.d2, vals.r3, vals.w3, shown.d3, vals.o3kbd, vals.on1, vals.on2, vals.on3, vals.nzon, shown.v1, shown.v2, shown.v3, shown.nzv].map(function (v) { return Math.round(v * 20); }).join(',');
  var f1 = 440 * Math.pow(2, (note + 12 * mnRange(vals.r1) - 69) / 12), r2 = Math.pow(2, (12 * (mnRange(vals.r2) - mnRange(vals.r1)) + shown.d2) / 12);
  var n3 = (vals.o3kbd > 0.5 ? note : 29 + shown.tune) + 12 * mnRange(vals.r3) + shown.d3, r3 = 440 * Math.pow(2, (n3 - 69) / 12) / f1;
  var g = function (on, v) { return vals[on] > 0.5 ? Math.pow(shown[v] / 100, 1.6) : 0; }, g1 = g('on1', 'v1'), g2 = g('on2', 'v2'), g3 = g('on3', 'v3'), gn = vals.nzon > 0.5 ? Math.pow(shown.nzv / 100, 1.6) * 0.8 : 0;
  return v3spec('mix', key, f1, function (t, i) { return g1 * mnWave(vals.w1, t % 1, 0) + g2 * mnWave(vals.w2, (t * r2) % 1, 0) + g3 * mnWave(vals.w3, (t * r3) % 1, 1) + gn * v3noiseAt(i); });
}
function mnNote() { return eng.aenv > 0.002 ? eng.pitch : 48; }
function mnLead() { return eng.aenv > 0.002 ? eng.fc : null; }

// ---- the modulation: the MOD source (OSC 3 or the LFO, blended with noise by MOD MIX) to the oscillators and the filter -------------
var MNDST = ['OSCILLATORS', 'FILTER'];
function mnSrc0() { return vals.o3kbd > 0.5 ? 'LFO' : 'OSC 3'; }
function mnRoute(si, di) { var sw = di === 0 ? 'oscm' : 'film', share = si === 0 ? 1 - vals.mmix / 100 : vals.mmix / 100; return { amt: vals.mamt / 100 * share, on: vals[sw] > 0.5 && share > 0.02 }; }
function mnLink(si, di) { setVal(di === 0 ? 'oscm' : 'film', 1); var share = si === 0 ? 1 - vals.mmix / 100 : vals.mmix / 100; if (share < 0.05) setVal('mmix', si === 0 ? 0 : 100); if (vals.mamt < 1) setVal('mamt', 40); return null; }
function mnCut(si, di) { var other = mnRoute(1 - si, di); if (other.on) setVal('mmix', si === 0 ? 100 : 0); else setVal(di === 0 ? 'oscm' : 'film', 0); }
function mnCablesCfg() {
  return { src: [[mnSrc0(), vals.o3kbd > 0.5 ? fmt('lfor', vals.lfor) : 'OSC 3 · ' + WAVES3[Math.round(vals.w3)].toUpperCase(), eng.aenv > 0.0005 && typeof eng.mod === 'number' ? Math.max(-1, Math.min(1, eng.mod)) : null], ['NOISE', vals.pink > 0.5 ? 'PINK' : 'WHITE', null]],
    dst: MNDST, route: mnRoute, link: mnLink, cut: mnCut, why: function () { return 'reaches the oscillators and the filter'; } };
}

// ---- the overlays that follow the touch -----------------------------------------------------------------------------------
function v3ProductTouchKind(k) {
  if (/^(cut|emph|cont)$/.test(k)) return 'filter';
  if (/^(fa|fd|fsus|fr)$/.test(k)) return 'env1'; if (/^(aa|ad|asus|ar)$/.test(k)) return 'env2';
  if (/^(d2|d3|v1|v2|v3|nzv)$/.test(k)) return 'osc';
  return 'readout';
}
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, note = mnNote(), i;
  if (kind === 'filter') {
    v3ftouch(H, mnDb, mnCutAt(note, 0), shown.cont > 0.5 ? mnCutAt(note, 1) : null, mnLead(), vals.ftype > 0.5 ? 'FILTER · 12 dB' : 'FILTER · 24 dB',
      [['cut', 'CUT', fmt('cut', vals.cut)], ['emph', 'EMPH', fmt('emph', vals.emph)], ['cont', 'CONTOUR', fmt('cont', vals.cont)]]);
    return true;
  }
  if (kind === 'env1' || kind === 'env2') {
    var n = +kind.slice(3), ks = n === 1 ? ['fa', 'fd', 'fsus', 'fr'] : ['aa', 'ad', 'asus', 'ar'], st = 'adsr'.charAt(ks.indexOf(k)), x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = function (l) { return y + h - (h - 6) * l - 3; }, G = mnEnvG(n, x, w, Y);
    v3envTouch(H, G, st, v3adsrLab(G, st, Y, x), n === 2 ? (eng.aenv > 0.002 ? eng.aenv : null) : (eng.aenv > 0.002 ? eng.fenv : null), n === 1 ? 'FILTER CONTOUR' : 'LOUDNESS CONTOUR', ks.map(function (q, j) { return [q, 'ADSR'.charAt(j), fmt(q, vals[q])]; }));
    return true;
  }
  if (kind === 'osc') {
    var S = mnMix(note), ow = [], ox = H.x0 + 120, ow0 = H.w0 - 240, oy = H.y0 + 66, oh = 112;
    hline(ox, ox + ow0, oy + oh / 2, V3C.amber, 0.2);
    for (i = 0; i < V3N; i++) ow.push([ox + ow0 * i / (V3N - 1), oy + oh / 2 - (oh / 2 - 6) * S.wave[i] / Math.max(0.3, S.peak)]);
    v3path(ow); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
    H.head('MIXER'); H.legend([['v1', 'OSC 1', fmt('v1', vals.v1)], ['v2', 'OSC 2', fmt('v2', vals.v2)], ['v3', 'OSC 3', fmt('v3', vals.v3)], ['d2', 'FREQ 2', fmt('d2', vals.d2)], ['d3', 'FREQ 3', fmt('d3', vals.d3)]]);
    return true;
  }
  return false;
}

// ---- hooks ----------------------------------------------------------------------------------------------------------------
function productPage() { if (page === 0) v3Page(mnSoundScreen, mnSoundDeck); else if (page === 2) v3Page(mnModScreen, mnModDeck); else v3Page(mnPlayScreen, mnPlayDeck); }
function productPanelOpen() { return false; }
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'fscr') return v3fscrClick(x, y, r, 'cut', 'emph');
  if (r.kind === 'mnode' || r.kind === 'mcable') return v3cableClick(r, x, y);
  return false;
}
function productDrag(x, y, but, cmd, sh) { if (drag.id === 'fscr') return v3fscrDrag(x, y, but, sh); if (drag.id === 'mlink') return v3cableDrag(x, y, but); return false; }
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 2: 'MOD', 3: 'PLAY' }[+id.slice(3)], { 0: 'The oscillators, the mixer, the filter and the contours', 2: 'The modulation: drag OSC 3 / LFO or NOISE onto the oscillators or the filter', 3: 'Glide, the keys, velocity, the output and the effects' }[+id.slice(3)]];
  if (id === 'fscr') return ['Filter', 'Drag sideways for CUTOFF, up or down for EMPHASIS (Shift: finer)'];
  var ct = v3cableTip(id); if (ct !== undefined) return ct;
  return undefined;
}
