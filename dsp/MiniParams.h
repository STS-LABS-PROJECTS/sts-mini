// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kTune = 0, kGlide, kGlon, kMmix, kMamt, kLfor, kOscm, kFilm, kLegato, kR1, kW1, kR2, kW2, kD2, kR3, kW3, kD3, kO3kbd, kV1, kOn1, kV2, kOn2, kV3, kOn3, kNzv, kNzon, kPink, kFbv, kFbon, kCut, kEmph, kCont, kKb1, kKb2, kFtype, kFa, kFd, kFsus, kFr, kAa, kAd, kAsus, kAr, kDsw, kEnvt, kOctave, kVol, kDrift, kVelg, kVelf, kVelc, kBendr, kDrvon, kDrv, kDrvtone, kChoon, kChorate, kChodepth, kChomix, kDlyon, kDlydiv, kDlyfb, kDlymix, kDlytone, kDlypp, kRevon, kRevsize, kRevdamp, kRevmix,
  kNumParams
};

struct MiniParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "Off", "On" };
static const char* const kE1[] = { "LO", "32", "16", "8", "4", "2" };
static const char* const kE2[] = { "Triangle", "Shark", "Saw", "Square", "Wide", "Narrow" };
static const char* const kE3[] = { "Triangle", "Rev Saw", "Saw", "Square", "Wide", "Narrow" };
static const char* const kE4[] = { "White", "Pink" };
static const char* const kE5[] = { "24 dB", "12 dB" };
static const char* const kE6[] = { "Classic", "ADSR" };
static const char* const kE7[] = { "-2", "-1", "0", "+1" };
static const char* const kE8[] = { "1/16", "1/8T", "1/8", "1/4T", "1/8D", "1/4", "1/4D", "1/2" };

static const MiniParamSpec kMiniParams[kNumParams] = {
  { "tune", "Tune", "Tune", -12.0, 12.0, 0.0, 0, nullptr, "st", "tune", 1.0, 0.0 },
  { "glide", "Glide Time", "Glide", 0.0, 100.0, 30.0, 0, nullptr, "pct", "glide", 0.01, 0.0 },
  { "glon", "Glide", "Glide On", 0.0, 1.0, 0.0, 2, kE0, "enum", "glon", 1.0, 0.0 },
  { "mmix", "Mod Mix", "Mod Mix", 0.0, 100.0, 0.0, 0, nullptr, "pct", "mmix", 0.01, 0.0 },
  { "mamt", "Mod Amount", "Mod Amt", 0.0, 100.0, 0.0, 0, nullptr, "pct", "mamt", 0.01, 0.0 },
  { "lfor", "LFO Rate", "LFO Rate", 0.0, 100.0, 55.0, 0, nullptr, "pct", "lfor", 0.01, 0.0 },
  { "oscm", "Osc Modulation", "Osc Mod", 0.0, 1.0, 1.0, 2, kE0, "enum", "oscm", 1.0, 0.0 },
  { "film", "Filter Modulation", "Filt Mod", 0.0, 1.0, 0.0, 2, kE0, "enum", "film", 1.0, 0.0 },
  { "legato", "Legato", "Legato", 0.0, 1.0, 1.0, 2, kE0, "enum", nullptr, 1.0, 0.0 },
  { "r1", "Osc 1 Range", "Range 1", 0.0, 5.0, 3.0, 6, kE1, "enum", "r1", 1.0, 0.0 },
  { "w1", "Osc 1 Wave", "Wave 1", 0.0, 5.0, 2.0, 6, kE2, "enum", "w1", 1.0, 0.0 },
  { "r2", "Osc 2 Range", "Range 2", 0.0, 5.0, 3.0, 6, kE1, "enum", "r2", 1.0, 0.0 },
  { "w2", "Osc 2 Wave", "Wave 2", 0.0, 5.0, 2.0, 6, kE2, "enum", "w2", 1.0, 0.0 },
  { "d2", "Osc 2 Frequency", "Freq 2", -7.0, 7.0, 0.08, 0, nullptr, "st", "d2", 1.0, 0.0 },
  { "r3", "Osc 3 Range", "Range 3", 0.0, 5.0, 2.0, 6, kE1, "enum", "r3", 1.0, 0.0 },
  { "w3", "Osc 3 Wave", "Wave 3", 0.0, 5.0, 4.0, 6, kE3, "enum", "w3", 1.0, 0.0 },
  { "d3", "Osc 3 Frequency", "Freq 3", -7.0, 7.0, -0.05, 0, nullptr, "st", "d3", 1.0, 0.0 },
  { "o3kbd", "Osc 3 Control", "Osc3 Kbd", 0.0, 1.0, 1.0, 2, kE0, "enum", "o3kbd", 1.0, 0.0 },
  { "v1", "Osc 1 Volume", "Vol 1", 0.0, 100.0, 100.0, 0, nullptr, "pct", "v1", 0.01, 0.0 },
  { "on1", "Osc 1 On", "Osc 1", 0.0, 1.0, 1.0, 2, kE0, "enum", "on1", 1.0, 0.0 },
  { "v2", "Osc 2 Volume", "Vol 2", 0.0, 100.0, 80.0, 0, nullptr, "pct", "v2", 0.01, 0.0 },
  { "on2", "Osc 2 On", "Osc 2", 0.0, 1.0, 1.0, 2, kE0, "enum", "on2", 1.0, 0.0 },
  { "v3", "Osc 3 Volume", "Vol 3", 0.0, 100.0, 60.0, 0, nullptr, "pct", "v3", 0.01, 0.0 },
  { "on3", "Osc 3 On", "Osc 3", 0.0, 1.0, 0.0, 2, kE0, "enum", "on3", 1.0, 0.0 },
  { "nzv", "Noise Volume", "Noise", 0.0, 100.0, 50.0, 0, nullptr, "pct", "nzv", 0.01, 0.0 },
  { "nzon", "Noise On", "Noise On", 0.0, 1.0, 0.0, 2, kE0, "enum", "nzon", 1.0, 0.0 },
  { "pink", "Noise Color", "Pink", 0.0, 1.0, 0.0, 2, kE4, "enum", "pink", 1.0, 0.0 },
  { "fbv", "Feedback", "Feedback", 0.0, 100.0, 40.0, 0, nullptr, "pct", "fbv", 0.01, 0.0 },
  { "fbon", "Feedback On", "Fb On", 0.0, 1.0, 0.0, 2, kE0, "enum", "fbon", 1.0, 0.0 },
  { "cut", "Cutoff", "Cutoff", 0.0, 100.0, 45.0, 0, nullptr, "pct", "cut", 0.01, 0.0 },
  { "emph", "Emphasis", "Emphasis", 0.0, 100.0, 30.0, 0, nullptr, "pct", "emph", 0.01, 0.0 },
  { "cont", "Contour Amount", "Contour", 0.0, 100.0, 50.0, 0, nullptr, "pct", "cont", 0.01, 0.0 },
  { "kb1", "Keyboard Control 1", "Kbd 1/3", 0.0, 1.0, 1.0, 2, kE0, "enum", "kb1", 1.0, 0.0 },
  { "kb2", "Keyboard Control 2", "Kbd 2/3", 0.0, 1.0, 0.0, 2, kE0, "enum", "kb2", 1.0, 0.0 },
  { "ftype", "Filter Slope", "Slope", 0.0, 1.0, 0.0, 2, kE5, "enum", "ftype", 1.0, 0.0 },
  { "fa", "Filter Attack", "F Attack", 0.0, 100.0, 15.0, 0, nullptr, "pct", "fa", 0.01, 0.0 },
  { "fd", "Filter Decay", "F Decay", 0.0, 100.0, 45.0, 0, nullptr, "pct", "fd", 0.01, 0.0 },
  { "fsus", "Filter Sustain", "F Sustain", 0.0, 100.0, 35.0, 0, nullptr, "pct", "fsus", 0.01, 0.0 },
  { "fr", "Filter Release", "F Release", 0.0, 100.0, 45.0, 0, nullptr, "pct", "fr", 0.01, 0.0 },
  { "aa", "Amp Attack", "A Attack", 0.0, 100.0, 5.0, 0, nullptr, "pct", "aa", 0.01, 0.0 },
  { "ad", "Amp Decay", "A Decay", 0.0, 100.0, 45.0, 0, nullptr, "pct", "ad", 0.01, 0.0 },
  { "asus", "Amp Sustain", "A Sustain", 0.0, 100.0, 90.0, 0, nullptr, "pct", "asus", 0.01, 0.0 },
  { "ar", "Amp Release", "A Release", 0.0, 100.0, 30.0, 0, nullptr, "pct", "ar", 0.01, 0.0 },
  { "dsw", "Decay Switch", "Decay", 0.0, 1.0, 1.0, 2, kE0, "enum", "dsw", 1.0, 0.0 },
  { "envt", "Contour Mode", "Mode", 0.0, 1.0, 0.0, 2, kE6, "enum", "envt", 1.0, 0.0 },
  { "octave", "Octave", "Octave", 0.0, 3.0, 2.0, 4, kE7, "enum", "octs", 12.0, -24.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 20.0, 0, nullptr, "pct", "vol", 0.02, 0.0 },
  { "drift", "Drift", "Drift", 0.0, 100.0, 30.0, 0, nullptr, "pct", "drift", 0.01, 0.0 },
  { "velg", "Velocity to Level", "Vel Amp", 0.0, 100.0, 30.0, 0, nullptr, "pct", "velg", 0.01, 0.0 },
  { "velf", "Velocity to Cutoff", "Vel Cut", 0.0, 100.0, 0.0, 0, nullptr, "pct", "velf", 0.01, 0.0 },
  { "velc", "Velocity to Contour", "Vel Cont", 0.0, 100.0, 30.0, 0, nullptr, "pct", "velc", 0.01, 0.0 },
  { "bendr", "Bend Range", "Bend", 1.0, 12.0, 2.0, 0, nullptr, "int", nullptr, 1.0, 0.0 },
  { "drvon", "Drive On", "Drive On", 0.0, 1.0, 0.0, 2, kE0, "enum", "drvon", 1.0, 0.0 },
  { "drv", "Drive", "Drive", 0.0, 100.0, 35.0, 0, nullptr, "pct", "drv", 0.01, 0.0 },
  { "drvtone", "Drive Tone", "Drv Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "drvtone", 0.01, 0.0 },
  { "choon", "Chorus On", "Chorus On", 0.0, 1.0, 0.0, 2, kE0, "enum", "choon", 1.0, 0.0 },
  { "chorate", "Chorus Rate", "Cho Rate", 0.0, 100.0, 30.0, 0, nullptr, "pct", "chorate", 0.01, 0.0 },
  { "chodepth", "Chorus Depth", "Cho Depth", 0.0, 100.0, 45.0, 0, nullptr, "pct", "chodepth", 0.01, 0.0 },
  { "chomix", "Chorus Mix", "Cho Mix", 0.0, 100.0, 50.0, 0, nullptr, "pct", "chomix", 0.01, 0.0 },
  { "dlyon", "Delay On", "Delay On", 0.0, 1.0, 0.0, 2, kE0, "enum", "dlyon", 1.0, 0.0 },
  { "dlydiv", "Delay Time", "Dly Time", 0.0, 7.0, 4.0, 8, kE8, "enum", "dlydiv", 1.0, 0.0 },
  { "dlyfb", "Delay Feedback", "Dly Fb", 0.0, 100.0, 35.0, 0, nullptr, "pct", "dlyfb", 0.01, 0.0 },
  { "dlymix", "Delay Mix", "Dly Mix", 0.0, 100.0, 25.0, 0, nullptr, "pct", "dlymix", 0.01, 0.0 },
  { "dlytone", "Delay Tone", "Dly Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "dlytone", 0.01, 0.0 },
  { "dlypp", "Ping-Pong", "Ping-Pong", 0.0, 1.0, 1.0, 2, kE0, "enum", "dlypp", 1.0, 0.0 },
  { "revon", "Reverb On", "Reverb On", 0.0, 1.0, 0.0, 2, kE0, "enum", "revon", 1.0, 0.0 },
  { "revsize", "Reverb Size", "Rev Size", 0.0, 100.0, 45.0, 0, nullptr, "pct", "revsize", 0.01, 0.0 },
  { "revdamp", "Reverb Damp", "Rev Damp", 0.0, 100.0, 50.0, 0, nullptr, "pct", "revdamp", 0.01, 0.0 },
  { "revmix", "Reverb Mix", "Rev Mix", 0.0, 100.0, 22.0, 0, nullptr, "pct", "revmix", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kMiniLegacyParams = 159;
static const int kMiniLegacyMap[kMiniLegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };
