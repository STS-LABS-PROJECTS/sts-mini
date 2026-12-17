# STS-MINI — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/MiniParams.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 69 are automatable and saved with your project.

- [Global](#global)
- [Glide](#glide)
- [Mod](#mod)
- [Osc 1](#osc-1)
- [Osc 2](#osc-2)
- [Osc 3](#osc-3)
- [Noise](#noise)
- [Feedback](#feedback)
- [Keyboard Control](#keyboard-control)
- [Filter](#filter)
- [Amp](#amp)
- [Velocity](#velocity)
- [Drive](#drive)
- [Chorus](#chorus)
- [Delay](#delay)
- [Reverb](#reverb)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Tune | −12 … 12 st | 0 st |
| 5 | LFO Rate | 0 … 100 % | 55 % |
| 6 | Osc Modulation | Off · On | On |
| 7 | Filter Modulation | Off · On | Off |
| 8 | Legato | Off · On | On |
| 29 | Cutoff | 0 … 100 % | 45 % |
| 30 | Emphasis | 0 … 100 % | 30 % |
| 31 | Contour Amount | 0 … 100 % | 50 % |
| 43 | Decay Switch | Off · On | On |
| 44 | Contour Mode | Classic · ADSR | Classic |
| 45 | Octave | -2 · -1 · 0 · +1 | 0 |
| 46 | Volume | 0 … 100 % | 20 % |
| 47 | Drift | 0 … 100 % | 30 % |
| 51 | Bend Range | 1 … 12 | 2 |
| 64 | Ping-Pong | Off · On | On |

## Glide

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 1 | Glide Time | 0 … 100 % | 30 % |
| 2 | Glide | Off · On | Off |

## Mod

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 3 | Mod Mix | 0 … 100 % | 0 % |
| 4 | Mod Amount | 0 … 100 % | 0 % |

## Osc 1

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 9 | Osc 1 Range | LO · 32 · 16 · 8 · 4 · 2 | 8 |
| 10 | Osc 1 Wave | Triangle · Shark · Saw · Square · Wide · Narrow | Saw |
| 18 | Osc 1 Volume | 0 … 100 % | 100 % |
| 19 | Osc 1 On | Off · On | On |

## Osc 2

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 11 | Osc 2 Range | LO · 32 · 16 · 8 · 4 · 2 | 8 |
| 12 | Osc 2 Wave | Triangle · Shark · Saw · Square · Wide · Narrow | Saw |
| 13 | Osc 2 Frequency | −7 … 7 st | 0.08 st |
| 20 | Osc 2 Volume | 0 … 100 % | 80 % |
| 21 | Osc 2 On | Off · On | On |

## Osc 3

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 14 | Osc 3 Range | LO · 32 · 16 · 8 · 4 · 2 | 16 |
| 15 | Osc 3 Wave | Triangle · Rev Saw · Saw · Square · Wide · Narrow | Wide |
| 16 | Osc 3 Frequency | −7 … 7 st | −0.05 st |
| 17 | Osc 3 Control | Off · On | On |
| 22 | Osc 3 Volume | 0 … 100 % | 60 % |
| 23 | Osc 3 On | Off · On | Off |

## Noise

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 24 | Noise Volume | 0 … 100 % | 50 % |
| 25 | Noise On | Off · On | Off |
| 26 | Noise Color | White · Pink | White |

## Feedback

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 27 | Feedback | 0 … 100 % | 40 % |
| 28 | Feedback On | Off · On | Off |

## Keyboard Control

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 32 | Keyboard Control 1 | Off · On | On |
| 33 | Keyboard Control 2 | Off · On | Off |

## Filter

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 34 | Filter Slope | 24 dB · 12 dB | 24 dB |
| 35 | Filter Attack | 0 … 100 % | 15 % |
| 36 | Filter Decay | 0 … 100 % | 45 % |
| 37 | Filter Sustain | 0 … 100 % | 35 % |
| 38 | Filter Release | 0 … 100 % | 45 % |

## Amp

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 39 | Amp Attack | 0 … 100 % | 5 % |
| 40 | Amp Decay | 0 … 100 % | 45 % |
| 41 | Amp Sustain | 0 … 100 % | 90 % |
| 42 | Amp Release | 0 … 100 % | 30 % |

## Velocity

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 48 | Velocity to Level | 0 … 100 % | 30 % |
| 49 | Velocity to Cutoff | 0 … 100 % | 0 % |
| 50 | Velocity to Contour | 0 … 100 % | 30 % |

## Drive

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 52 | Drive On | Off · On | Off |
| 53 | Drive | 0 … 100 % | 35 % |
| 54 | Drive Tone | 0 … 100 % | 55 % |

## Chorus

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 55 | Chorus On | Off · On | Off |
| 56 | Chorus Rate | 0 … 100 % | 30 % |
| 57 | Chorus Depth | 0 … 100 % | 45 % |
| 58 | Chorus Mix | 0 … 100 % | 50 % |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 59 | Delay On | Off · On | Off |
| 60 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 61 | Delay Feedback | 0 … 100 % | 35 % |
| 62 | Delay Mix | 0 … 100 % | 25 % |
| 63 | Delay Tone | 0 … 100 % | 55 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 65 | Reverb On | Off · On | Off |
| 66 | Reverb Size | 0 … 100 % | 45 % |
| 67 | Reverb Damp | 0 … 100 % | 50 % |
| 68 | Reverb Mix | 0 … 100 % | 22 % |


[← back to the README](../README.md)
