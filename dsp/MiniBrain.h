// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// What the M4L device's v8ui brain does that a plugin must do with its editor closed (ui/src/device.js midinote /
// bend / cc): a mono note stack with legato, pitch bend and the mod wheel. The plugin has no sequencer. It talks to
// the engine through its gen~ Params, exactly as the brain does. Main thread or audio thread, never both at once (the
// plugin calls it from ProcessBlock).
#pragma once
#include "MiniEngine.h"

class MiniBrain
{
public:
  explicit MiniBrain(MiniEngine& e) : mE(e) {}
  /** a parameter changed, in UI units (key as in mini-params.mjs); forwards it (value × scale + off) to gen~ */
  void setParam(const char* key, const char* gen, double uiValue, double scale, double off);
  void noteOn(int note, int vel) { midinote(note, vel); }
  void noteOff(int note) { midinote(note, 0); }
  void bend(double c);                       // −1 … 1
  void cc(int n, int v);
  /** MIDI all notes off / all sound off: nothing held, the gate closed */
  void allNotesOff() { mNHeld = 0; mE.set("kg", 0); }
private:
  void midinote(int n, int v);
  MiniEngine& mE;
  int mHeld[128]; int mNHeld = 0;
  double mKt = 0;
  double mLegato = 1, mBendr = 2;
};
