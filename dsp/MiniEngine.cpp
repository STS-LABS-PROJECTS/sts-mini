// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine, ported by hand from the instrument's GenExpr (gen~) patch, written first for its Max for Live
// version. The variable names follow the GenExpr source (GenExpr reuses some names — n1, q2 … — later in the
// sample; so does this).
#include "MiniEngine.h"
#include <cmath>
#include <cstring>
#include <algorithm>

namespace {
constexpr double twopi = 6.283185307179586;
inline double sat(double x) { return x > 3 ? 1 : (x < -3 ? -1 : (x * (27 + x * x)) / (27 + 9 * x * x)); }
inline double blep(double t, double dt)
{
  double r = 0;
  if (t < dt) { double u = t / dt; r = u + u - u * u - 1; }
  else if (t > 1 - dt) { double u = (t - 1) / dt; r = u * u + u + u + 1; }
  return r;
}
inline double oscwave(double p, double dt, double w, double rev)
{
  double y = 0;
  if (w < 0.5) { y = 4 * std::fabs(p - 0.5) - 1; }
  else if (w < 1.5)
  {
    if (rev > 0.5) { y = 0 - (2 * p - 1 - blep(p, dt)); }
    else { y = 0.5 * (4 * std::fabs(p - 0.5) - 1) + 0.5 * (2 * p - 1 - blep(p, dt)); }
  }
  else if (w < 2.5) { y = 2 * p - 1 - blep(p, dt); }
  else
  {
    double pw = w < 3.5 ? 0.5 : (w < 4.5 ? 0.3 : 0.15);
    y = (p < pw ? 1 : -1) + blep(p, dt);
    double q = p - pw; if (q < 0) { q = q + 1; }
    y = y - blep(q, dt) - (2 * pw - 1);
  }
  return y;
}
inline double rangeoct(double r) { return r < 0.5 ? -7 : (r < 1.5 ? -2 : (r < 2.5 ? -1 : (r < 3.5 ? 0 : (r < 4.5 ? 1 : 2)))); }
inline double clampd(double x, double a, double b) { return x < a ? a : (x > b ? b : x); }
inline double mn(double a, double b) { return a < b ? a : b; }
inline double mx2(double a, double b) { return a > b ? a : b; }
inline double md(double a, double b) { return std::fmod(a, b); }   // GenExpr / JS %: the sign of the dividend
// peek / poke on a Data or Buffer: the index floored, out of range = 0 / ignored (as the translator)
template <int N> inline double pk(const double (&b)[N], double i) { const double f = std::floor(i); return f < 0 || f >= N ? 0 : b[(int) f]; }
template <int N> inline void po(double (&b)[N], double v, double i) { const double f = std::floor(i); if (f >= 0 && f < N) b[(int) f] = v; }
inline double pkv(const std::vector<double>& b, double i) { const double f = std::floor(i); return f < 0 || f >= (double) b.size() ? 0 : b[(size_t) f]; }
inline void pov(std::vector<double>& b, double v, double i) { const double f = std::floor(i); if (f >= 0 && f < (double) b.size()) b[(size_t) f] = v; }
// the pre-warp and oscillation-threshold fits of the GenExpr source (G_FIT, K_FIT), digits as JS prints them
constexpr double g0 = 0.9989745, g1 = -0.9678576, g2 = 0.7604485, g3 = -0.3884064, g4 = 0.08688843, g5 = -0.5702053, g6 = 0.1169137;
constexpr double k0 = 3.927138, k1 = 4.734013, k2 = -0.9012734, k3 = 1.689374, k4 = -0.6754686, k5 = 6.42685;
// the meter layout (MINI in the GenExpr source)
constexpr int SCOPE = 32, SCOPE_LEN = 512;
}

MiniEngine::MiniEngine() : dyl(192000, 0.0), dyr(192000, 0.0)
{
  // a half-band kernel: 47 taps, Blackman-windowed sinc, unity DC; only the
  // non-zero taps are summed, in index order (as the GenExpr source inlines them)
  const int T = 47; const double mid = (T - 1) / 2.0, PI = 3.14159265358979323846; double h[47], sum = 0;
  for (int i = 0; i < T; i++)
  {
    double n = i - mid, sinc = n == 0 ? 0.5 : std::sin(PI * n * 0.5) / (PI * n);
    double w = 0.42 - 0.5 * std::cos((2 * PI * i) / (T - 1)) + 0.08 * std::cos((4 * PI * i) / (T - 1));
    h[i] = sinc * w; sum += sinc * w;
  }
  for (int i = 0; i < T; i++) { double v = h[i] / sum; if (std::fabs(v) > 1e-9) { mTapIdx[mNz] = i; mTap[mNz] = v; mNz++; } }
  reset();
}

void MiniEngine::setSampleRate(double fs) { mFs = fs; reset(); }

void MiniEngine::reset()
{
  mNs = 2463534242u;
  ph1 = 0.1; ph2 = 0.37; ph3 = 0.71; pitch = 48; target = 48; vel = 0.8;
  fenv = fstage = aenv = astage = lastkt = lastkg = ntrig = 0;
  y0 = y1 = y2 = y3 = t0 = t1 = t2 = t3 = hpa = hpb = hin = hfb = lastout = 0;
  pk0 = pk1 = pk2 = dr1 = dr2 = dr3 = drt1 = drt2 = drt3 = drc = modlp = lfoph = firp = dco = scpos = 0;
  ddc = dpi = dpo = dtone = cwi = cph = dwi = 0; dtime = 24000; dlpl = dlpr = rwi = rl0 = rl1 = rl2 = rl3 = awi = 0;
  std::memset(fir, 0, sizeof fir); std::memset(chb, 0, sizeof chb);
  std::memset(rv0, 0, sizeof rv0); std::memset(rv1, 0, sizeof rv1); std::memset(rv2, 0, sizeof rv2); std::memset(rv3, 0, sizeof rv3);
  std::memset(apa, 0, sizeof apa); std::memset(apb, 0, sizeof apb);
  std::fill(dyl.begin(), dyl.end(), 0.0); std::fill(dyr.begin(), dyr.end(), 0.0);
  std::memset(mScope, 0, sizeof mScope); mMeter = {};
}

double MiniEngine::noise()
{
  mNs ^= mNs << 13; mNs ^= mNs >> 17; mNs ^= mNs << 5;
  return mNs / 2147483648.0 - 1;
}

bool MiniEngine::set(const char* name, double v)
{
#define MINI_SET(n, d, lo, hi) if (std::strcmp(name, #n) == 0) { n = mn(hi, mx2(lo, v)); return true; }
  MINI_GEN_PARAMS(MINI_SET)
#undef MINI_SET
  return false;
}
double MiniEngine::get(const char* name) const
{
#define MINI_GET(n, d, lo, hi) if (std::strcmp(name, #n) == 0) return n;
  MINI_GEN_PARAMS(MINI_GET)
#undef MINI_GET
  return 0;
}

int MiniEngine::copyScope(float* dst, int max) const
{
  const int n = max < kScopeLen ? max : kScopeLen, start = (int) scpos + 1;
  for (int i = 0; i < n; i++) dst[i] = (float) mScope[(start + (kScopeLen - n) + i) % kScopeLen];
  return n;
}

void MiniEngine::copyMeter(float* d) const
{
  const MiniMeter& m = mMeter; const double f[11] = { 0, m.fc, m.fenv, m.aenv, m.pitch, m.gate, m.ntrig, m.scpos, m.fs, m.mod, 0 };
  for (int i = 0; i < 32; i++) d[i] = i < 11 ? (float) f[i] : 0.f;
  for (int i = 0; i < kScopeLen; i++) d[32 + i] = (float) mScope[i];
}

void MiniEngine::tick(double& out1, double& out2)
{
  auto meterPoke = [this](double v, int i) { if (i >= SCOPE && i < SCOPE + SCOPE_LEN) mScope[i - SCOPE] = v; };
  const double fs = mFs, fsos = fs * 2;
  // ---- read the state ----
  double p_ph1 = ph1, p_ph2 = ph2, p_ph3 = ph3, p_pitch = pitch, p_target = target, p_vel = vel;
  double p_fe = fenv, p_fst = fstage, p_ae = aenv, p_ast = astage, p_lkt = lastkt, p_lkg = lastkg, p_nt = ntrig;
  double p_y0 = y0, p_y1 = y1, p_y2 = y2, p_y3 = y3, p_t0 = t0, p_t1 = t1, p_t2 = t2, p_t3 = t3;
  double p_hpa = hpa, p_hpb = hpb, p_hin = hin, p_hfb = hfb, p_last = lastout;
  double p_pk0 = pk0, p_pk1 = pk1, p_pk2 = pk2, p_dr1 = dr1, p_dr2 = dr2, p_dr3 = dr3, p_drt1 = drt1, p_drt2 = drt2, p_drt3 = drt3, p_drc = drc;
  double p_modlp = modlp, p_lfo = lfoph, p_firp = firp, p_dco = dco, p_sc = scpos;
  double p_ddc = ddc, p_dpi = dpi, p_dpo = dpo, p_dtone = dtone, p_cw = cwi, p_cph = cph, p_dw = dwi, p_dtm = dtime, p_dll = dlpl, p_dlr = dlpr, p_rw = rwi, p_r0 = rl0, p_r1 = rl1, p_r2 = rl2, p_r3 = rl3, p_aw = awi;
  // ---- notes ----
  double trig = 0, tleg = ks;
  if (kt != p_lkt) { trig = 1; p_lkt = kt; p_target = kn; p_vel = kv; }
  if (trig > 0.5)
  {
    if (glon < 0.5 || (tleg < 0.5 && p_ae < 0.0001)) { p_pitch = p_target; }
    if (tleg < 0.5 || p_ast < 0.5) { p_fst = 1; p_ast = 1; p_nt = p_nt + 1; }
  }
  if (kg < 0.5 && p_lkg > 0.5) { p_fst = 3; p_ast = 3; }
  if (kg > 0.5 && p_lkg < 0.5 && trig < 0.5) { p_fst = 1; p_ast = 1; p_nt = p_nt + 1; }
  p_lkg = kg;
  // ---- control rate ----
  double gtime = 0.005 * std::pow(1000, glide);
  p_pitch = p_pitch + (p_target - p_pitch) * (glon > 0.5 ? 1 - std::exp(-3 / (gtime * fs)) : 1);
  double ta = 0.001 * std::pow(10000, fa), td = 0.004 * std::pow(8750, fd), tr = envt > 0.5 ? 0.004 * std::pow(8750, fr) : (dsw > 0.5 ? td : 0.01);
  if (p_fst > 0.5 && p_fst < 1.5) { p_fe = p_fe + (1.25 - p_fe) * (1 - std::exp(-1.6094 / (ta * fs))); if (p_fe >= 1) { p_fe = 1; p_fst = 2; } }
  else if (p_fst > 1.5 && p_fst < 2.5) { p_fe = p_fe + (fsus - p_fe) * (1 - std::exp(-3 / (td * fs))); }
  else if (p_fst > 2.5) { p_fe = p_fe - p_fe * (1 - std::exp(-3 / (tr * fs))); if (p_fe < 0.00001) { p_fe = 0; p_fst = 0; } }
  double ta2 = 0.001 * std::pow(10000, aa), td2 = 0.004 * std::pow(8750, ad), tr2 = envt > 0.5 ? 0.004 * std::pow(8750, ar) : (dsw > 0.5 ? td2 : 0.01);
  if (p_ast > 0.5 && p_ast < 1.5) { p_ae = p_ae + (1.25 - p_ae) * (1 - std::exp(-1.6094 / (ta2 * fs))); if (p_ae >= 1) { p_ae = 1; p_ast = 2; } }
  else if (p_ast > 1.5 && p_ast < 2.5) { p_ae = p_ae + (asus - p_ae) * (1 - std::exp(-3 / (td2 * fs))); }
  else if (p_ast > 2.5) { p_ae = p_ae - p_ae * (1 - std::exp(-3 / (tr2 * fs))); if (p_ae < 0.00001) { p_ae = 0; p_ast = 0; } }
  double wn = noise();
  p_pk0 = 0.99765 * p_pk0 + wn * 0.099046; p_pk1 = 0.963 * p_pk1 + wn * 0.2965164; p_pk2 = 0.57 * p_pk2 + wn * 1.0526913;
  double nzs = pink > 0.5 ? (p_pk0 + p_pk1 + p_pk2 + wn * 0.1848) * 0.25 : wn;
  p_drc = p_drc + 1;
  if (p_drc > fs * 0.4) { p_drc = 0; p_drt1 = wn; p_drt2 = noise(); p_drt3 = noise(); }
  double dk = 1 - std::exp(-1 / (0.7 * fs));
  p_dr1 = p_dr1 + (p_drt1 - p_dr1) * dk; p_dr2 = p_dr2 + (p_drt2 - p_dr2) * dk; p_dr3 = p_dr3 + (p_drt3 - p_dr3) * dk;
  p_modlp = p_modlp + (wn - p_modlp) * (1 - std::exp(-twopi * 30 / fs));
  p_lfo = p_lfo + 0.1 * std::pow(200, lfor) / fs; if (p_lfo >= 1) { p_lfo = p_lfo - 1; }
  double lsrc = o3kbd > 0.5 ? 4 * std::fabs(p_lfo - 0.5) - 1 : oscwave(p_ph3, 0.0001, w3, 1);
  double modsrc = (1 - mmix) * lsrc + mmix * p_modlp * 2.5;
  double mdepth = clampd(mamt + wheel, 0, 1);
  double modv = modsrc * mdepth;
  double base = p_pitch + bend + tune + octs;
  double dsem = drift * 0.06;
  double n1 = base + 12 * rangeoct(r1) + dsem * p_dr1 + (oscm > 0.5 ? modv * 2 : 0);
  double n2 = base + 12 * rangeoct(r2) + d2 + dsem * p_dr2 + (oscm > 0.5 ? modv * 2 : 0);
  double n3 = (o3kbd > 0.5 ? base : 29 + tune) + 12 * rangeoct(r3) + d3 + dsem * p_dr3;
  double f1 = 440 * std::pow(2, (n1 - 69) / 12), f2 = 440 * std::pow(2, (n2 - 69) / 12), f3 = 440 * std::pow(2, (n3 - 69) / 12);
  double dt1 = mn(f1 / fsos, 0.45), dt2 = mn(f2 / fsos, 0.45), dt3 = mn(f3 / fsos, 0.45);
  double kbd = (kb1 > 0.5 ? 1.0 / 3 : 0) + (kb2 > 0.5 ? 2.0 / 3 : 0);
  double octv = cut * 9.9 + cont * (1 + velc * (p_vel - 0.5) * 2) * 5 * p_fe + kbd * (p_pitch + bend + octs - 60) / 12 + velf * (p_vel - 0.5) * 3 + (film > 0.5 ? modv * 2 : 0);
  double fc = clampd(20 * std::pow(2, octv), 20, 20000);
  double wc = mn(twopi * fc * (ftype < 0.5 ? 1.024 : 1) / fsos, 1.4);
  double gl = wc * (g0 + wc * (g1 + wc * (g2 + wc * (g3 + wc * g4))) + g5 / (wc * 1000) + g6 / (wc * 1000) / (wc * 1000));
  double kc = k0 + wc * (k1 + wc * (k2 + wc * (k3 + wc * k4))) + k5 / (wc * 1000);
  double kres = ftype < 0.5 ? kc * emph / 0.85 : 2.6 * std::pow(emph, 1.3);
  double g1m = on1 > 0.5 ? std::pow(v1, 1.6) : 0, g2m = on2 > 0.5 ? std::pow(v2, 1.6) : 0, g3m = on3 > 0.5 ? std::pow(v3, 1.6) : 0;
  double gnz = nzon > 0.5 ? std::pow(nzv, 1.6) * 0.8 : 0, gfb = fbon > 0.5 ? std::pow(fbv, 1.6) * 2.2 : 0;
  p_hfb = p_hfb + (p_last - p_hfb) * (1 - std::exp(-twopi * 20 / fs));
  double fbsig = (p_last - p_hfb) * gfb;
  double ca = 1 - std::exp(0 - twopi * 10 / fsos), cb = 1 - std::exp(0 - twopi * 8 / fsos), cdc = 1 - std::exp(0 - twopi * 1 / fsos);
  // ---- audio, 2× oversampled ----
  for (int o = 0; o < 2; o += 1)
  {
    double a1 = p_ph1 + dt1; if (a1 >= 1) { a1 = a1 - 1; } p_ph1 = a1;
    double a2 = p_ph2 + dt2; if (a2 >= 1) { a2 = a2 - 1; } p_ph2 = a2;
    double a3 = p_ph3 + dt3; if (a3 >= 1) { a3 = a3 - 1; } p_ph3 = a3;
    double mxs = g1m * oscwave(a1, dt1, w1, 0) + g2m * oscwave(a2, dt2, w2, 0) + g3m * oscwave(a3, dt3, w3, 1) + gnz * nzs + fbsig;
    p_hin = p_hin + cdc * (mxs - p_hin); double xin = (mxs - p_hin) * 0.9 * 2.4;
    double outp = ftype < 0.5 ? p_y3 : p_y1;
    p_hpa = p_hpa + ca * (outp - p_hpa); double sv = sat(1.02 * (outp - p_hpa) - 0.12); p_hpb = p_hpb + cb * (sv - p_hpb); double fbk = sv - p_hpb;
    double xs = sat(xin - kres * fbk + wn * 0.00004);
    p_y0 = p_y0 + gl * (xs - p_t0); p_t0 = sat(p_y0);
    p_y1 = p_y1 + gl * (p_t0 - p_t1); p_t1 = sat(p_y1);
    p_y2 = p_y2 + gl * (p_t1 - p_t2); p_t2 = sat(p_y2);
    p_y3 = p_y3 + gl * (p_t2 - p_t3); p_t3 = sat(p_y3);
    double fout = ftype < 0.5 ? p_y3 : p_y1;
    double pa = md(p_firp + 1, 47); po(fir, fout, pa); po(fir, fout, pa + 47); p_firp = pa;
  }
  double start = p_firp + 1, acc = 0;
  for (int k = 0; k < mNz; k++) acc = (k ? acc + mTap[k] * pk(fir, start + mTapIdx[k]) : mTap[k] * pk(fir, start + mTapIdx[k]));
  double yf = acc * 0.62;
  p_last = yf;
  // ---- the VCA, output level, DC blocker, soft limit ----
  double amp = p_ae * (1 - velg + velg * p_vel);
  double yo = yf * amp * 1.6 * (1 + 0.25 * kres / 4);
  p_dco = p_dco + (yo - p_dco) * 0.0005;
  double yv = (yo - p_dco) * vol;
  double ab = std::fabs(yv);
  double outv = ab <= 0.7 ? yv : (yv > 0 ? 1 : -1) * (0.7 + 0.3 * std::tanh((ab - 0.7) / 0.3));
  // ---- effects ----
  double fxl = yv;
  if (drvon > 0.5)
  {
    double dgn = 1 + drv * 24, dbias = 0.18 * drv;
    double dsh = std::tanh(fxl * dgn + dbias) - std::tanh(dbias);
    p_dtone = p_dtone + (dsh - p_dtone) * (1 - std::exp((0 - twopi * (800 + 16000 * drvtone * drvtone)) / fs));
    p_ddc = p_ddc + (p_dtone - p_ddc) * (1 - std::exp((0 - twopi * 12) / fs)); double dcl = p_dtone - p_ddc;
    double dav = 1 - std::exp(-1 / (0.06 * fs)); p_dpi = p_dpi + (yv * yv - p_dpi) * dav; p_dpo = p_dpo + (dcl * dcl - p_dpo) * dav;
    fxl = dcl * clampd(std::sqrt((p_dpi + 0.0000001) / (p_dpo + 0.0000001)), 0.2, 1.6) * (1 + 0.1 * drv);
  }
  double fxr = fxl;
  p_cw = md(p_cw + 1, 4096); po(chb, fxl, p_cw);
  if (choon > 0.5)
  {
    p_cph = p_cph + (0.08 * std::pow(80, chorate)) / fs; if (p_cph >= 1) { p_cph = p_cph - 1; }
    double cdep = (0.0004 + 0.0046 * chodepth) * fs, cbase = 0.007 * fs;
    double crl = p_cw - (cbase + cdep * std::sin(twopi * p_cph)); if (crl < 0) { crl = crl + 4096; }
    double ci0 = std::floor(crl), cf0 = crl - ci0, cwl = pk(chb, ci0) * (1 - cf0) + pk(chb, md(ci0 + 1, 4096)) * cf0;
    double crr = p_cw - (cbase + cdep * std::sin(twopi * (p_cph + 0.25))); if (crr < 0) { crr = crr + 4096; }
    double ci1 = std::floor(crr), cf1 = crr - ci1, cwr = pk(chb, ci1) * (1 - cf1) + pk(chb, md(ci1 + 1, 4096)) * cf1;
    fxl = fxl * (1 - 0.5 * chomix) + cwl * 0.5 * chomix * 1.4; fxr = fxr * (1 - 0.5 * chomix) + cwr * 0.5 * chomix * 1.4;
  }
  double dbeats = dlydiv < 0.5 ? 0.25 : (dlydiv < 1.5 ? 1.0 / 3 : (dlydiv < 2.5 ? 0.5 : (dlydiv < 3.5 ? 2.0 / 3 : (dlydiv < 4.5 ? 0.75 : (dlydiv < 5.5 ? 1 : (dlydiv < 6.5 ? 1.5 : 2))))));
  double dtgt = mn(dbeats * 60 / mx2(tempo, 20) * fs, 191000);
  p_dtm = p_dtm + (dtgt - p_dtm) * 0.0003;
  p_dw = md(p_dw + 1, 192000);
  double drd = p_dw - p_dtm; if (drd < 0) { drd = drd + 192000; }
  double di0 = std::floor(drd), df0 = drd - di0, di1 = md(di0 + 1, 192000);
  double dol = pkv(dyl, di0) * (1 - df0) + pkv(dyl, di1) * df0, dor = pkv(dyr, di0) * (1 - df0) + pkv(dyr, di1) * df0;
  double dtc = 1 - std::exp((0 - twopi * (1200 + 13000 * dlytone * dlytone)) / fs);
  p_dll = p_dll + (dol - p_dll) * dtc; p_dlr = p_dlr + (dor - p_dlr) * dtc;
  double dfb = dlyfb * 0.93, din = dlyon > 0.5 ? (fxl + fxr) * 0.5 : 0;
  double wdl = 0, wdr = 0;
  if (dlypp > 0.5) { wdl = din + dfb * p_dlr; wdr = dfb * p_dll; } else { wdl = din + dfb * p_dll; wdr = din + dfb * p_dlr; }
  pov(dyl, std::tanh(wdl), p_dw); pov(dyr, std::tanh(wdr), p_dw);
  fxl = fxl + dlymix * 1.2 * p_dll; fxr = fxr + dlymix * 1.2 * p_dlr;
  double rsc = fs / 48000, rin = revon > 0.5 ? (fxl + fxr) * 0.35 : 0;
  p_aw = md(p_aw + 1, 2048);
  double la = std::floor(142 * rsc), va = pk(apa, md(p_aw - la + 2048, 2048)), ya = va - 0.6 * rin; po(apa, rin + 0.6 * ya, p_aw);
  double lb = std::floor(379 * rsc), vb = pk(apb, md(p_aw - lb + 2048, 2048)), yb = vb - 0.6 * ya; po(apb, ya + 0.6 * yb, p_aw);
  p_rw = md(p_rw + 1, 8192);
  double n0 = std::floor(1687 * rsc); n1 = std::floor(1999 * rsc); n2 = std::floor(2371 * rsc); n3 = std::floor(2753 * rsc);
  double o0 = pk(rv0, md(p_rw - n0 + 8192, 8192)), o1 = pk(rv1, md(p_rw - n1 + 8192, 8192)), o2 = pk(rv2, md(p_rw - n2 + 8192, 8192)), o3 = pk(rv3, md(p_rw - n3 + 8192, 8192));
  double rdc = 1 - std::exp((0 - twopi * (16000 - 14500 * revdamp)) / fs);
  p_r0 = p_r0 + (o0 - p_r0) * rdc; p_r1 = p_r1 + (o1 - p_r1) * rdc; p_r2 = p_r2 + (o2 - p_r2) * rdc; p_r3 = p_r3 + (o3 - p_r3) * rdc;
  double rtime = 0.35 + 7.65 * revsize * revsize;
  double q0 = p_r0 * std::pow(10, (0 - 3) * n0 / (fs * rtime)), q1 = p_r1 * std::pow(10, (0 - 3) * n1 / (fs * rtime)), q2 = p_r2 * std::pow(10, (0 - 3) * n2 / (fs * rtime)), q3 = p_r3 * std::pow(10, (0 - 3) * n3 / (fs * rtime));
  double hs = (q0 + q1 + q2 + q3) * 0.5;
  po(rv0, yb + q0 - hs, p_rw); po(rv1, yb + q1 - hs, p_rw); po(rv2, yb + q2 - hs, p_rw); po(rv3, yb + q3 - hs, p_rw);
  fxl = fxl * (1 - 0.25 * revmix) + revmix * 0.9 * (p_r0 + p_r2); fxr = fxr * (1 - 0.25 * revmix) + revmix * 0.9 * (p_r1 + p_r3);
  double al2 = std::fabs(fxl), ar2 = std::fabs(fxr);
  out1 = al2 <= 0.7 ? fxl : (fxl > 0 ? 1 : -1) * (0.7 + 0.3 * std::tanh((al2 - 0.7) / 0.3));
  out2 = ar2 <= 0.7 ? fxr : (fxr > 0 ? 1 : -1) * (0.7 + 0.3 * std::tanh((ar2 - 0.7) / 0.3));
  // ---- the display's view ----
  p_sc = md(p_sc + 1, SCOPE_LEN); meterPoke(outv, SCOPE + (int) p_sc);
  if (md(p_sc, 32) == 0)
  {
    mMeter.fc = fc; mMeter.fenv = p_fe; mMeter.aenv = p_ae; mMeter.pitch = base; mMeter.gate = kg; mMeter.ntrig = p_nt;
    mMeter.scpos = p_sc; mMeter.fs = fs; mMeter.mod = modv;
  }
  // ---- write the state back ----
  ph1 = p_ph1; ph2 = p_ph2; ph3 = p_ph3; pitch = p_pitch; target = p_target; vel = p_vel;
  fenv = p_fe; fstage = p_fst; aenv = p_ae; astage = p_ast; lastkt = p_lkt; lastkg = p_lkg; ntrig = p_nt;
  y0 = p_y0; y1 = p_y1; y2 = p_y2; y3 = p_y3; t0 = p_t0; t1 = p_t1; t2 = p_t2; t3 = p_t3;
  hpa = p_hpa; hpb = p_hpb; hin = p_hin; hfb = p_hfb; lastout = p_last;
  pk0 = p_pk0; pk1 = p_pk1; pk2 = p_pk2; dr1 = p_dr1; dr2 = p_dr2; dr3 = p_dr3; drt1 = p_drt1; drt2 = p_drt2; drt3 = p_drt3; drc = p_drc;
  modlp = p_modlp; lfoph = p_lfo; firp = p_firp; dco = p_dco; scpos = p_sc;
  ddc = p_ddc; dpi = p_dpi; dpo = p_dpo; dtone = p_dtone; cwi = p_cw; cph = p_cph; dwi = p_dw; dtime = p_dtm; dlpl = p_dll; dlpr = p_dlr; rwi = p_rw; rl0 = p_r0; rl1 = p_r1; rl2 = p_r2; rl3 = p_r3; awi = p_aw;
}
