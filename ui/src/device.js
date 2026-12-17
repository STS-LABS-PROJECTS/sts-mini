// STS-MINI — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-MINI · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var M = {"METER_STEP":0,"M_FC":1,"M_FENV":2,"M_AENV":3,"M_PITCH":4,"M_GATE":5,"M_NTRIG":6,"M_SCPOS":7,"M_FS":8,"M_MOD":9,"M_STEPN":10,"PAT_STRIDE":5,"ARP":100,"SCOPE":32,"SCOPE_LEN":512};
var PARAMS = [{"k":"tune","n":"Tune","s":"Tune","type":"float","min":-12,"max":12,"init":0,"unit":"st","gen":"tune","scale":1},{"k":"glide","n":"Glide Time","s":"Glide","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"glide","scale":0.01},{"k":"glon","n":"Glide","s":"Glide On","type":"enum","e":["Off","On"],"init":0,"gen":"glon"},{"k":"mmix","n":"Mod Mix","s":"Mod Mix","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"mmix","scale":0.01},{"k":"mamt","n":"Mod Amount","s":"Mod Amt","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"mamt","scale":0.01},{"k":"lfor","n":"LFO Rate","s":"LFO Rate","type":"float","min":0,"max":100,"init":55,"unit":"pct","gen":"lfor","scale":0.01},{"k":"oscm","n":"Osc Modulation","s":"Osc Mod","type":"enum","e":["Off","On"],"init":1,"gen":"oscm"},{"k":"film","n":"Filter Modulation","s":"Filt Mod","type":"enum","e":["Off","On"],"init":0,"gen":"film"},{"k":"legato","n":"Legato","s":"Legato","type":"enum","e":["Off","On"],"init":1,"gen":null},{"k":"r1","n":"Osc 1 Range","s":"Range 1","type":"enum","e":["LO","32","16","8","4","2"],"init":3,"gen":"r1"},{"k":"w1","n":"Osc 1 Wave","s":"Wave 1","type":"enum","e":["Triangle","Shark","Saw","Square","Wide","Narrow"],"init":2,"gen":"w1"},{"k":"r2","n":"Osc 2 Range","s":"Range 2","type":"enum","e":["LO","32","16","8","4","2"],"init":3,"gen":"r2"},{"k":"w2","n":"Osc 2 Wave","s":"Wave 2","type":"enum","e":["Triangle","Shark","Saw","Square","Wide","Narrow"],"init":2,"gen":"w2"},{"k":"d2","n":"Osc 2 Frequency","s":"Freq 2","type":"float","min":-7,"max":7,"init":0.08,"unit":"st","gen":"d2","scale":1},{"k":"r3","n":"Osc 3 Range","s":"Range 3","type":"enum","e":["LO","32","16","8","4","2"],"init":2,"gen":"r3"},{"k":"w3","n":"Osc 3 Wave","s":"Wave 3","type":"enum","e":["Triangle","Rev Saw","Saw","Square","Wide","Narrow"],"init":4,"gen":"w3"},{"k":"d3","n":"Osc 3 Frequency","s":"Freq 3","type":"float","min":-7,"max":7,"init":-0.05,"unit":"st","gen":"d3","scale":1},{"k":"o3kbd","n":"Osc 3 Control","s":"Osc3 Kbd","type":"enum","e":["Off","On"],"init":1,"gen":"o3kbd"},{"k":"v1","n":"Osc 1 Volume","s":"Vol 1","type":"float","min":0,"max":100,"init":100,"unit":"pct","gen":"v1","scale":0.01},{"k":"on1","n":"Osc 1 On","s":"Osc 1","type":"enum","e":["Off","On"],"init":1,"gen":"on1"},{"k":"v2","n":"Osc 2 Volume","s":"Vol 2","type":"float","min":0,"max":100,"init":80,"unit":"pct","gen":"v2","scale":0.01},{"k":"on2","n":"Osc 2 On","s":"Osc 2","type":"enum","e":["Off","On"],"init":1,"gen":"on2"},{"k":"v3","n":"Osc 3 Volume","s":"Vol 3","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"v3","scale":0.01},{"k":"on3","n":"Osc 3 On","s":"Osc 3","type":"enum","e":["Off","On"],"init":0,"gen":"on3"},{"k":"nzv","n":"Noise Volume","s":"Noise","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"nzv","scale":0.01},{"k":"nzon","n":"Noise On","s":"Noise On","type":"enum","e":["Off","On"],"init":0,"gen":"nzon"},{"k":"pink","n":"Noise Color","s":"Pink","type":"enum","e":["White","Pink"],"init":0,"gen":"pink"},{"k":"fbv","n":"Feedback","s":"Feedback","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"fbv","scale":0.01},{"k":"fbon","n":"Feedback On","s":"Fb On","type":"enum","e":["Off","On"],"init":0,"gen":"fbon"},{"k":"cut","n":"Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"cut","scale":0.01},{"k":"emph","n":"Emphasis","s":"Emphasis","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"emph","scale":0.01},{"k":"cont","n":"Contour Amount","s":"Contour","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"cont","scale":0.01},{"k":"kb1","n":"Keyboard Control 1","s":"Kbd 1/3","type":"enum","e":["Off","On"],"init":1,"gen":"kb1"},{"k":"kb2","n":"Keyboard Control 2","s":"Kbd 2/3","type":"enum","e":["Off","On"],"init":0,"gen":"kb2"},{"k":"ftype","n":"Filter Slope","s":"Slope","type":"enum","e":["24 dB","12 dB"],"init":0,"gen":"ftype"},{"k":"fa","n":"Filter Attack","s":"F Attack","type":"float","min":0,"max":100,"init":15,"unit":"pct","gen":"fa","scale":0.01},{"k":"fd","n":"Filter Decay","s":"F Decay","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"fd","scale":0.01},{"k":"fsus","n":"Filter Sustain","s":"F Sustain","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"fsus","scale":0.01},{"k":"fr","n":"Filter Release","s":"F Release","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"fr","scale":0.01},{"k":"aa","n":"Amp Attack","s":"A Attack","type":"float","min":0,"max":100,"init":5,"unit":"pct","gen":"aa","scale":0.01},{"k":"ad","n":"Amp Decay","s":"A Decay","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"ad","scale":0.01},{"k":"asus","n":"Amp Sustain","s":"A Sustain","type":"float","min":0,"max":100,"init":90,"unit":"pct","gen":"asus","scale":0.01},{"k":"ar","n":"Amp Release","s":"A Release","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"ar","scale":0.01},{"k":"dsw","n":"Decay Switch","s":"Decay","type":"enum","e":["Off","On"],"init":1,"gen":"dsw"},{"k":"envt","n":"Contour Mode","s":"Mode","type":"enum","e":["Classic","ADSR"],"init":0,"gen":"envt"},{"k":"octave","n":"Octave","s":"Octave","type":"enum","e":["-2","-1","0","+1"],"init":2,"gen":"octs","scale":12,"off":-24},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":20,"unit":"pct","gen":"vol","scale":0.02},{"k":"drift","n":"Drift","s":"Drift","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"drift","scale":0.01},{"k":"velg","n":"Velocity to Level","s":"Vel Amp","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"velg","scale":0.01},{"k":"velf","n":"Velocity to Cutoff","s":"Vel Cut","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"velf","scale":0.01},{"k":"velc","n":"Velocity to Contour","s":"Vel Cont","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"velc","scale":0.01},{"k":"bendr","n":"Bend Range","s":"Bend","type":"float","min":1,"max":12,"init":2,"unit":"int","gen":null},{"k":"drvon","n":"Drive On","s":"Drive On","type":"enum","e":["Off","On"],"init":0,"gen":"drvon"},{"k":"drv","n":"Drive","s":"Drive","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"drv","scale":0.01},{"k":"drvtone","n":"Drive Tone","s":"Drv Tone","type":"float","min":0,"max":100,"init":55,"unit":"pct","gen":"drvtone","scale":0.01},{"k":"choon","n":"Chorus On","s":"Chorus On","type":"enum","e":["Off","On"],"init":0,"gen":"choon"},{"k":"chorate","n":"Chorus Rate","s":"Cho Rate","type":"float","min":0,"max":100,"init":30,"unit":"pct","gen":"chorate","scale":0.01},{"k":"chodepth","n":"Chorus Depth","s":"Cho Depth","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"chodepth","scale":0.01},{"k":"chomix","n":"Chorus Mix","s":"Cho Mix","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"chomix","scale":0.01},{"k":"dlyon","n":"Delay On","s":"Delay On","type":"enum","e":["Off","On"],"init":0,"gen":"dlyon"},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"dlyfb","scale":0.01},{"k":"dlymix","n":"Delay Mix","s":"Dly Mix","type":"float","min":0,"max":100,"init":25,"unit":"pct","gen":"dlymix","scale":0.01},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"unit":"pct","gen":"dlytone","scale":0.01},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revon","n":"Reverb On","s":"Reverb On","type":"enum","e":["Off","On"],"init":0,"gen":"revon"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":45,"unit":"pct","gen":"revsize","scale":0.01},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"unit":"pct","gen":"revdamp","scale":0.01},{"k":"revmix","n":"Reverb Mix","s":"Rev Mix","type":"float","min":0,"max":100,"init":22,"unit":"pct","gen":"revmix","scale":0.01}];
var RANGES = ["LO","32","16","8","4","2"];
var WAVES = ["Triangle","Shark","Saw","Square","Wide","Narrow"];
var WAVES3 = ["Triangle","Rev Saw","Saw","Square","Wide","Narrow"];
var FACTORY = [{"name":"Bass","demo":"bass","presets":[{"n":"Init","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":50,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":45,"emph":30,"cont":50,"kb1":1,"kb2":0,"ftype":0,"fa":15,"fd":45,"fsus":35,"fr":45,"aa":5,"ad":45,"asus":90,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":20,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Electro House Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":-0.1,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":100,"on1":1,"v2":2.5,"on2":0,"v3":62.4,"on3":1,"nzv":19.2,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":16.7,"emph":30,"cont":83.1,"kb1":1,"kb2":1,"ftype":1,"fa":26.4,"fd":48.1,"fsus":12.7,"fr":51.9,"aa":27.9,"ad":67.3,"asus":58.4,"ar":45.8,"dsw":0,"envt":1,"octave":2,"vol":27.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":1,"drv":8.5,"drvtone":62.4,"choon":0,"chorate":25,"chodepth":40,"chomix":3.5,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":70,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Sine Sub","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":0,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":61.1,"on1":1,"v2":68.8,"on2":1,"v3":23.9,"on3":1,"nzv":28.5,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":10,"emph":9.7,"cont":50.2,"kb1":0,"kb2":0,"ftype":0,"fa":33.1,"fd":67.4,"fsus":12,"fr":38.6,"aa":50.4,"ad":16.2,"asus":82.8,"ar":5,"dsw":0,"envt":1,"octave":2,"vol":21.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":4.4,"drvtone":78.4,"choon":0,"chorate":25,"chodepth":40,"chomix":3,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":10,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Tech Pulse Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":-0.1,"r3":1,"w3":0,"d3":0,"o3kbd":1,"v1":78.8,"on1":1,"v2":0,"on2":0,"v3":11.3,"on3":1,"nzv":40.6,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":10,"emph":38.3,"cont":72.8,"kb1":0,"kb2":0,"ftype":1,"fa":6.4,"fd":59.6,"fsus":8.3,"fr":71.8,"aa":26.6,"ad":67.1,"asus":35.6,"ar":26.9,"dsw":0,"envt":1,"octave":2,"vol":26.4,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":1,"drv":38.7,"drvtone":80.8,"choon":0,"chorate":25,"chodepth":40,"chomix":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":78.5,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Metal Techno Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":3,"d2":0.1,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":87.5,"on1":1,"v2":91.4,"on2":1,"v3":87.2,"on3":1,"nzv":7.6,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":10,"emph":48,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":6.4,"fd":63.1,"fsus":0,"fr":11.4,"aa":35.7,"ad":54.4,"asus":71.5,"ar":26.6,"dsw":0,"envt":1,"octave":2,"vol":16.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":1,"drv":28.8,"drvtone":40.1,"choon":0,"chorate":25,"chodepth":40,"chomix":1.8,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":58.8,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Hollow Electro Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":3,"d2":-0.1,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":53.5,"on1":1,"v2":48.8,"on2":1,"v3":43.7,"on3":1,"nzv":4.6,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":49.5,"emph":39.8,"cont":59,"kb1":1,"kb2":0,"ftype":0,"fa":4.2,"fd":57.9,"fsus":27.6,"fr":37.8,"aa":10.6,"ad":50.9,"asus":51.4,"ar":16,"dsw":0,"envt":1,"octave":2,"vol":44.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":1,"drv":32.4,"drvtone":32.9,"choon":0,"chorate":25,"chodepth":40,"chomix":0.1,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":58.1,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Round Sub","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":0.1,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":100,"on1":1,"v2":63,"on2":1,"v3":67,"on3":1,"nzv":15,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":76.1,"emph":11.1,"cont":96.5,"kb1":1,"kb2":0,"ftype":1,"fa":15,"fd":81.1,"fsus":69.6,"fr":48.6,"aa":9.9,"ad":67.4,"asus":55,"ar":50.3,"dsw":0,"envt":1,"octave":2,"vol":9.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":1,"drv":7.7,"drvtone":58.1,"choon":0,"chorate":25,"chodepth":40,"chomix":1.4,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":77.9,"revdamp":50,"revmix":0},"d":"bass"},{"n":"Bass House Groove","s":{"tune":0,"glide":10,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":2,"d2":0.12,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":35.1,"emph":30,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":50,"fr":20,"aa":7.5,"ad":43.1,"asus":80,"ar":20,"dsw":1,"envt":1,"octave":2,"vol":26.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"House Sub Pure","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":0,"r2":1,"w2":0,"d2":0.04,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":70,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":25.1,"emph":0,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":100,"fr":45,"aa":7.5,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":15.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Acid Resonant Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":20.1,"emph":85,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":29.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":41.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Berlin Sequence Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":2,"r2":3,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":40,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":35.1,"emph":30,"cont":98,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":29.8,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":59.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Synthwave Drive Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":2,"d2":0.03,"r3":3,"w3":0,"d3":0,"o3kbd":1,"v1":100,"on1":1,"v2":100,"on2":1,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":60,"fbon":1,"cut":35.1,"emph":0,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":0,"fr":45,"aa":7.5,"ad":43.1,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":12.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"80s Square Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":3,"r2":2,"w2":3,"d2":0.12,"r3":1,"w3":0,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":10,"cont":77,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":46.9,"fsus":40,"fr":45,"aa":7.5,"ad":50.7,"asus":60,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":14.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Robot Pop Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":5,"r2":2,"w2":5,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":25,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":20,"fr":45,"aa":7.5,"ad":50.7,"asus":50,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":21,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Distorted Pluck Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":2,"d2":0.05,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":100,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":80,"fbon":1,"cut":60.1,"emph":30,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":0,"fr":45,"aa":7.5,"ad":43.1,"asus":50,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":11.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Reese Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":2,"d2":-0.2,"r3":2,"w3":2,"d3":0.2,"o3kbd":1,"v1":60,"on1":1,"v2":60,"on2":1,"v3":60,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":55.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":80,"fr":45,"aa":7.5,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":13.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Hollow Wood Sub","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":0,"r2":2,"w2":5,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":30,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":30.1,"emph":0,"cont":28,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":70,"fr":45,"aa":7.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":14.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Abyssal Drone Sub","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":0,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":40,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":20.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":69.5,"fd":0,"fsus":100,"fr":45,"aa":69.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":100,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Sync Effect Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":5,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":40,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":0,"fr":45,"aa":7.5,"ad":50.7,"asus":60,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":38.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"}]},{"name":"Bass Classic","demo":"bass","presets":[{"n":"P-Funk Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":0.02,"r3":1,"w3":2,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":70,"on2":1,"v3":60,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":15,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":20,"fr":45,"aa":7.5,"ad":55.2,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":14.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Super Pulse Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":4,"r2":2,"w2":4,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":20,"cont":77,"kb1":1,"kb2":0,"ftype":0,"fa":16.3,"fd":43.1,"fsus":0,"fr":45,"aa":7.5,"ad":50.7,"asus":60,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":16.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Funk Fat Bass","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":30,"oscm":0,"film":1,"legato":1,"r1":2,"w1":3,"r2":2,"w2":2,"d2":0.06,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":30.1,"emph":15,"cont":84,"kb1":0,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":20,"aa":7.5,"ad":50.7,"asus":50,"ar":20,"dsw":1,"envt":1,"octave":2,"vol":18.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"G-Funk Sub","s":{"tune":0,"glide":20,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":0,"r2":1,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":60,"fr":45,"aa":7.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":11.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Fretless Bass","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":1,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":10,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":34.7,"fd":50.7,"fsus":30,"fr":45,"aa":7.5,"ad":55.2,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":19.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Slap Pop Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":3,"r2":3,"w2":5,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":70,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":50,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":20,"fsus":0,"fr":45,"aa":7.5,"ad":36.5,"asus":40,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":37.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Dark R&B Mono","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":1,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":35.1,"emph":10,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":50,"fr":45,"aa":7.5,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":29.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Pedal Bass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":2,"r2":1,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":30.1,"emph":10,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":16.3,"fd":60.8,"fsus":0,"fr":45,"aa":7.5,"ad":70.9,"asus":70,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":15.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Fat Unison Bass","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":2,"r2":2,"w2":2,"d2":0.06,"r3":2,"w3":2,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":66.3,"on2":1,"v3":100,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":26.1,"emph":84.9,"cont":34.9,"kb1":1,"kb2":0,"ftype":0,"fa":8,"fd":47.6,"fsus":0,"fr":45,"aa":0,"ad":95.2,"asus":75.4,"ar":30,"dsw":0,"envt":0,"octave":3,"vol":29.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Royal Bass","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":2,"r2":2,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":56.4,"on1":1,"v2":60,"on2":1,"v3":40.1,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":45,"emph":51.6,"cont":40.5,"kb1":1,"kb2":0,"ftype":0,"fa":9.7,"fd":59.1,"fsus":0,"fr":45,"aa":2,"ad":55.8,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":80.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Classic Fifth Bass","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":3,"d2":7,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":59.2,"on2":1,"v3":26,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":35.8,"emph":37.5,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":2.8,"fd":53.2,"fsus":56.6,"fr":45,"aa":0,"ad":50.7,"asus":53.8,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":35,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Running Bass","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":0,"r2":2,"w2":0,"d2":0.05,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":42.6,"on2":1,"v3":27.9,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":48.6,"emph":3.6,"cont":67.2,"kb1":1,"kb2":0,"ftype":0,"fa":1.7,"fd":75.1,"fsus":94.4,"fr":45,"aa":0,"ad":38.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":15.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"}]},{"name":"Lead","demo":"lead","presets":[{"n":"Prog Glide Lead","s":{"tune":0,"glide":30,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":80.1,"emph":10,"cont":28,"kb1":1,"kb2":0,"ftype":0,"fa":16.3,"fd":55.2,"fsus":100,"fr":45,"aa":16.3,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":18.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Bright Octave Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":4,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":70,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":75.1,"emph":20,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":60,"fr":45,"aa":7.5,"ad":43.1,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":34.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"G-Funk Whistle","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":4,"w1":0,"r2":5,"w2":1,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":0,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":25,"fd":0,"fsus":100,"fr":45,"aa":25,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":20.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Pulse Duo Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":5,"r2":3,"w2":4,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":40,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":40,"fr":45,"aa":7.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":22.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Prog Fifths Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":7,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":80.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":15.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Theremin","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":4,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":57.5,"fd":0,"fsus":100,"fr":45,"aa":57.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":23.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Distorted Soloist","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":100,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":80,"fbon":1,"cut":70.1,"emph":30,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":50,"fr":45,"aa":7.5,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":13.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Trance Pluck Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.12,"r3":3,"w3":2,"d3":-0.12,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":80,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":30.1,"emph":10,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":29.8,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":43.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Soft Triangle Solo","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":0,"d2":0.05,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":0,"cont":28,"kb1":1,"kb2":0,"ftype":0,"fa":44.5,"fd":50.7,"fsus":100,"fr":45,"aa":44.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":17.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Sync Style Screamer","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":92,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":4,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":50,"cont":98,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":50,"fr":45,"aa":7.5,"ad":43.1,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":28.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Breath Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":40,"nzon":1,"pink":1,"fbv":0,"fbon":0,"cut":60.1,"emph":20,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":34.7,"fd":55.2,"fsus":70,"fr":45,"aa":34.7,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":26.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Sci-Fi Laser Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":80,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":20,"fsus":0,"fr":45,"aa":7.5,"ad":36.5,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":67.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Synthwave Melodic","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":55.1,"emph":0,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":50,"fr":45,"aa":7.5,"ad":50.7,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":18,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"70s Alien Lead","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":4,"r2":4,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":70,"on1":1,"v2":70,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":60,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":25,"fd":50.7,"fsus":80,"fr":45,"aa":25,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":40.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Feedback Howl Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":100,"fbon":1,"cut":80.1,"emph":70,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":43.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Nasal Prog Solo","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":5,"r2":3,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":40,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":100,"fr":45,"aa":7.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":43.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Fourths Fusion","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":0,"d2":5,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":65.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":19.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Fat Square Solo","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":3,"d2":0.02,"r3":2,"w3":0,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":20,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":80,"fr":45,"aa":7.5,"ad":43.1,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":12.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Divebomb Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":2,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":18.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Fuzz Guitar","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.05,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":1,"v2":100,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":90,"fbon":1,"cut":60.1,"emph":30,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":50,"fr":45,"aa":7.5,"ad":60.8,"asus":70,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":26.4,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Space Lead","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":85,"oscm":1,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":80.1,"emph":80,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":20,"fr":20,"aa":7.5,"ad":43.1,"asus":60,"ar":20,"dsw":1,"envt":1,"octave":2,"vol":56.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Trio Lead","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":3,"r2":5,"w2":3,"d2":0,"r3":2,"w3":3,"d3":0.04,"o3kbd":1,"v1":10.2,"on1":1,"v2":80,"on2":1,"v3":48.4,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":42.3,"emph":84,"cont":53.5,"kb1":1,"kb2":0,"ftype":0,"fa":0,"fd":55.4,"fsus":28.5,"fr":45,"aa":0,"ad":37.9,"asus":81.6,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":59.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Fourth and Fifth Lead","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":5,"r3":3,"w3":2,"d3":7,"o3kbd":1,"v1":62.1,"on1":1,"v2":59.9,"on2":1,"v3":80,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":32.5,"emph":64.8,"cont":79.8,"kb1":1,"kb2":0,"ftype":0,"fa":0,"fd":38.6,"fsus":60.5,"fr":45,"aa":0,"ad":43,"asus":24.4,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":62.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Good Sound Lead","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":5,"w2":3,"d2":4,"r3":4,"w3":2,"d3":7,"o3kbd":1,"v1":29.2,"on1":1,"v2":27.8,"on2":1,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":42.1,"emph":29.6,"cont":91.2,"kb1":1,"kb2":0,"ftype":0,"fa":0.4,"fd":39.9,"fsus":57.9,"fr":45,"aa":1.4,"ad":45.6,"asus":36.9,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":100,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Square Stack","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":3,"d2":0.06,"r3":3,"w3":3,"d3":-0.05,"o3kbd":1,"v1":27.6,"on1":1,"v2":24.7,"on2":1,"v3":60,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":43,"emph":40,"cont":70.9,"kb1":1,"kb2":0,"ftype":0,"fa":32.3,"fd":55.9,"fsus":51.2,"fr":45,"aa":33.2,"ad":46.4,"asus":31,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":88.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"}]},{"name":"Keys & Plucks","demo":"keys","presets":[{"n":"Electric Piano","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":60,"on1":1,"v2":53.7,"on2":0,"v3":51.6,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":27.2,"emph":42.8,"cont":62.4,"kb1":1,"kb2":0,"ftype":0,"fa":0,"fd":58.6,"fsus":9.5,"fr":45,"aa":3.5,"ad":57.3,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":93.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Reed Piano","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":1,"r2":3,"w2":3,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":10,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":55.2,"fsus":30,"fr":45,"aa":7.5,"ad":55.2,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":36.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Harpsichord","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":5,"r2":4,"w2":5,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":70,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":0,"fr":45,"aa":7.5,"ad":53,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":30.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Funk Keys Pluck","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":5,"r2":3,"w2":4,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":30,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":0,"fr":45,"aa":7.5,"ad":50.7,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":34.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Synth Funk Keys","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":85,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.02,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":90,"on2":1,"v3":60,"on3":0,"nzv":10,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":80,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":10,"fr":10.1,"aa":7.5,"ad":50.7,"asus":10,"ar":10.1,"dsw":1,"envt":1,"octave":2,"vol":49.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Rhythmic Arp","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":88,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":3,"d3":0,"o3kbd":1,"v1":90,"on1":1,"v2":80,"on2":0,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":50,"cont":84,"kb1":0,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":10,"fr":10.1,"aa":7.5,"ad":29.8,"asus":10,"ar":10.1,"dsw":1,"envt":1,"octave":2,"vol":68.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Clean Guitar","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":70,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":55.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":30,"fr":45,"aa":7.5,"ad":55.2,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":34.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Acoustic Strum","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":20,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":10,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":0,"fr":45,"aa":7.5,"ad":55.2,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":48,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Banjo Twang","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":5,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":30,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":36.5,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":48.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Shamisen","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":3,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":20,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":36.5,"fsus":0,"fr":45,"aa":7.5,"ad":43.1,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":45.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Sitar Drone","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":5,"r2":2,"w2":0,"d2":0,"r3":3,"w3":0,"d3":3,"o3kbd":0,"v1":80,"on1":1,"v2":50,"on2":1,"v3":30,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":50,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":50.7,"fsus":0,"fr":45,"aa":7.5,"ad":60.8,"asus":20,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":47.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Celesta","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":4,"w1":0,"r2":4,"w2":0,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":16.3,"fd":50.7,"fsus":0,"fr":45,"aa":7.5,"ad":55.2,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":36.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Vibraphone","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":0,"cont":28,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":60.8,"fsus":0,"fr":45,"aa":7.5,"ad":70.9,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":21.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Xylophone","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":5,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":98.3,"on2":0,"v3":26,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":22,"emph":27.2,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":14.9,"fd":50.2,"fsus":0,"fr":45,"aa":8.5,"ad":50.2,"asus":15.5,"ar":30,"dsw":1,"envt":0,"octave":1,"vol":48.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Tinkling Bells","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":5,"w1":0,"r2":5,"w2":0,"d2":7,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":36.9,"on2":1,"v3":42.4,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":55.1,"emph":98.6,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":24.3,"fd":51.3,"fsus":9.9,"fr":45,"aa":57.2,"ad":52.4,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":1,"vol":77.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Steel Drum","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":4,"w2":0,"d2":3,"r3":2,"w3":0,"d3":3.5,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":0,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":100,"emph":0,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":0,"fd":58.4,"fsus":0,"fr":45,"aa":0,"ad":50.7,"asus":60,"ar":30,"dsw":0,"envt":0,"octave":2,"vol":15.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Church Organ","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":3,"r2":4,"w2":3,"d2":0,"r3":5,"w3":3,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":80,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":90.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":25,"fd":0,"fsus":100,"fr":45,"aa":25,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":10,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Tonewheel Organ","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":3,"r2":3,"w2":3,"d2":0,"r3":5,"w3":0,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":70,"on2":1,"v3":60,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":75.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":11.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"}]},{"name":"Brass & Winds","demo":"lead","presets":[{"n":"Trumpet","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.06,"r3":3,"w3":2,"d3":-0.05,"o3kbd":1,"v1":32.3,"on1":1,"v2":90,"on2":1,"v3":62.6,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":29.1,"emph":0,"cont":71.5,"kb1":1,"kb2":0,"ftype":0,"fa":60.2,"fd":45,"fsus":89.9,"fr":45,"aa":66.2,"ad":42.4,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":17.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Muted Trumpet","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":50,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":16.3,"fd":43.1,"fsus":40,"fr":45,"aa":16.3,"ad":43.1,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":36.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"French Horn","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":78.5,"on2":0,"v3":58.7,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":26.5,"emph":0,"cont":65.9,"kb1":1,"kb2":0,"ftype":0,"fa":56.8,"fd":48.7,"fsus":82.6,"fr":45,"aa":33.5,"ad":48.4,"asus":82.5,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":56,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Jazz Trombone","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":73.7,"on2":0,"v3":34.8,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":41.7,"emph":19.4,"cont":57.4,"kb1":1,"kb2":0,"ftype":0,"fa":68.9,"fd":43.3,"fsus":74,"fr":45,"aa":66.5,"ad":36.4,"asus":94,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":58.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Tuba","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":1,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":42.3,"on2":0,"v3":77.1,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":37.6,"emph":0,"cont":63.9,"kb1":1,"kb2":0,"ftype":0,"fa":66.3,"fd":44,"fsus":84.9,"fr":45,"aa":58.4,"ad":41.4,"asus":86.8,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":35.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"80s Synth Brass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":4,"w3":2,"d3":0,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":45.1,"emph":10,"cont":91,"kb1":1,"kb2":0,"ftype":0,"fa":25,"fd":50.7,"fsus":60,"fr":45,"aa":7.5,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":19.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Noir Brass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":3,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":20,"cont":77,"kb1":1,"kb2":0,"ftype":0,"fa":61.3,"fd":55.2,"fsus":80,"fr":45,"aa":61.3,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":20.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"70s Funk Brass","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":2,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":30,"cont":98,"kb1":1,"kb2":0,"ftype":0,"fa":25,"fd":43.1,"fsus":50,"fr":45,"aa":7.5,"ad":50.7,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":38.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"keys"},{"n":"Flute","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":4,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":75.7,"on2":0,"v3":62.4,"on3":0,"nzv":3,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":50.2,"emph":33.1,"cont":28.8,"kb1":1,"kb2":0,"ftype":0,"fa":48.8,"fd":37.2,"fsus":74.1,"fr":45,"aa":58,"ad":35.5,"asus":71,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":63.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Piccolo","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":5,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":3,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":40.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":55.8,"fd":41.3,"fsus":80,"fr":45,"aa":55.8,"ad":41.3,"asus":80,"ar":30,"dsw":1,"envt":0,"octave":1,"vol":65.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Recorder","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":4,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":55.1,"emph":0,"cont":28,"kb1":1,"kb2":0,"ftype":0,"fa":34.7,"fd":43.1,"fsus":100,"fr":45,"aa":34.7,"ad":43.1,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":21.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Oboe","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":4,"w1":5,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":40,"on1":1,"v2":100,"on2":0,"v3":74,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":42.4,"emph":13.5,"cont":47,"kb1":1,"kb2":0,"ftype":0,"fa":36.7,"fd":78.7,"fsus":100,"fr":45,"aa":40.8,"ad":33.4,"asus":79.7,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":97.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"English Horn","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":5,"r2":2,"w2":0,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":50,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":20,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":34.7,"fd":50.7,"fsus":80,"fr":45,"aa":34.7,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":26.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Clarinet","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":81.5,"on2":0,"v3":38,"on3":0,"nzv":3,"nzon":1,"pink":0,"fbv":40,"fbon":0,"cut":47.6,"emph":76.8,"cont":21.9,"kb1":1,"kb2":0,"ftype":0,"fa":50.9,"fd":59.8,"fsus":100,"fr":45,"aa":65.7,"ad":22.5,"asus":70.5,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":71.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Bass Clarinet","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":35.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":51,"fd":55.2,"fsus":80,"fr":45,"aa":51,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":11.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Bassoon","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":5,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":50,"on1":1,"v2":85.1,"on2":0,"v3":51.5,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":45.7,"emph":64.1,"cont":0.9,"kb1":1,"kb2":0,"ftype":0,"fa":0,"fd":47.8,"fsus":100,"fr":45,"aa":50.7,"ad":33.1,"asus":82.3,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":78.4,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Contrabassoon","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":1,"w1":1,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":35.1,"emph":15,"cont":63,"kb1":1,"kb2":0,"ftype":0,"fa":57.5,"fd":55.2,"fsus":80,"fr":45,"aa":57.5,"ad":55.2,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":34.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"}]},{"name":"Strings & Pads","demo":"pad","presets":[{"n":"Violin","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":4,"w1":2,"r2":4,"w2":3,"d2":0.06,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":60,"on1":1,"v2":2.1,"on2":1,"v3":70.8,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":58.7,"emph":23.3,"cont":52.8,"kb1":1,"kb2":0,"ftype":0,"fa":66.9,"fd":20.8,"fsus":87.4,"fr":45,"aa":70.2,"ad":20.8,"asus":67.4,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":76.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"lead"},{"n":"Viola","s":{"tune":0,"glide":40,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":60,"on1":1,"v2":71.7,"on2":0,"v3":76.7,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":59,"emph":23.7,"cont":44.2,"kb1":1,"kb2":0,"ftype":0,"fa":72.1,"fd":26,"fsus":83.7,"fr":45,"aa":73.5,"ad":21.5,"asus":92,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":55.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Cello","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":2,"w1":0,"r2":2,"w2":2,"d2":0.06,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":0,"on1":1,"v2":60,"on2":1,"v3":57,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":53,"emph":13.9,"cont":42.4,"kb1":1,"kb2":0,"ftype":0,"fa":58.7,"fd":58.6,"fsus":39.6,"fr":45,"aa":69,"ad":20.8,"asus":88.7,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":41.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Bowed Bass Viol","s":{"tune":0,"glide":50,"glon":1,"mmix":0,"mamt":0,"lfor":75,"oscm":1,"film":0,"legato":1,"r1":1,"w1":2,"r2":1,"w2":0,"d2":0.06,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":34.4,"on1":1,"v2":60,"on2":1,"v3":58.8,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":40,"emph":29.5,"cont":76.7,"kb1":1,"kb2":0,"ftype":0,"fa":39.7,"fd":72.7,"fsus":74.7,"fr":45,"aa":64,"ad":62.2,"asus":48.4,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":61.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Pizzicato Bass Viol","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":1,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":100,"on2":0,"v3":95.8,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":32.4,"emph":0,"cont":81,"kb1":1,"kb2":0,"ftype":0,"fa":12.7,"fd":10,"fsus":47.7,"fr":45,"aa":1.2,"ad":18.5,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":3,"vol":53.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"bass"},{"n":"Faux Orchestra","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":2,"w2":2,"d2":0.05,"r3":4,"w3":2,"d3":-0.04,"o3kbd":1,"v1":70,"on1":1,"v2":70,"on2":1,"v3":50,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":0,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":65.1,"fd":60.8,"fsus":100,"fr":45,"aa":65.1,"ad":60.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":13.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Synth Strings","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":-0.08,"r3":3,"w3":2,"d3":0.08,"o3kbd":1,"v1":70,"on1":1,"v2":70,"on2":1,"v3":70,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":55.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":65.1,"fd":60.8,"fsus":100,"fr":45,"aa":65.1,"ad":60.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":13.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Atmospheric Pad","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":10,"lfor":25,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.2,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":10,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":10,"cont":56,"kb1":0,"kb2":0,"ftype":0,"fa":69.5,"fd":70.9,"fsus":20,"fr":70.9,"aa":75,"ad":43.1,"asus":60,"ar":70.9,"dsw":1,"envt":1,"octave":2,"vol":26.4,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Dynamic Analog Sweep","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":40,"lfor":20,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":15,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":50,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":65.1,"fd":70.9,"fsus":50,"fr":60.8,"aa":65.1,"ad":55.2,"asus":100,"ar":60.8,"dsw":1,"envt":1,"octave":2,"vol":49.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Moon Chord","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":3,"r2":2,"w2":2,"d2":0.06,"r3":2,"w3":3,"d3":6,"o3kbd":1,"v1":6.8,"on1":1,"v2":60,"on2":1,"v3":32.6,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":52.6,"emph":35.8,"cont":54.1,"kb1":1,"kb2":0,"ftype":0,"fa":72.3,"fd":42.8,"fsus":41.5,"fr":45,"aa":0,"ad":59,"asus":75.9,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":58.3,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"},{"n":"Augmented Triad","s":{"tune":0,"glide":0,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":0,"d2":4,"r3":4,"w3":0,"d3":-4,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":80,"on3":1,"nzv":0,"nzon":0,"pink":0,"fbv":40,"fbon":0,"cut":10.1,"emph":0,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":65.1,"fd":56.9,"fsus":50,"fr":45,"aa":65.1,"ad":56.9,"asus":50,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":65.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"pad"}]},{"name":"Drums & FX","demo":"fx","presets":[{"n":"Analog Sub Kick","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":30.1,"emph":0,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":36.5,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":35.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Resonant Kick","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":75,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":20.1,"emph":100,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":36.5,"fsus":0,"fr":45,"aa":7.5,"ad":43.1,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":92.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Synth Snare","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":80,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":30,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":36.5,"fsus":0,"fr":45,"aa":7.5,"ad":43.1,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":87.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Closed Hat","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":80,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":90.1,"emph":10,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":20,"fsus":0,"fr":45,"aa":7.5,"ad":10.1,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":99.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Open Hat","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":80,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":90.1,"emph":10,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":46.9,"fsus":0,"fr":45,"aa":7.5,"ad":46.9,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":89.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Tom Drum","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":2,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":40.1,"emph":30,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":43.1,"fsus":0,"fr":45,"aa":7.5,"ad":46.9,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":80.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Woodblock","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":0,"cont":56,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":20,"fsus":0,"fr":45,"aa":7.5,"ad":20,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":26.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Claves","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":4,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":20,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":10.1,"fsus":0,"fr":45,"aa":7.5,"ad":10.1,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":57,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Cymbal Crash","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":5,"w1":3,"r2":5,"w2":3,"d2":6.3,"r3":4,"w3":3,"d3":3.7,"o3kbd":1,"v1":20,"on1":1,"v2":20,"on2":1,"v3":15,"on3":1,"nzv":100,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":100,"emph":10,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":78.6,"fsus":0,"fr":45,"aa":7.5,"ad":78.6,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":50,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Heartbeat","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":25.1,"emph":0,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":10.1,"fsus":0,"fr":45,"aa":7.5,"ad":20,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":67.1,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Massive Explosion","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":1,"w1":4,"r2":2,"w2":2,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":60,"on1":1,"v2":60,"on2":1,"v3":60,"on3":0,"nzv":100,"nzon":1,"pink":1,"fbv":0,"fbon":0,"cut":40.1,"emph":20,"cont":84,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":78.6,"fsus":0,"fr":45,"aa":7.5,"ad":86.2,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":21.8,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Wind and Surf","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":40,"lfor":12,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":80,"nzon":1,"pink":1,"fbv":0,"fbon":0,"cut":30.1,"emph":40,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":75,"fd":60.8,"fsus":100,"fr":45,"aa":75,"ad":60.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":96,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Noise Sweep","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":0,"lfor":55,"oscm":0,"film":0,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":80,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":20.1,"emph":80,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":75,"fd":60.8,"fsus":0,"fr":45,"aa":75,"ad":60.8,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":100,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Laser Beam","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":50,"lfor":45,"oscm":0,"film":1,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":90,"on1":1,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":90.1,"emph":100,"cont":100,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":29.8,"fsus":0,"fr":45,"aa":7.5,"ad":29.8,"asus":0,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":78.9,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"UFO Landing","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":50,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":2,"w1":2,"r2":2,"w2":0,"d2":0,"r3":1,"w3":3,"d3":-7,"o3kbd":0,"v1":80,"on1":1,"v2":80,"on2":1,"v3":0,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":50,"cont":70,"kb1":1,"kb2":0,"ftype":0,"fa":65.1,"fd":50.7,"fsus":100,"fr":45,"aa":65.1,"ad":50.7,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":51.6,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Siren","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":100,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":3,"w1":0,"r2":3,"w2":2,"d2":0.08,"r3":0,"w3":0,"d3":7,"o3kbd":0,"v1":80,"on1":1,"v2":80,"on2":0,"v3":0,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":14.5,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Old Telephone","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":30,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":3,"w1":3,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":3,"d3":-1,"o3kbd":0,"v1":80,"on1":1,"v2":80,"on2":0,"v3":0,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":70.1,"emph":0,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":9.7,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Computer Random","s":{"tune":0,"glide":30,"glon":0,"mmix":100,"mamt":60,"lfor":55,"oscm":1,"film":0,"legato":1,"r1":4,"w1":3,"r2":3,"w2":5,"d2":0,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":80,"on1":1,"v2":80,"on2":1,"v3":60,"on3":0,"nzv":0,"nzon":0,"pink":0,"fbv":0,"fbon":0,"cut":50.1,"emph":80,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":30.2,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Helicopter","s":{"tune":0,"glide":30,"glon":0,"mmix":0,"mamt":100,"lfor":55,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":1,"w3":0,"d3":4,"o3kbd":0,"v1":100,"on1":0,"v2":80,"on2":0,"v3":0,"on3":0,"nzv":80,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":65.1,"emph":20,"cont":0,"kb1":1,"kb2":0,"ftype":0,"fa":7.5,"fd":0,"fsus":100,"fr":45,"aa":7.5,"ad":0,"asus":100,"ar":30,"dsw":1,"envt":0,"octave":2,"vol":100,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"},{"n":"Noise Drone","s":{"tune":0,"glide":30,"glon":0,"mmix":100,"mamt":30,"lfor":55,"oscm":0,"film":1,"legato":1,"r1":3,"w1":2,"r2":3,"w2":2,"d2":0.08,"r3":2,"w3":4,"d3":-0.05,"o3kbd":1,"v1":100,"on1":0,"v2":80,"on2":0,"v3":60,"on3":0,"nzv":70,"nzon":1,"pink":0,"fbv":0,"fbon":0,"cut":60.1,"emph":10,"cont":42,"kb1":1,"kb2":0,"ftype":0,"fa":75,"fd":78.6,"fsus":50,"fr":70.9,"aa":75,"ad":55.2,"asus":100,"ar":70.9,"dsw":1,"envt":1,"octave":2,"vol":100,"drift":30,"velg":30,"velf":0,"velc":30,"bendr":2,"drvon":0,"drv":35,"drvtone":55,"choon":0,"chorate":30,"chodepth":45,"chomix":50,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22},"d":"fx"}]}];
var SOUND_KEYS = ["tune","glide","glon","mmix","mamt","lfor","oscm","film","legato","r1","w1","r2","w2","d2","r3","w3","d3","o3kbd","v1","on1","v2","on2","v3","on3","nzv","nzon","pink","fbv","fbon","cut","emph","cont","kb1","kb2","ftype","fa","fd","fsus","fr","aa","ad","asus","ar","dsw","envt","octave","vol","drift","velg","velf","velc","bendr","drvon","drv","drvtone","choon","chorate","chodepth","chomix","dlyon","dlydiv","dlyfb","dlymix","dlytone","dlypp","revon","revsize","revdamp","revmix"];
var PRODUCT = 'STS-MINI', ON_ACCENT = [0.12, 0.06, 0.02];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-MINI — the whole device face + brain (one embedded v8ui), drawn with the STS kit.
// Injected by the build: VERSION, STS_MARK, M (meter layout), PARAMS, RANGES, WAVES, WAVES3.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI (a mono note stack with legato, pitch bend,
// the mod wheel) and animates the display from the engine's meter buffer.
//
// Messages in:  bufnames <meter> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
// Messages out: outlet 0 <gen param> <value> (to gen~)

inlets = 1;
outlets = 2;   // 0: gen~ · 1: the preset dialogs (name / open / export)
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-MINI's colours in the STS family (STS-ACID is lime): warm ones only — orange (its accent), sand (the second
// colour), coral (modulation); the mark runs orange → gold
var SAND = [1.0, 0.85, 0.64], CORAL = [1.0, 0.42, 0.36], GOLD = [1.0, 0.8, 0.32];
ACCENT = ORANGE; MARK_A = ORANGE; MARK_B = GOLD; WORD_B = [1.0, 0.76, 0.34];

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, pat: null }, listeners = [], held = [], kt = 0;
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
function bufnames(m, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); writePattern(); writeArp(); startPresets();
  mgraphics.redraw();
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) seqParam(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) seqParam(k); }
  dirty = true;
}
// ---- MIDI: a mono note stack (last note priority); legato notes glide without retriggering -----------
function midinote(n, v) {
  if (seqMidi(n, v)) return;
  if (v > 0) {
    var legato = held.length > 0 && vals.legato > 0.5; held.push(n);
    outlet(0, 'kn', n); outlet(0, 'kv', v / 127); outlet(0, 'ks', legato ? 1 : 0); outlet(0, 'kt', ++kt); outlet(0, 'kg', 1);
  } else {
    var i = held.indexOf(n); if (i >= 0) held.splice(i, 1);
    if (held.length) { outlet(0, 'kn', held[held.length - 1]); outlet(0, 'ks', vals.legato > 0.5 ? 1 : 0); outlet(0, 'kt', ++kt); }
    else outlet(0, 'kg', 0);
  }
}
/** pitch bend: 0..127 (MSB) or 0..16383 */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c)) * vals.bendr); }
function cc(n, v) { if (n === 1) outlet(0, 'wheel', v / 127); }

// ==== help ==============================================================================================
var lastInfo = '';
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|wv):/.test(id) ? id.split(':')[1] : id === 'st:kbd' ? 'kbd' : /^tab:/.test(id) ? 'tab' : '';
  var t = k === 'kbd' ? ['Keyboard Control', INFO.kbd] : k === 'tab' ? ['Oscillator ' + id.slice(4), INFO.tab] : spec[k] ? [spec[k].n, INFO[k] || INFO[k.replace(/[123]$/, '#')] || ''] : ['STS-MINI', 'Drag knobs (Shift = fine, double-click = reset). Click a wave shape or drag the stack. Lit labels are switches. The logo opens the About screen.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO; else if (id === 'flt') t = ['Filter', 'Drag the handle: sideways for CUTOFF, up and down for EMPHASIS — on either page.'];
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}
var INFO = {
  cut: 'The ladder filter\'s cutoff, 20 Hz – 19 kHz.', emph: 'Resonance. From 85 % the filter oscillates — a sine you can play with Keyboard Control.',
  cont: 'How far the filter contour opens the cutoff (up to 5 octaves).', glide: 'Portamento time; GLIDE switches it on.',
  mmix: 'Modulation mix: the LFO (or osc 3, when LFO is off) on the left, noise on the right.', lfor: 'Rate of the modulation LFO, 0.1–20 Hz. LFO lit: the LFO modulates.', mamt: 'Modulation depth (adds to the mod wheel).',
  'w#': 'The oscillator\'s six shapes, stacked: click one, or drag the stack up and down. The lit one plays — and runs while a note sounds.', tab: 'Shows this oscillator on the screen (its wave glyph is lit while it is on). The OSC switches beside the screen turn the oscillators on and off.',
  tune: 'Master tune, ±12 semitones. Osc 1 has no frequency knob of its own: it is the reference, and TUNE moves all three.', 'r#': 'Range in feet: 32\' lowest, 2\' highest. LO drops the oscillator far down, for modulation.',
  'on#': 'Switches the oscillator on and off. All three switches stay in view, whatever tab is shown.', 'v#': 'The oscillator\'s level into the mixer.', 'd#': 'Tunes the oscillator against osc 1, ±7 semitones.',
  kbd: 'How far the cutoff follows the keys: off, 1/3, 2/3 or full. Full plays a self-oscillating filter in tune.', oscm: 'Sends the modulation to the oscillators\' pitch (vibrato, trills).', film: 'Sends the modulation to the filter cutoff (wah, growl).',
  legato: 'Overlapping notes slide without retriggering the contours.', nzv: 'Noise level; W / P picks white or pink noise.', pink: 'White or pink noise.', ftype: 'The ladder\'s slope: 24 dB (classic) or a softer 12 dB.',
  envt: 'ADS: the classic contours, release by the DECAY switch. ADSR: their own release knobs.', dsw: 'Classic mode: on, the release follows the decay; off, notes stop short.', octave: 'Transposes the whole voice by octaves.',
  fbv: 'The voice fed back into its mixer: growl and overdrive.', drift: 'Slow analog wander of the oscillators.',
  seqmode: 'OFF plays from the keyboard. SEQ plays the 16 steps (a held key transposes them, C3 = as written). ARP arpeggiates the keys you hold. While the sequencer is stopped (LIVE sync, Live stopped) the keys always play the synth.',
  sync: 'LIVE follows Live\'s transport; FREE runs on its own tempo.', bpm: 'The tempo when the sync is FREE.', seqlen: 'How many of the 16 steps play.',
  swing: 'Delays every second step: a shuffle.', gatelen: 'How long each note sounds, in parts of a step (glides hold on).',
  arpmode: 'UP, DOWN, UP-DN (no repeated ends), RANDOM, or ORDER (as played).', arpoct: 'How many octaves the arpeggio climbs.',
  arprate: 'The arpeggio\'s note value (T = triplets).', latch: 'The chord keeps playing after the keys are up; a new chord replaces it.',
  drvon: 'Drive: a tube-like saturation after the voice.', drv: 'How hard the drive is pushed (the level stays about the same).', drvtone: 'The drive\'s brightness.',
  choon: 'Chorus: two sweeping copies, left and right — width and shimmer.', chorate: 'How fast the chorus sweeps.', chodepth: 'How far it sweeps.', chomix: 'How much of the chorus you hear.',
  dlyon: 'Delay, in time with Live\'s tempo. Off, its echoes still ring out.', dlydiv: 'The echo\'s note value: D = dotted, T = triplet. Click or drag.', dlyfb: 'How many echoes.', dlymix: 'How loud the echoes are.', dlytone: 'Darker or brighter echoes.', dlypp: 'Echoes bounce left and right.',
  revon: 'Reverb: a room to a hall. Off, its tail still rings out.', revsize: 'The reverb\'s length.', revdamp: 'How soon the highs fade in the reverb.', revmix: 'How much reverb you hear.',
  bendr: 'Pitch bend range in semitones.', o3kbd: 'Lit: the LFO modulates and osc 3 plays with the keys. Off (classic): osc 3 leaves the keyboard and becomes the modulation source — LO range makes it a slow LFO.',
};

// ==== animation state ====================================================================================
var W = 1469, H = 169, dirty = true, R = [], hover = null, drag = null;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fc: 900, fenv: 0, aenv: 0, pitch: 48, gate: 0, fs: 48000 }, scope = [];
var noteFlash = 0, dispFc = 900, overlay = { text: '', label: '', a: 0 }, lastNtrig = -1, about = false;
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, 16); if (!Array.isArray(h)) return;
  readSeq(h);
  eng.fc = h[M.M_FC] || eng.fc; eng.fenv = h[M.M_FENV]; eng.aenv = h[M.M_AENV]; eng.pitch = h[M.M_PITCH]; eng.gate = h[M.M_GATE]; eng.fs = h[M.M_FS] || 48000;
  if (h[M.M_NTRIG] !== lastNtrig) { if (lastNtrig >= 0) noteFlash = 1; lastNtrig = h[M.M_NTRIG]; }
  var raw = buf.meter.peek(1, M.SCOPE, M.SCOPE_LEN), pos = h[M.M_SCPOS] | 0;
  if (Array.isArray(raw)) { scope = []; for (var i = 0; i < M.SCOPE_LEN; i++) scope.push(raw[(pos + 1 + i) % M.SCOPE_LEN]); }
}
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  var target = eng.aenv > 0.002 ? eng.fc : knobCutoff();
  var nf = dispFc * Math.pow(target / dispFc, 0.5); if (Math.abs(Math.log(nf / dispFc)) > 0.002) moving = true; dispFc = nf;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (oscMotion()) moving = true;
  if (seqTick()) moving = true;
  fxTick();
  if (eng.aenv > 0.002) spin += 0.006;
  if (eng.aenv > 0.0005 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function knobCutoff() { return 20 * Math.pow(2, vals.cut / 100 * 9.9); }
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
function fmt(k, v) {
  if (/^r[123]$/.test(k)) { var rv = Math.round(v); return RANGE_TXT[rv]; }
  if (/^w[123]$/.test(k)) return (k === 'w3' ? WAVES3 : WAVES)[Math.round(v)];
  if (k === 'cut') return hz(20 * Math.pow(2, v / 100 * 9.9));
  if (k === 'fa' || k === 'aa') return secs(0.001 * Math.pow(10000, v / 100));
  if (k === 'fd' || k === 'ad' || k === 'fr' || k === 'ar') return secs(0.004 * Math.pow(8750, v / 100));
  if (k === 'glide') return secs(0.005 * Math.pow(1000, v / 100));
  if (k === 'tune' || k === 'd2' || k === 'd3') return (v > 0 ? '+' : '') + v.toFixed(2) + ' st';
  if (k === 'bendr') return '±' + Math.round(v) + ' st';
  if (k === 'lfor') { var f = 0.1 * Math.pow(200, v / 100); return (f < 10 ? f.toFixed(2) : f.toFixed(1)) + ' Hz'; }
  if (k === 'cont') return (v / 100 * 5).toFixed(1) + ' oct';
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 20 * Math.log(v / 50) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  return Math.round(v) + '%';
}

// ==== controls specific to the MINI ======================================================================
// The grid, shared with STS-ACID: big knobs (r 20) on row A, small ones (r 12.5) on row B, labels on y 100 and
// y 156, a hairline between the rows, header bands down to y 31. Order: the oscillators under the logo, the
// display where STS-ACID has it, then the mixer, the filter, the amp and the controllers.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SX = 350, SW = 220, SMALL = 12.5;
var RANGE_TXT = ['LO', "32'", "16'", "8'", "4'", "2'"], ADSR = ['ATTACK', 'DECAY', 'SUSTAIN', 'RELEASE'], KBD_TXT = ['OFF', '1/3', '2/3', 'FULL'];
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function section(x, w, name) { stsSection(x, w, name); }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
function led(cx, cy, on, col) { stsLed(cx, cy, on, col); }
function keyFace(x, y, w, h, on, col, hot) { stsKey(x, y, w, h, on, col, hot); }
/** a hardware-style switch: a dark key with an LED and its label (or, while its knob is touched, the knob's value) */
function ledSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  keyFace(x, y, w, h, on, col, hot); led(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
function ledKey(id, x, y, on, col, key) {
  var hot = hover === id; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: 16, h: 16 });
  keyFace(x, y, 16, 16, on, col, hot); led(x + 8, y + 8, on, col);
}
function switchWidth(label) { font(F_BOLD, 6.8); return Math.ceil(g.text_measure(label)[0] + label.length * 0.8 + 26); }
/** a knob that is switched off fades into the panel */
function dimKnob(cx, cy, r, withLabel) {
  if (withLabel) rr(cx - Math.max(r + 9, 25), cy - r - 8, Math.max(2 * r + 18, 50), 2 * r + 27, 6); else { g.new_path(); g.arc(cx, cy, r + 7.5, 0, 2 * Math.PI); }
  rgba([0.075, 0.08, 0.09], 0.66); g.fill();
}
/** a small knob whose label is its on / off switch (GLIDE, NOISE, FEEDBACK, LFO) */
function switchKnob(k, sw, cx, row, label, col) {
  var cy = row ? cyB(SMALL) : cyA(SMALL), on = vals[sw] > 0.5, hot = hover === 'k:' + k || (drag && drag.id === 'k:' + k);
  knob(k, cx, cy, SMALL, '', col, true); R[R.length - 1].h = 2 * SMALL + 12;
  if (!on) dimKnob(cx, cy, SMALL, false);
  var w = Math.max(switchWidth(label), 50);
  ledSwitch('sw:' + sw, cx - w / 2, (row ? LABEL_B : LABEL_A) - 11, w, label, on, col, sw, hot ? fmt(k, vals[k]) : '');
}
/** a stepped rotary switch: a tick per position (the current one lit), the setting written in the cap */
function rotarySwitch(id, cx, cy, r, n, v, cap, col, label, k) {
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 7, y: cy - r - 7, w: 2 * r + 14, h: 2 * r + 24 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.6, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  g.new_path(); g.arc(cx, cy + 2, r + 1, 0, 2 * Math.PI); rgba([0, 0, 0], 0.45); g.fill();
  var rad = g.pattern_create_radial(cx - r * 0.35, cy - r * 0.5, r * 0.1, cx, cy, r * 1.05), hi = hot ? 0.31 : 0.25;
  rad.add_color_stop_rgba(0, hi, hi + 0.01, hi + 0.04, 1); rad.add_color_stop_rgba(0.6, 0.13, 0.135, 0.155, 1); rad.add_color_stop_rgba(1, 0.08, 0.085, 0.095, 1);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.set_source(rad); g.fill();
  g.new_path(); g.arc(cx, cy, r - 0.5, 0, 2 * Math.PI); vgrad(cy - r, cy + r, [[0, [1, 1, 1], 0.22], [0.5, [1, 1, 1], 0.04], [1, [1, 1, 1], 0]]); g.set_line_width(1); g.stroke();
  text(cap, cx, cy + 2.8, F_BOLD, 7.5, col, 1, 0.5, 0);
  text(label, cx, cy + r + 15, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function kbdIndex() { return (vals.kb1 > 0.5 ? 1 : 0) + (vals.kb2 > 0.5 ? 2 : 0); }
function setKbd(v) { setVal('kb1', v & 1); setVal('kb2', (v >> 1) & 1); }
/** one cycle of each shape, as gen~ makes it (phase 0..1 → level −1..1): exact corners for the stack… */
function wavePts(name) {
  if (name === 'Triangle') return [[0, 0], [0.25, 1], [0.75, -1], [1, 0]];
  if (name === 'Shark') return [[0, -1 / 3], [0.5, -1], [1, 1], [1, -1 / 3]];
  if (name === 'Saw') return [[0, -1], [1, 1], [1, -1]];
  if (name === 'Rev Saw') return [[0, 1], [1, -1], [1, 1]];
  var pw = name === 'Square' ? 0.5 : name === 'Wide' ? 0.3 : 0.15;
  return [[0, -1], [0, 1], [pw, 1], [pw, -1], [1, -1]];
}
/** …and as a function, for the moving, morphing lit shape */
function waveAt(name, p) {
  if (name === 'Triangle') return p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
  if (name === 'Shark') return p < 0.5 ? -1 / 3 - (4 / 3) * p : -1 + 4 * (p - 0.5);
  if (name === 'Saw') return 2 * p - 1;
  if (name === 'Rev Saw') return 1 - 2 * p;
  return p < (name === 'Square' ? 0.5 : name === 'Wide' ? 0.3 : 0.15) ? 1 : -1;
}
function wavePath(pts, x, cy, w, a) { g.new_path(); for (var i = 0; i < pts.length; i++) { var px = x + pts[i][0] * w, py = cy - pts[i][1] * a; if (i) g.line_to(px, py); else g.move_to(px, py); } }
// the oscillator screen: OSC 1 · 2 · 3 tabs (an LED switches each on, a glyph shows its wave), the six shapes
// stacked in depth, the one playing lit — it runs while a note sounds (an LFO-rate osc 3 at its true speed) and
// glides through the stack, morphing, when the wave changes — a position rail, the range strip
var oscTab = 1, oscPhase = [0, 0, 0, 0], OSCS = { dx: 8, dy: 10.5, a: 10.5, w: 118 };
function oscNames(n) { return n === 3 ? WAVES3 : WAVES; }
function oscColour(n) { return n === 3 && vals.o3kbd < 0.5 ? CORAL : ACCENT; }
/** the oscillator's pitch (Hz) for the screen's motion; osc 3 off the keyboard sits on a fixed note, as in gen~ */
function oscHz(n) {
  var semi = 12 * [-7, -2, -1, 0, 1, 2][Math.round(vals['r' + n])] + (n > 1 ? vals['d' + n] : 0) + vals.tune + (vals.octave - 2) * 12;
  return 440 * Math.pow(2, ((n === 3 && vals.o3kbd < 0.5 ? 29 : eng.pitch) + semi - 69) / 12);
}
/** advance the shapes' motion one tick (40 ms); true while something moves */
function oscMotion() {
  var any = false;
  for (var n = 1; n <= 3; n++) {
    var f = oscHz(n), free = n === 3 && vals.o3kbd < 0.5 && f < 6;
    if (eng.aenv > 0.002 || (free && oscTab === 3)) { oscPhase[n] = (oscPhase[n] + (f < 6 ? f : 0.35 * Math.pow(f / 55, 0.35)) * 0.04) % 1; any = any || n === oscTab; }
  }
  return any;
}
/** an oscillator's power: its name and a slide switch, the whole row clickable — all three always in view */
function powerRow(n, x, y, w, h) {   // the family's on / off control: an LED switch
  var k = 'on' + n; stsLedSwitch('sw:' + k, x, y + (h - 16) / 2, w, 'OSC ' + n, vals[k] > 0.5, ACCENT, k);
}
function oscTabs(x, y, w, h) {
  var tw = w / 3;
  rr(x, y, w, h, h / 2); rgba([0, 0, 0], 0.4); g.fill();
  for (var n = 1; n <= 3; n++) {
    var tx = x + (n - 1) * tw, sel = n === oscTab, on = vals['on' + n] > 0.5, hot = hover === 'tab:' + n, wc = oscColour(n);
    R.push({ id: 'tab:' + n, kind: 'tab', n: n, x: tx, y: y, w: tw, h: h });
    if (sel) { rr(tx + 2, y + 2, tw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, [1, 1, 1], 0.17], [1, [1, 1, 1], 0.08]]); g.fill(); }
    else if (hot) { rr(tx + 2, y + 2, tw - 4, h - 4, (h - 4) / 2); rgba([1, 1, 1], 0.06); g.fill(); }
    font(F_BOLD, 7.5); var lw = g.text_measure('OSC ' + n)[0] + 4, gx = tx + (tw - lw - 18) / 2;   // the name and its wave, centred; the wave lit while the osc is on
    text('OSC ' + n, gx, y + h / 2 + 2.9, F_BOLD, 7.5, sel || hot ? INK : on ? DIM : FAINT, 1, 0, 1);
    wavePath(wavePts(oscNames(n)[Math.round(vals['w' + n])]), gx + lw + 6, y + h / 2, 12, 3.2);
    rgba(on ? wc : FAINT, sel ? 1 : 0.75); g.set_line_width(1.2); g.stroke();
  }
}
function oscScreen(x, y, w, h) {
  var n = oscTab, kw = 'w' + n, names = oscNames(n), on = vals['on' + n] > 0.5, sel = Math.round(vals[kw]), pos = Math.max(0, Math.min(5, shown[kw]));
  var col = oscColour(n), G = OSCS, fx = x + 14, fy = y + 89, live = on && eng.aenv > 0.002;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.045], 1], [1, [0.02, 0.022, 0.026], 1]]); g.fill();
  if (on) {   // the lit shape lights the screen around it
    var bx = fx + pos * G.dx + G.w / 2, by = fy - pos * G.dy, bl = g.pattern_create_radial(bx, by, 0, bx, by, 120), ba = 0.07 + 0.06 * Math.min(1, eng.aenv * 1.5) + 0.05 * noteFlash;
    bl.add_color_stop_rgba(0, col[0], col[1], col[2], ba); bl.add_color_stop_rgba(1, col[0], col[1], col[2], 0); rr(x, y, w, h, 7); g.set_source(bl); g.fill();
  }
  oscTabs(x + 6, y + 6, w - 12, 16);
  var hv = -1;
  for (var i = 0; i < 6; i++) {
    var cyi = fy - i * G.dy, top = i === 5 ? y + 24 : cyi - G.dy / 2, bot = i === 0 ? y + 101 : cyi + G.dy / 2, id = 'wv:' + kw + ':' + i;
    R.push({ id: id, kind: 'wave', k: kw, v: i, name: 'OSC ' + n + ' WAVE', x: x, y: top, w: w - 18, h: bot - top });
    if (hover === id) hv = i;
  }
  if (g.set_line_join) g.set_line_join('round');
  for (var j = 5; j >= 0; j--) { wavePath(wavePts(names[j]), fx + j * G.dx, fy - j * G.dy, G.w, G.a); rgba(j === hv ? INK : [1, 1, 1], j === hv ? 0.65 : on ? 0.3 - j * 0.032 : 0.12 - j * 0.012); g.set_line_width(1); g.stroke(); }
  // the lit shape: at the (animated) position, morphing between neighbours, running while it sounds
  var lo = Math.floor(pos), hi = Math.min(5, lo + 1), t = pos - lo, lx = fx + pos * G.dx, ly = fy - pos * G.dy, ph = oscPhase[n], N = 136;
  var lit = function () { g.new_path(); for (var s = 0; s <= N; s++) { var p = s / N, q = (p + ph) % 1, v = waveAt(names[lo], q) * (1 - t) + waveAt(names[hi], q) * t; if (s) g.line_to(lx + p * G.w, ly - v * G.a); else g.move_to(lx, ly - v * G.a); } };
  if (on) { lit(); g.line_to(lx + G.w, ly + G.a + 2); g.line_to(lx, ly + G.a + 2); g.close_path(); vgrad(ly - G.a, ly + G.a + 2, [[0, col, 0.3 + 0.12 * noteFlash], [1, col, 0]]); g.fill(); }
  lit();
  if (on) { if (live) { rgba(col, 0.1 * Math.min(1, eng.aenv * 1.5)); g.set_line_width(9); g.stroke_preserve(); } glowStroke(col, 1, 1.9); }
  else { rgba(DIM, 0.6); g.set_line_width(1.5); g.stroke(); }
  // the position rail, the wave's name
  var rx = x + w - 20;
  g.new_path(); g.move_to(rx, fy - 5 * G.dy); g.line_to(rx, fy); rgba([1, 1, 1], 0.08); g.set_line_width(1); g.stroke();
  for (var d = 0; d < 6; d++) { g.new_path(); g.arc(rx, fy - d * G.dy, d === hv ? 1.8 : 1.2, 0, 2 * Math.PI); rgba(d === hv ? INK : [1, 1, 1], d === hv ? 0.8 : 0.25); g.fill(); }
  rr(rx - 4.5, fy - pos * G.dy - 2, 9, 4, 2); rgba(on ? col : DIM, 1); g.fill(); if (on) { rr(rx - 4.5, fy - pos * G.dy - 2, 9, 4, 2); glowStroke(col, 0.45, 1); }
  text(names[sel].toUpperCase(), rx - 10, fy + 9, F_BOLD, 8, on ? col : DIM, on ? 0.95 : 0.7, 1, 1.3);
  if (!on) { var ox = x + (w - 18) / 2; rr(ox - 24, fy - 34, 48, 17, 8.5); rgba([0.03, 0.034, 0.04], 0.92); g.fill(); rr(ox - 23.5, fy - 33.5, 47, 16, 8); rgba([1, 1, 1], 0.1); g.set_line_width(1); g.stroke(); text('OFF', ox + 1.2, fy - 22.3, F_BOLD, 8.5, DIM, 1, 0.5, 2.4); }
  rangeStrip('r' + n, x + 8, y + 104, w - 16, 13, on);
}
/** the range, in feet, as a strip of six inside the oscillator's screen */
function rangeStrip(k, x, y, w, h, on) {
  var n = 6, sw = w / n, v = Math.round(vals[k]), hot = hover === 'sw:' + k, c = on ? SAND : DIM;
  R.push({ id: 'sw:' + k, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba([0, 0, 0], 0.35); g.fill();
  for (var i = 0; i < n; i++) {
    if (i === v) { rr(x + i * sw + 1.5, y + 1.5, sw - 3, h - 3, (h - 3) / 2); vgrad(y, y + h, [[0, c, on ? 1 : 0.55], [1, mix(c, [0, 0, 0], 0.2), on ? 1 : 0.55]]); g.fill(); }
    text(RANGE_TXT[i], x + sw * (i + 0.5), y + h / 2 + 2.8, F_BOLD, 7.5, i === v ? [0.03, 0.08, 0.1] : hot ? INK : DIM, 1, 0.5, 0.6);
  }
}
// 1 · the oscillators, under the logo: the screen, and the shown oscillator's frequency and level
function oscPanel() {
  section(6, 338, ''); logo(16, 9, 'MINI');
  text('OCT', 252, 22, F_BOLD, 7.5, DIM, 1, 1, 1.2); segmented('sw:octave', 'octave', 258, 11, 76, 16, ['−2', '−1', '0', '+1'], SAND);
  oscScreen(16, 36, 220, 122);
  for (var k = 1; k <= 3; k++) powerRow(k, 244, 39 + (k - 1) * 22, 88, 18);
  var n = oscTab, c1 = 266, c2 = 310;
  g.new_path(); g.move_to(250, RULE_Y); g.line_to(326, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke();
  if (n === 1) knob('tune', c1, cyB(SMALL), SMALL, 'TUNE', SAND); else knob('d' + n, c1, cyB(SMALL), SMALL, 'FREQ', SAND);
  knob('v' + n, c2, cyB(SMALL), SMALL, 'LEVEL', ACCENT); if (vals['on' + n] < 0.5) dimKnob(c2, cyB(SMALL), SMALL, true);
}
// 3 · the mixer's other two inputs: noise (white / pink) and the feedback loop
function mixerPanel() {
  var x = PX, w = 110, c = x + 55; section(x, w, 'MIXER');
  segmented('sw:pink', 'pink', x + w - 44, 11, 34, 16, ['W', 'P'], SAND);
  switchKnob('nzv', 'nzon', c, 0, 'NOISE', SAND); rowRule(x, w);
  switchKnob('fbv', 'fbon', c, 1, 'FEEDBACK', ACCENT);
}
// 4 · the filter: cutoff, emphasis, contour amount, keyboard control; its contour below (mirrored by the amp)
function filterPanel() {
  var x = PX + 116, w = 246, c = function (j) { return x + 36 + j * 58; }; section(x, w, 'FILTER');
  segmented('sw:ftype', 'ftype', x + w - 108, 11, 98, 16, ['24 dB', '12 dB'], ACCENT);
  knob('cut', c(0), cyA(20), 20, 'CUTOFF', ACCENT); knob('emph', c(1), cyA(20), 20, 'EMPHASIS', ACCENT); knob('cont', c(2), cyA(20), 20, 'CONTOUR', ACCENT);
  var kb = kbdIndex(); rotarySwitch('st:kbd', c(3), cyA(SMALL), SMALL, 4, kb, KBD_TXT[kb], ACCENT, 'KEYBOARD');
  rowRule(x, w);
  ['fa', 'fd', 'fsus', 'fr'].forEach(function (k, j) { knob(k, c(j), cyB(SMALL), SMALL, ADSR[j], ACCENT); });
  if (vals.envt < 0.5) dimKnob(c(3), cyB(SMALL), SMALL, true);
}
// 5 · the amp: volume and velocity; its contour below
function ampPanel() {
  var x = PX + 368, w = 246, c = function (j) { return x + 36 + j * 58; }, adsr = vals.envt > 0.5; section(x, w, 'AMP');
  segmented('sw:envt', 'envt', x + w - 90, 11, 80, 16, ['ADS', 'ADSR'], SAND);
  var dw = switchWidth('DECAY'); ledSwitch('sw:dsw', x + w - 96 - dw, 11, dw, 'DECAY', vals.dsw > 0.5 && !adsr, SAND, 'dsw');
  knob('vol', c(0), cyA(20), 20, 'VOLUME', SAND);
  var mid = (c(1) + c(3)) / 2, tw = text('VELOCITY', mid, 45, F_BOLD, 7.5, FAINT, 1, 0.5, 1.4);
  g.new_path(); g.move_to(c(1) - 16, 42.5); g.line_to(mid - tw / 2 - 7, 42.5); g.move_to(mid + tw / 2 + 7, 42.5); g.line_to(c(3) + 16, 42.5); rgba([1, 1, 1], 0.08); g.set_line_width(1); g.stroke();
  knob('velg', c(1), cyA(SMALL), SMALL, 'LEVEL', CORAL); knob('velf', c(2), cyA(SMALL), SMALL, 'CUTOFF', CORAL); knob('velc', c(3), cyA(SMALL), SMALL, 'CONTOUR', CORAL);
  rowRule(x, w);
  ['aa', 'ad', 'asus', 'ar'].forEach(function (k, j) { knob(k, c(j), cyB(SMALL), SMALL, ADSR[j], SAND); });
  if (!adsr) dimKnob(c(3), cyB(SMALL), SMALL, true);
}
// 6 · the controllers: tune, glide, bend range, drift; the modulation (LFO or osc 3, mix with noise, amount, where to)
function controllers() {
  var x = PX + 620, w = 237, c = [x + 36, x + 91, x + 146, x + 202]; section(x, w, 'CONTROLLERS');
  var lw = switchWidth('LEGATO'); ledSwitch('sw:legato', x + w - 10 - lw, 11, lw, 'LEGATO', vals.legato > 0.5, SAND, 'legato');
  knob('tune', c[0], cyA(SMALL), SMALL, 'TUNE', SAND); switchKnob('glide', 'glon', c[1], 0, 'GLIDE', ACCENT);
  knob('bendr', c[2], cyA(SMALL), SMALL, 'BEND', SAND); knob('drift', c[3], cyA(SMALL), SMALL, 'DRIFT', SAND);
  rowRule(x, w);
  switchKnob('lfor', 'o3kbd', c[0], 1, 'LFO', CORAL);
  knob('mmix', c[1], cyB(SMALL), SMALL, 'MOD MIX', CORAL); knob('mamt', c[2], cyB(SMALL), SMALL, 'MOD AMT', CORAL);
  ledSwitch('sw:oscm', c[3] - 25, 115, 50, 'PITCH', vals.oscm > 0.5, CORAL, 'oscm'); ledSwitch('sw:film', c[3] - 25, 135, 50, 'FILTER', vals.film > 0.5, CORAL, 'film');
}
// the display: the ladder's response at the cutoff the engine is using, an oscilloscope, the note
var FMIN = 30, FMAX = 16000;
function respDb(f, fc, k, poles) {   // |1 / ((1 + jx)^P + k)| relative to DC without resonance
  var x = f / fc, re = 1, im = 0, i, a, b;
  for (i = 0; i < poles; i++) { a = re - im * x; b = im + re * x; re = a; im = b; }
  re += k; return -10 * Math.log((re * re + im * im)) / Math.LN10;
}
function screen() {
  var x = SX, y = 6, w = SW, h = 157;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.045], 1], [1, [0.02, 0.022, 0.026], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 32, ph = 104;
  [100, 1000, 10000].forEach(function (f) { var gx = px + pw * Math.log(f / FMIN) / Math.log(FMAX / FMIN); g.new_path(); g.move_to(gx + 0.5, py); g.line_to(gx + 0.5, py + ph); rgba([1, 1, 1], 0.045); g.set_line_width(1); g.stroke(); text(f >= 1000 ? (f / 1000) + 'k' : '' + f, gx + 3, py + ph - 3, F_BOLD, 7.5, FAINT, 0.8, 0, 0.5); });
  for (var gy = 0; gy <= 4; gy++) { var yy = Math.round(py + (ph * gy) / 4) + 0.5; g.new_path(); g.move_to(px, yy); g.line_to(px + pw, yy); rgba([1, 1, 1], gy === 1 ? 0.06 : 0.03); g.set_line_width(1); g.stroke(); }
  if (scope.length && eng.aenv > 0.0005) {
    var period = eng.fs / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 2.5)));
    var st = scope.length - n - 1; while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    var peak = 0.05; for (var i = 0; i < n; i++) peak = Math.max(peak, Math.abs(scope[st + i]));
    g.new_path(); for (var j = 0; j < n; j++) { var sx = px + (pw * j) / (n - 1), sy = py + ph * 0.5 - (scope[st + j] / peak) * ph * 0.36; if (j) g.line_to(sx, sy); else g.move_to(sx, sy); }
    rgba(INK, 0.1); g.set_line_width(3); g.stroke_preserve(); rgba(INK, 0.32); g.set_line_width(1.1); g.stroke();
  }
  var four = vals.ftype < 0.5, kk = four ? Math.min(3.95, 4 * vals.emph / 100 / 0.85) : 2.6 * Math.pow(vals.emph / 100, 1.3), fc = Math.max(FMIN, Math.min(FMAX, dispFc));
  var y0 = py + ph * 0.3, yOf = function (db) { return db > 0 ? y0 - (db / 30) * (y0 - py) : y0 + (-db / 54) * (py + ph - y0); };
  var pts = [], floor = py + ph;
  for (var k = 0; k <= 110; k++) { var f = FMIN * Math.pow(FMAX / FMIN, k / 110), yk = yOf(Math.min(30, respDb(f, fc, kk, four ? 4 : 2))), xk = px + (pw * k) / 110;
    if (yk >= floor) { if (pts.length) { var lp = pts[pts.length - 1], t = (floor - lp[1]) / (yk - lp[1]); pts.push([lp[0] + (xk - lp[0]) * t, floor]); } break; } pts.push([xk, yk]); }
  var lastX = pts[pts.length - 1][0];
  g.new_path(); g.move_to(pts[0][0], floor); pts.forEach(function (p) { g.line_to(p[0], p[1]); }); g.line_to(lastX, floor); g.close_path(); vgrad(py, py + ph, [[0, ACCENT, 0.28], [0.6, ACCENT, 0.07], [1, ACCENT, 0]]); g.fill();
  g.new_path(); pts.forEach(function (p, i) { if (i) g.line_to(p[0], p[1]); else g.move_to(p[0], p[1]); }); glowStroke(ACCENT, 0.95, 1.7);
  var fk = Math.max(FMIN, Math.min(FMAX, knobCutoff())), hx = px + pw * Math.log(fk / FMIN) / Math.log(FMAX / FMIN), hy = Math.max(py + 6, yOf(Math.min(30, respDb(fk, fk, kk, four ? 4 : 2))));
  var hh = hover === 'flt' || (drag && drag.id === 'flt'); DISP.px = px; DISP.pw = pw;
  R.push({ id: 'flt', kind: 'flt', x: hx - 11, y: hy - 11, w: 22, h: 22 });
  g.new_path(); g.arc(hx, hy, hh ? 9 : 7, 0, 2 * Math.PI); rgba(ACCENT, hh ? 0.28 : 0.16); g.fill();
  g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); rgba(INK, 1); g.fill(); g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); glowStroke(ACCENT, 0.9, 1.2);
  var live = eng.aenv > 0.002;
  text(live ? noteName(eng.pitch) : '—', x + 12, py + 21, F_LIGHT, 20, INK, live ? 0.95 : 0.35, 0, 0);
  text(hz(dispFc), x + w - 12, py + 13, F_MED, 10, ACCENT, 1, 1, 0.3);
  text('EMPHASIS ' + Math.round(vals.emph) + '%', x + w - 12, py + 24, F_BOLD, 7.5, DIM, 1, 1, 1);
  [['FILTER', eng.fenv, ACCENT], ['AMP', eng.aenv, INK]].forEach(function (b, i) { var bx = x + 10 + i * 104, by = y + h - 11, bw = 66; text(b[0], bx, by + 3, F_BOLD, 7.5, FAINT, 1, 0, 1); rr(bx + 32, by, bw, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill(); if (b[1] > 0.003) { rr(bx + 32, by, bw * clamp01(b[1]), 3, 1.5); rgba(b[2], 0.85); g.fill(); } });
  // top bar: the preset (presets arrive in phase 5)
  presetBar(x, y, w);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.03, 0.035, 0.04], 0.86 * overlay.a); g.fill(); rr(ox + 0.5, oy + 0.5, ow - 1, 33, 8); rgba(ACCENT, 0.35 * overlay.a); g.set_line_width(1); g.stroke();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, DIM, overlay.a, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, ACCENT, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.04, 0.045, 0.05], 1], [1, [0.025, 0.028, 0.032], 1]]); g.fill();
  stsMark(x + 28, y + 21, 28, 0); markFill(x + 28, y + 21, 28); g.fill();
  var w1 = text('STS', x + 50, y + 27, F_LIGHT, 16, INK, 0.95, 0, 1.2); rr(x + 52 + w1, y + 19.8, 6, 2.4, 1.2); rgba(ACCENT, 0.9); g.fill();
  text('MINI', x + 60 + w1, y + 27, F_BOLD, 16, ACCENT, 1, 0, 1.4); text('v' + VERSION, x + w - 14, y + 27, F_MED, 8, DIM, 1, 1, 0.4);
  text('THREE-OSCILLATOR MONOSYNTH', x + 14, y + 47, F_BOLD, 7.5, DIM, 1, 0, 0.8);
  // a quick reference (text ≥ 7.5 px, each line fitted to the panel)
  [['WAVES', 'click a shape or drag the stack'], ['KNOBS', 'drag · Shift fine · double-click reset'], ['SWITCHES', 'lit labels are switches'],
    ['FILTER', 'EMPHASIS near 85 % sings'], ['OSC 3', 'off the keys it becomes the LFO']].forEach(function (l, i) {
    var ly = y + 64 + i * 13; text(l[0], x + 14, ly, F_BOLD, 7.5, ACCENT, 0.9, 0, 0.6); text(fit(l[1], w - 92, F_MED, 7.5, 0), x + 80, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
var DISP = { px: 0, pw: 1 };
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.085, 0.09, 0.105], 1], [1, [0.045, 0.048, 0.056], 1]]); g.rectangle(0, 0, W, H); g.fill();
  oscPanel(); screen(); pageTabs(576, 24);
  if (page === 0) { mixerPanel(); filterPanel(); ampPanel(); controllers(); } else if (page === 1) fxPage(); else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (!r) return;
  if (seqClick(r, x, y)) return;
  if (r.id === 'flt') { drag = { id: 'flt', x: x, y: y, c: vals.cut, e: vals.emph }; showOverlay('FILTER', hz(knobCutoff()) + ' · ' + Math.round(vals.emph) + '%'); }
  else if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'tab') oscTab = r.n;
  else if (r.kind === 'wave') { setVal(r.k, r.v); stepDrag(r.id, y, 6, r.v, function (v) { setVal(r.k, v); }, r.name, function (v) { return fmt(r.k, v); }, false); }
  else if (r.kind === 'step' && r.k) stepDrag(r.id, y, spec[r.k].e.length, Math.round(vals[r.k]), function (v) { setVal(r.k, v); }, spec[r.k].n.toUpperCase(), function (v) { return spec[r.k].e[v]; }, true);
  else if (r.kind === 'step') stepDrag(r.id, y, 4, kbdIndex(), setKbd, 'KEYBOARD CONTROL', function (v) { return KBD_TXT[v]; }, true);
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
/** dragging steps through positions (10 px each); a click without a drag advances one when `advance` */
function stepDrag(id, y, n, v, set, label, show, advance) { drag = { id: id, y: y, n: n, v: v, cur: v, set: set, label: label, show: show, advance: advance, step: true, moved: false }; showOverlay(label, show(v)); }
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { if (drag.step && drag.advance && !drag.moved) { var nx = (drag.v + 1) % drag.n; drag.set(nx); showOverlay(drag.label, drag.show(nx)); } drag = null; dirty = true; return; }
  if (drag.id === 'flt') { setVal('cut', drag.c + ((x - drag.x) / DISP.pw) * (Math.log(FMAX / FMIN) / Math.LN2 / 9.9 * 100) / (shiftKey ? 6 : 1)); setVal('emph', drag.e + (drag.y - y) * (shiftKey ? 0.1 : 0.6)); showOverlay('FILTER', hz(knobCutoff()) + ' · ' + Math.round(vals.emph) + '%'); return; }
  if (seqDrag(x, y, shiftKey)) return;
  if (drag.step) { var st = Math.round((drag.y - y) / 10); if (st) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + st)); if (nv !== drag.cur) { drag.cur = nv; drag.set(nv); } showOverlay(drag.label, drag.show(nv)); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }

//
// STS-MINI, the FX page: drive, chorus, delay (in time with Live's tempo) and reverb — four panels on the STS
// grid, each switched by a slide switch in its header. Concatenated after the part before it.

/** a slide switch (an FX on / off): the whole switch clickable */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, hot = hover === id, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  if (hot && !on) { }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [1, 0.97, 0.92], t), 1); g.fill();
}
/** an effect's panel: title, its switch, and — while it is off — its controls faded */
function fxPanel(x, w, name, key, draw) {
  section(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.075, 0.08, 0.09], 0.55); g.fill(); }
}
function fxPage() {
  fxPanel(PX, 120, 'DRIVE', 'drvon', function (x, w) {
    knob('drv', x + 60, cyA(20), 20, 'DRIVE', CORAL); knob('drvtone', x + 60, cyB(SMALL), SMALL, 'TONE', CORAL);
  });
  fxPanel(PX + 126, 180, 'CHORUS', 'choon', function (x, w) {
    knob('chorate', x + 50, cyA(20), 20, 'RATE', SAND); knob('chodepth', x + 130, cyA(20), 20, 'DEPTH', SAND); knob('chomix', x + 90, cyB(SMALL), SMALL, 'MIX', SAND);
  });
  fxPanel(PX + 312, 310, 'DELAY', 'dlyon', function (x, w) {
    var dv = Math.round(vals.dlydiv); rotarySwitch('st:dlydiv', x + 55, cyA(20), 20, 8, dv, spec.dlydiv.e[dv], ACCENT, 'TIME', 'dlydiv');
    knob('dlyfb', x + 155, cyA(20), 20, 'FEEDBACK', ACCENT); knob('dlymix', x + 255, cyA(20), 20, 'MIX', ACCENT);
    knob('dlytone', x + 55, cyB(SMALL), SMALL, 'TONE', ACCENT);
    var pw = switchWidth('PING-PONG'); ledSwitch('sw:dlypp', x + 205 - pw / 2, cyB(SMALL) - 8, pw, 'PING-PONG', vals.dlypp > 0.5, ACCENT, 'dlypp');
  });
  fxPanel(PX + 628, 229, 'REVERB', 'revon', function (x, w) {
    knob('revsize', x + 60, cyA(20), 20, 'SIZE', SAND); knob('revmix', x + 170, cyA(20), 20, 'MIX', SAND); knob('revdamp', x + 115, cyB(SMALL), SMALL, 'DAMP', SAND);
  });
}
// Live's tempo (for the delay) and whether Live is playing (for the keys: see seqMidi): read once the device is ready
// (live.thisdevice → liveready), then observed. A LiveAPI made before that only logs a warning and stays dead, so
// nothing touches the Live API until then.
var tempoApi = null, playApi = null, tempoTry = 0, liveReady = false, livePlaying = false;
function liveready() { liveReady = true; tempoTry = 0; if (!tempoApi) observeTempo(); }
function observeTempo() {
  if (!liveReady) return;
  try {
    var set = new LiveAPI('live_set'), t = +set.get('tempo')[0]; if (t > 0) outlet(0, 'tempo', t);
    livePlaying = +set.get('is_playing')[0] > 0;
    tempoApi = new LiveAPI(function (a) { if (a && a[0] === 'tempo') outlet(0, 'tempo', +a[1]); }, 'live_set'); tempoApi.property = 'tempo';
    playApi = new LiveAPI(function (a) { if (a && a[0] === 'is_playing') { livePlaying = +a[1] > 0; dirty = true; } }, 'live_set'); playApi.property = 'is_playing';
  } catch (e) { tempoApi = null; }
}
function fxTick() { if (liveReady && !tempoApi && tempoTry++ % 50 === 0) observeTempo(); }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
