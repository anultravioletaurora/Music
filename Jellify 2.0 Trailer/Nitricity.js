// Nitricity: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Jungle drum & bass in the spirit of 90s racing-game soundtracks: a
// chopped, rolling breakbeat, a detuned Reese bass over a deep sub, rave stabs,
// shimmering arps, liquid pads and a bell hook: glockenspiel over an FM bell.
//
// Harmony: a four-chord loop in F minor, one chord a bar: Fm9, Cm7, Db^7, Eb6
// (i, v, VI, VII). The drop voices it richer (Cm9, Db^9). The end card lifts into
// the major: Db, Eb, F.
//
// 180 BPM, 4/4. One cycle = one bar = 1.33 s, so every 8 seconds of the trailer is
// exactly 6 bars and each section lands on the same second as in Nitrofonk.
// 66 bars = 1:28.
//   0:00 cold open      6 bars   engine idling: sub, Reese and a muffled break, filters opening
//   0:08 reveal         6 bars   crash on "Jellify 2.0", the full break, kick and snare, rave stabs
//   0:16 Liquid Glass   6 bars   + liquid pads and the shimmer arp
//   0:24 native Search  6 bars   + ride and hats: full roller
//   0:32 Material 3     6 bars   stabs switch to rave piano
//   0:40 montage        12 bars  the bell hook comes in; bar 12: break out, snare roll + riser
//   0:56 performance    12 bars  the drop: richer chords, chopped break edits, bells up high
//   1:12 make it yours  6 bars   everything in, the bell hook back home
//   1:20 outro          6 bars   bars 1-3 drums out (still here), bars 4-6 Db, Eb, F (end card)

setcpm(180 / 4)

// ---- harmony -------------------------------------------------------------
const prog = "<Fm9 Cm7 Db^7 Eb6>"
const dropProg = "<Fm9 Cm9 Db^9 Eb6>"

// ---- bass: a Reese (two detuned saws) over a sine sub ----------------------------
const bassLine = note(`<
  [f2@10 ~ f2 ab2@2 c3@2]
  [c2@10 ~ c2 eb2@2 g2@2]
  [db2@10 ~ db2 f2@2 ab2@2]
  [eb2@10 ~ eb2 g2@2 bb2@2]
>`)

// The drop's bass jumps the octave on the offbeat, and the last bar leans into F on an E
const dropLine = note(`<
  [f2@6 ~ f3 ~ f2@4 ab2@2 c3]
  [c2@6 ~ c3 ~ c2@4 eb2@2 g2]
  [db2@6 ~ db3 ~ db2@4 f2@2 ab2]
  [eb2@6 ~ eb3 ~ eb2@4 g2@2 e2]
>`)

const reese = (line) => stack(
  line.s("sawtooth"),
  line.add(note(.15)).s("sawtooth")
).lpf(sine.range(450, 1500).slow(4)).shape(.3).gain(.3)

const sub = (line) => line.add(note(-12)).s("sine").gain(.5)

// ---- drums ---------------------------------------------------------------------
// One bar of break cut into 16 slices; each slice is stretched to fit its sixteenth
const straight = "0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15"
const brk = s("breaks165").splice(16, straight).cut(1).gain(.75)

// The drop chops it up: stutters and swaps every other bar
const brkEdit = s("breaks165").splice(16, `<
  [0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]
  [0 1 2 3 4 5 6 7 0 1 2 3 12 13 [14 14] [15 15]]
  [0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]
  [0 1 [2 2] 3 4 5 [6 7] 7 8 [9 9] 10 11 12 [13 12] [14 15] [15 15]]
>`).cut(1).gain(.8)

// A 909 kick and snare under the break keep the two-step backbone solid
const kick  = s("bd ~ ~ ~ ~ ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~").bank("RolandTR909").gain(.85)
const snare = s("~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~").bank("RolandTR909").gain(.55).room(.2)
const hats  = s("[~ hh]*4").bank("RolandTR909").gain(.22)
const ride  = s("rd*4").bank("RolandTR909").gain(.16)
const roll  = s("sd*16").bank("RolandTR909").gain(saw.range(.15, .8))
const riser = s("white").lpf(saw.range(300, 12000)).gain(saw.range(0, .35))

// A crash on the first bar of a section that's `bars` long
// Single quotes keep this a plain string while it's built; Strudel reads it as mini-notation once it's passed in
const crash = (bars) => s("[cr, bd]").bank("RolandTR909").gain(.9).room(.7)
  .mask('<1 ' + '0 '.repeat(bars - 1) + '>')

// ---- keys -------------------------------------------------------------------------
const stabRhythm = "x ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ ~ ~ ~"

const stabs = (p) => chord(p).voicing().struct(stabRhythm)
  .s("supersaw").attack(.005).decay(.16).sustain(0).lpf(3800)
  .gain(.28).room(.4)

const pianoStabs = (p) => chord(p).voicing().struct(stabRhythm)
  .s("piano").gain(.55).room(.4)

const pad = (p) => chord(p).voicing()
  .s("supersaw").attack(.6).release(1.5).lpf(1800)
  .gain(.16).room(.8)

const arp = (p) => n("0 2 1 3 2 4 3 5").chord(p).voicing()
  .s("triangle").decay(.12).sustain(0).lpf(5000)
  .pan(sine.range(.3, .7).fast(2)).gain(.22).delay(.3).delaytime(.25).room(.5)

// ---- bells ------------------------------------------------------------------------
// Glockenspiel for the sparkle, over an FM sine bell an octave down for body
const bells = (line, level = 1) => stack(
  line.s("gm_glockenspiel").gain(.55 * level),
  line.add(note(-12)).s("sine").fmh(3.5).fmi(1.5)
    .attack(.002).decay(.6).sustain(0).gain(.22 * level)
).delay(.3).delaytime(.25).delayfeedback(.35).room(.6)

// The hook: an original arpeggio on a bouncy 3+3+2 rhythm, about six notes a bar
// so the bells have room to ring, climbing through the four chords
const hook = bells(note(`<
  [f5 ~ ~ ab5 ~ ~ c6 ~ eb6 ~ ~ c6 ~ ~ ab5 ~]
  [g5 ~ ~ bb5 ~ ~ eb6 ~ d6 ~ ~ bb5 ~ ~ g5 ~]
  [ab5 ~ ~ c6 ~ ~ f6 ~ eb6 ~ ~ c6 ~ ~ ab5 ~]
  [bb5 ~ ~ eb6 ~ ~ g6 ~ f6 ~ ~ eb6 ~ ~ c6 ~]
>`))

// The drop takes the same rhythm up an octave, with a softer bell layer underneath
const dropHookLine = note(`<
  [c6 ~ ~ eb6 ~ ~ f6 ~ ab6 ~ ~ g6 ~ ~ f6 ~]
  [eb6 ~ ~ g6 ~ ~ bb6 ~ g6 ~ ~ eb6 ~ ~ d6 ~]
  [f6 ~ ~ ab6 ~ ~ c7 ~ ab6 ~ ~ f6 ~ ~ eb6 ~]
  [g6 ~ ~ f6 ~ ~ eb6 ~ c6 ~ ~ bb5 ~ ~ g5 ~]
>`)
const dropHook = bells(dropHookLine)
const dropHookLow = bells(dropHookLine.add(note(-12)), .5)

// ---- end card: Db, Eb, F -------------------------------------------------------------
const cadence = chord("<Db^9 Eb6 F^9>").voicing()
  .s("supersaw").attack(.02).release(2.5).lpf(3500).gain(.35).room(.9)
const cadenceBass = note("<db2 eb2 f1>").s("sawtooth").lpf(700).sustain(.8).gain(.5)
const endHits = s("<[cr, bd] [cr, bd] [[cr, bd] ~]>").bank("RolandTR909").gain(.9).room(.8)

// ---- sections -------------------------------------------------------------------
const bed = stack(reese(bassLine), sub(bassLine))

const coldOpen = stack(
  reese(bassLine).lpf(saw.range(200, 1400).slow(6)),
  sub(bassLine),
  brk.lpf(saw.range(300, 3000).slow(6)).gain(.45),
  riser.mask("<0 0 0 0 0 1>")
)
const reveal      = stack(crash(6), bed, brk, kick, snare, stabs(prog))
const liquidGlass = stack(bed, brk, kick, snare, stabs(prog), pad(prog), arp(prog))
const search      = stack(bed, brk, kick, snare, hats, ride, stabs(prog), pad(prog), arp(prog))
const material    = stack(bed, brk, kick, snare, hats, ride, pianoStabs(prog), pad(prog), arp(prog))
const montageCut  = "<1 1 1 1 1 1 1 1 1 1 1 0>"
const montage     = stack(
  bed, pad(prog), arp(prog), hook,
  brk.mask(montageCut),
  kick.mask(montageCut),
  snare.mask(montageCut),
  hats.mask(montageCut),
  roll.mask("<0 0 0 0 0 0 0 0 0 0 0 1>"),
  riser.mask("<0 0 0 0 0 0 0 0 0 0 0 1>")
)
const drop        = stack(
  crash(12),
  reese(dropLine), sub(dropLine),
  brkEdit, kick, snare, hats, ride,
  stabs(dropProg), pad(dropProg), arp(dropProg),
  dropHook, dropHookLow
)
const makeItYours = stack(bed, brk, kick, snare, hats, ride, stabs(prog), pianoStabs(prog), pad(prog), arp(prog), hook)
const stillHere   = stack(sub(bassLine), pad(prog), arp(prog))
const endCard     = stack(endHits, cadence, cadenceBass)

arrange(
  [6, coldOpen],
  [6, reveal],
  [6, liquidGlass],
  [6, search],
  [6, material],
  [12, montage],
  [12, drop],
  [6, makeItYours],
  [3, stillHere],
  [3, endCard],
)
