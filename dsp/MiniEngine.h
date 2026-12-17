// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The STS-MINI voice and effects: a line-by-line port of the instrument's gen~ engine (written first for its
// Max for Live version), without the sequencer / arpeggiator (the plugin has none):
// three oscillators, mixer with noise and feedback, saturating 4-stage ladder 2× oversampled through a half-band FIR,
// RC contours, glide, modulation, drive · chorus · delay · reverb. Its noise() is the translator's xorshift32 with the
// same seed, so the two match sample by sample.
#pragma once
#include <vector>

// the gen~ Params: name, default, min, max (as declared in the GenExpr source)
#define MINI_GEN_PARAMS(X) \
  X(r1, 3, 0, 5) X(w1, 2, 0, 5) X(on1, 1, 0, 1) X(v1, 1, 0, 1) \
  X(r2, 3, 0, 5) X(w2, 2, 0, 5) X(on2, 1, 0, 1) X(v2, 0.8, 0, 1) X(d2, 0.08, -7, 7) \
  X(r3, 2, 0, 5) X(w3, 4, 0, 5) X(on3, 0, 0, 1) X(v3, 0.6, 0, 1) X(d3, -0.05, -7, 7) X(o3kbd, 1, 0, 1) \
  X(nzv, 0.5, 0, 1) X(nzon, 0, 0, 1) X(pink, 0, 0, 1) X(fbv, 0.4, 0, 1) X(fbon, 0, 0, 1) \
  X(cut, 0.45, 0, 1) X(emph, 0.3, 0, 1) X(cont, 0.5, 0, 1) X(kb1, 1, 0, 1) X(kb2, 0, 0, 1) X(ftype, 0, 0, 1) \
  X(fa, 0.15, 0, 1) X(fd, 0.45, 0, 1) X(fsus, 0.35, 0, 1) X(fr, 0.45, 0, 1) \
  X(aa, 0.05, 0, 1) X(ad, 0.45, 0, 1) X(asus, 0.9, 0, 1) X(ar, 0.3, 0, 1) \
  X(envt, 0, 0, 1) X(dsw, 1, 0, 1) X(glide, 0.3, 0, 1) X(glon, 0, 0, 1) \
  X(mmix, 0, 0, 1) X(mamt, 0, 0, 1) X(lfor, 0.55, 0, 1) X(wheel, 0, 0, 1) X(oscm, 0, 0, 1) X(film, 0, 0, 1) \
  X(bend, 0, -24, 24) X(tune, 0, -12, 12) X(octs, 0, -24, 24) X(vol, 0.6, 0, 2) X(drift, 0.3, 0, 1) \
  X(velg, 0.3, 0, 1) X(velf, 0, 0, 1) X(velc, 0.3, 0, 1) \
  X(kn, 48, -1e300, 1e300) X(kv, 0.8, 0, 1) X(kt, 0, -1e300, 1e300) X(kg, 0, 0, 1) X(ks, 0, 0, 1) \
  X(drvon, 0, 0, 1) X(drv, 0.35, 0, 1) X(drvtone, 0.55, 0, 1) \
  X(choon, 0, 0, 1) X(chorate, 0.3, 0, 1) X(chodepth, 0.45, 0, 1) X(chomix, 0.5, 0, 1) \
  X(dlyon, 0, 0, 1) X(dlydiv, 4, 0, 7) X(dlyfb, 0.35, 0, 1) X(dlymix, 0.25, 0, 1) X(dlytone, 0.55, 0, 1) X(dlypp, 1, 0, 1) X(tempo, 120, 20, 999) \
  X(revon, 0, 0, 1) X(revsize, 0.45, 0, 1) X(revdamp, 0.5, 0, 1) X(revmix, 0.22, 0, 1)

struct MiniMeter { double fc, fenv, aenv, pitch, gate, ntrig, scpos, fs, mod; };

class MiniEngine
{
public:
  static constexpr int kScopeLen = 512;
  MiniEngine();
  void setSampleRate(double fs);                    // resets all state (and the noise seed)
  /** sets the gen~ Param of that name (clamped to its range, as gen~ does); false if unknown */
  bool set(const char* name, double v);
  double get(const char* name) const;
  /** one sample: writes the stereo output */
  void tick(double& out1, double& out2);
  const MiniMeter& meter() const { return mMeter; }
  int copyScope(float* dst, int max) const;         // the output scope, oldest first
  static constexpr int kMeterLen = 32 + kScopeLen;
  /** the meter buffer ("mnm") as gen~ writes it: [1..9] fc fenv aenv pitch gate ntrig scpos fs mod ([0] and [10], the
   *  sequencer's step and step count, stay 0), the scope ring from 32 */
  void copyMeter(float* dst) const;

#define MINI_DECL(n, d, lo, hi) double n = d;
  MINI_GEN_PARAMS(MINI_DECL)
#undef MINI_DECL

private:
  double noise();
  void reset();
  double mFs = 48000;
  unsigned int mNs = 2463534242u;
  double mScope[kScopeLen] = {};
  MiniMeter mMeter {};
  // the half-band FIR's non-zero taps
  int mNz = 0; int mTapIdx[47]; double mTap[47];
  // gen~ Data
  double fir[94], chb[4096], rv0[8192], rv1[8192], rv2[8192], rv3[8192], apa[2048], apb[2048];
  std::vector<double> dyl, dyr;   // 192000 each, allocated once
  // gen~ Histories
  double ph1, ph2, ph3, pitch, target, vel, fenv, fstage, aenv, astage, lastkt, lastkg, ntrig,
    y0, y1, y2, y3, t0, t1, t2, t3, hpa, hpb, hin, hfb, lastout,
    pk0, pk1, pk2, dr1, dr2, dr3, drt1, drt2, drt3, drc, modlp, lfoph, firp, dco, scpos,
    ddc, dpi, dpo, dtone, cwi, cph, dwi, dtime, dlpl, dlpr, rwi, rl0, rl1, rl2, rl3, awi;
};
