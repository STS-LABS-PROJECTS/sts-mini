// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-MINI v8ui brain's note handling (see MiniBrain.h). Names follow ui/src/device.js.
#include "MiniBrain.h"
#include <algorithm>
#include <cstring>

namespace {
int indexOf(const int* a, int n, int v) { for (int i = 0; i < n; i++) if (a[i] == v) return i; return -1; }
void removeAt(int* a, int& n, int i) { for (int k = i; k + 1 < n; k++) a[k] = a[k + 1]; n--; }
}

void MiniBrain::setParam(const char* key, const char* gen, double v, double scale, double off)
{
  if (!std::strcmp(key, "legato")) mLegato = v; else if (!std::strcmp(key, "bendr")) mBendr = v;
  if (gen) mE.set(gen, v * scale + off);
}

void MiniBrain::midinote(int n, int v)
{
  if (v > 0)
  {
    const bool legato = mNHeld > 0 && mLegato > 0.5; if (mNHeld < 128) mHeld[mNHeld++] = n;
    mE.set("kn", n); mE.set("kv", v / 127.0); mE.set("ks", legato ? 1 : 0); mE.set("kt", ++mKt); mE.set("kg", 1);
  }
  else
  {
    const int i = indexOf(mHeld, mNHeld, n); if (i >= 0) removeAt(mHeld, mNHeld, i);
    if (mNHeld) { mE.set("kn", mHeld[mNHeld - 1]); mE.set("ks", mLegato > 0.5 ? 1 : 0); mE.set("kt", ++mKt); }
    else mE.set("kg", 0);
  }
}

void MiniBrain::bend(double c) { mE.set("bend", std::max(-1.0, std::min(1.0, c)) * mBendr); }
void MiniBrain::cc(int n, int v) { if (n == 1) mE.set("wheel", v / 127.0); }
