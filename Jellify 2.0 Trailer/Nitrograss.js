// Nitrograss: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Nu-bluegrass: a banjo forward roll, upright bass on 1 and 3,
// guitar boom-chuck, a mandolin chop on 2 and 4 and a fiddle tune, with a light
// brushed kit for drive. The performance is a rippin' sixteenth-note mandolin solo.
//
// Harmony: G major in five-bar phrases, one chord a bar: G, Em, C, D, then a modal
// turnaround (F to C) back home. "Make it yours" kicks up a whole step to A, and
// the end card walks D, E into A with a guitar run.
//
// 150 BPM, 4/4. One cycle = one bar = 1.6 s, so 8 s = 5 bars and every section lands on
// the trailer's cuts. 55 bars = 1:28.
//   0:00 cold open      5 bars   the banjo roll alone
//   0:08 reveal         5 bars   upright bass, guitar boom-chuck and a soft kick
//   0:16 Liquid Glass   5 bars   the fiddle plays the tune
//   0:24 native Search  5 bars   the mandolin takes the tune, chopping on 2 and 4, + brushes
//   0:32 Material 3     5 bars   fiddle and mandolin together, an octave apart
//   0:40 montage        10 bars  everything; bar 10: a stop on beat 1
//   0:56 performance    10 bars  the mandolin solo, the banjo backs off
//   1:12 make it yours  5 bars   the key change: up a whole step to A, the tune again
//   1:20 outro          5 bars   bars 1-2.5 the banjo roll alone, then D, E into A with a guitar run (end card)

setcpm(150 / 4)

// ---- harmony -------------------------------------------------------------
const prog = "<G Em C D [F C]>"

// the key change: everything up a whole step
const up = (p) => p.add(note(2))

// ---- banjo: a forward roll, 3 + 3 + 2 ----------------------------------------------
const banjo = n("0 2 4 0 2 4 0 4").chord(prog).voicing()
  .s("gm_banjo").clip(1.5).gain(.5).room(.2)

// ---- upright bass: root and fifth on 1 and 3 ----------------------------------------
const bass = note("<[g2 ~ d2 ~] [e2 ~ b1 ~] [c2 ~ g2 ~] [d2 ~ a2 ~] [f2 ~ c2 ~]>")
  .s("gm_acoustic_bass").clip(.9).gain(.85)

// ---- guitar and mandolin rhythm --------------------------------------------------------
const guitar = chord(prog).voicing().struct("~ x ~ x")
  .s("gm_acoustic_guitar_steel").clip(.5).gain(.45).room(.2)
// The chop: a high, choked chord on the backbeat
const chop = chord(prog).voicing().add(note(12)).struct("~ x ~ x")
  .s("gm_acoustic_guitar_steel").clip(.12).hpf(400).gain(.4)

// ---- the tune (five bars of eighths) ---------------------------------------------------
const tune = note(`<
  [g4 a4 b4 d5 e5 d5 b4 a4]
  [g4@2 e4 g4 b4@2 a4 g4]
  [e4 g4 c5 e5 d5 c5 a4 g4]
  [f#4@2 a4 d5 f#5@2 e5 d5]
  [c5 a4 f4 a4 g4 e4 c4 d4]
>`)
const fiddle   = tune.s("gm_fiddle").release(.15).gain(.5).room(.3)
const mandolin = tune.add(note(12)).s("gm_acoustic_guitar_steel").clip(.8).hpf(300).gain(.5).room(.2)

// ---- the mandolin solo (ten bars of sixteenths) -------------------------------------------
// Written as scale steps from each bar's chord root, so 0 is the root, 2 the third, 4 the fifth
const soloScales = "<G4:major E4:minor C4:lydian D4:mixolydian F4:lydian>"
const solo = n(`<
  [0 1 2 4 7 4 2 1 0 2 4 6 7 9 7 4]
  [4 2 1 0 -1 0 2 4 7 6 4 2 4 ~ 4 2]
  [0 2 4 6 7 6 4 2 1 2 4 7 9 7 6 4]
  [[7 6 4 2] [3 4 6 7] [9 7 6 4] [2 1 0 ~]]
  [0 1 2 3 4 3 2 1 0 -1 -2 -3 -4 ~ -3 -1]
  [7 9 11 9 7 4 7 9 11 14 11 9 7 4 2 4]
  [4 7 9 7 4 2 4 7 9 11 9 7 4 2 0 2]
  [[7 7 7 7] [9 9 9 9] [11 11 11 11] [9 7 4 2]]
  [11 9 7 6 4 2 1 0 2 4 7 9 11 ~ 9 ~]
  [[7 ~ 7 ~] [4 ~ 4 ~] [2 4 7 9] 7]
>`).scale(soloScales)
  .s("gm_acoustic_guitar_steel").clip(.9).hpf(300).gain(.6).room(.25)

// ---- fiddle long bows under the solo ---------------------------------------------------
const fiddleBows = chord(prog).voicing().s("gm_fiddle").attack(.2).release(.4).gain(.18).room(.4)

// ---- a light kit (dirt-samples "gretsch") -----------------------------------------------
const kit = (pattern) => n(pattern).s("gretsch")
const kick    = kit("13 ~ 13 ~").gain(.4)
const brushes = kit("[3 3] [2 3] [3 3] [2 3]").gain(.3)
const cymbal  = kit("7").gain(.4).room(.4)

// ---- end card: D, E, A with a guitar run --------------------------------------------------
// Two and a half bars: D to E in the first, the A lands on the second and rings out
const endChords = "<[D E] A ~>"
const endBand = stack(
  chord(endChords).voicing().struct("<[x x x x] x ~>")
    .s("gm_acoustic_guitar_steel").gain(.5).room(.4),
  note("<[d2 a1 e2 b1] a1 ~>").s("gm_acoustic_bass").gain(.85),
  n("<[0 2 4 0 2 4 0 4] [4 2 0 ~ ~ ~ ~ ~] ~>").chord(endChords).voicing()
    .s("gm_banjo").gain(.45).room(.4),
  // the run, under the E chord, landing on A
  note("<[~ ~ ~ ~ e3 f#3 g3 g#3] [a3 ~ c#3 ~ e3 ~ ~ ~] ~>")
    .s("gm_acoustic_guitar_steel").gain(.6).room(.4),
  s("<~ gretsch:7 ~>").gain(.45).room(.6)
)

// ---- sections --------------------------------------------------------------
const coldOpen    = banjo.gain(.45)
const reveal      = stack(cymbal.mask("<1 0 0 0 0>"), banjo, bass, guitar, kick)
const liquidGlass = stack(banjo, bass, guitar, kick, fiddle)
const search      = stack(banjo, bass, guitar, chop, kick, brushes, mandolin)
const material    = stack(banjo, bass, guitar, chop, kick, brushes, fiddle, mandolin)
const montage     = stack(
  cymbal.mask("<1 0 0 0 0 0 0 0 0 0>"),
  stack(banjo, bass, guitar, chop, kick, brushes, fiddle, mandolin).mask("<1 1 1 1 1 1 1 1 1 [1 0 0 0]>")
)
const performance = stack(
  cymbal.mask("<1 0 0 0 0 1 0 0 0 0>"),
  solo, banjo.gain(.3), bass, guitar, chop, kick, brushes, fiddleBows
)
const makeItYours = stack(
  cymbal.mask("<1 0 0 0 0>"),
  up(stack(banjo, bass, guitar, chop, fiddle, mandolin)), kick, brushes
)
const stillHere   = up(banjo.gain(.35).room(.5))
const endCard     = endBand

arrange(
  [5, coldOpen],
  [5, reveal],
  [5, liquidGlass],
  [5, search],
  [5, material],
  [10, montage],
  [10, performance],
  [5, makeItYours],
  [2.5, stillHere],
  [2.5, endCard],
)
