// Nitrous: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. A psychedelic jam-band groove: a roaming, melodic bass line, a
// clean lead guitar with a long echo, phased rhythm guitar, a drawbar organ, two
// drummers and a pile of hand percussion: shaker, tambourine, congas and cowbell.
// The performance is a stretched-out guitar solo.
//
// Harmony: a three-bar vamp in E mixolydian, one chord a bar: E, D, A (I, bVII, IV).
// "Make it yours" lifts a whole step to F#, and the end card floats from D back
// down to E.
//
// 90 BPM, 4/4. One cycle = one bar = 2.67 s, so 8 s = 3 bars and every section lands
// on the trailer's cuts. 33 bars = 1:28.
//   0:00 cold open      3 bars   the bass line alone, with a shaker and a cymbal swell
//   0:08 reveal         3 bars   cymbal on "Jellify 2.0"; the kit, congas and phased rhythm guitar
//   0:16 Liquid Glass   3 bars   the lead guitar plays the theme
//   0:24 native Search  3 bars   the theme rests; the organ and tambourine come in
//   0:32 Material 3     3 bars   the theme returns over the organ
//   0:40 montage        6 bars   everything, + the second drummer on toms; bar 6: percussion break
//   0:56 performance    6 bars   the guitar solo, every percussion part going
//   1:12 make it yours  3 bars   the lift: up a whole step, the theme again
//   1:20 outro          3 bars   bars 1-1.5 organ and bass drift (still here), then D floating to E (end card)

setcpm(90 / 4)

// ---- harmony -------------------------------------------------------------
const prog = "<E D A>"

// the lift: everything pitched up a whole step
const up = (p) => p.add(note(2))

// ---- the bass line: it moves, it sings ------------------------------------------------
const bass = note(`<
  [e2 ~ ~ b2 e3 d3 b2 g#2]
  [d2 ~ a2 d3 f#3 e3 d3 a2]
  [a2 ~ e3 c#3 b2 a2 g#2 f#2]
>`).s("gm_electric_bass_finger").clip(.95).gain(.8)

// ---- guitars ----------------------------------------------------------------------
// The theme: three bars of sixteenths, with plenty of air
const theme = note(`<
  [~ ~ b4 ~ e5 ~ d5 b4 ~ ~ g#4 ~ a4 b4 ~ ~]
  [a4 ~ f#4 ~ d5@4 ~ ~ e5 d5 a4 ~ f#4 ~]
  [c#5@2 b4 a4 e4@4 ~ ~ ~ ~ g4 a4 b4 d5]
>`)
const leadTone = (p) => p.s("gm_electric_guitar_clean").shape(.1).gain(.55)
  .delay(.3).delaytime(.5).delayfeedback(.4).room(.4)
const lead = leadTone(theme)

// The solo: six bars, written as scale steps from each bar's chord root
const soloScales = "<E4:mixolydian D4:lydian A3:major>"
const solo = leadTone(n(`<
  [0 ~ 2 4 ~ 6 7@2 ~ 6 4 2 4@4]
  [[4 5 4 2] [0 ~ 2 ~] [4 ~ 6 ~] [7 9 7 6]]
  [4@3 2 0 2 4@2 7@2 6 4 2@4]
  [[7 9 11 9] [7 ~ 9 ~] [11@2 12 11] [9 7 6 4]]
  [[9 7 9 7] [9 7 9 7] [11 9 11 9] [12 11 9 7]]
  [[7@3 4] [2 ~ 0 ~] [-1 0 2 4] 0]
>`).scale(soloScales)).gain(.6)

// Rhythm guitar: light offbeat sixteenths through a slow phaser
const rhythm = chord(prog).voicing().struct("[~ x ~ x]*4")
  .s("gm_electric_guitar_clean").clip(.3).gain(.25).phaser(.5).room(.3)

// ---- organ --------------------------------------------------------------------------
const organ = chord(prog).voicing().s("gm_drawbar_organ").gain(.17).room(.4)

// ---- drummer one: a real kit (dirt-samples "gretsch") ----------------------------------------
const kit = (pattern) => n(pattern).s("gretsch")
const kick   = kit("13 ~ ~ ~ ~ ~ 13 ~ ~ ~ 13 ~ ~ ~ ~ ~").gain(.6)
const snare  = kit("~ ~ ~ ~ 20 ~ ~ 21 ~ ~ ~ ~ 20 ~ ~ 21").gain(.45)
const hats   = kit("4*8").gain("[.25 .15]*4")
const ride   = kit("19*8").gain(.22)
const crash  = kit("7").gain(.45).room(.5)
const swell  = kit("8").gain(.35).room(.8)

// ---- drummer two: toms -------------------------------------------------------------
const toms = kit("~ ~ 12 ~ ~ 15 ~ ~ ~ 12 ~ 15 ~ ~ 15 15").gain(.35)

// ---- hand percussion ----------------------------------------------------------------
const shaker    = s("sh*16").bank("RolandR8").gain("[.12 .2 .15 .25]*4")
const tambourine = s("[~ tb]*4").bank("RolandR8").gain(.22)
const congas    = n("[9 ~ 11 9] [~ 21 ~ 9] [9 ~ 11 ~] [21 ~ 20 ~]").s("tabla").gain(.35)
const cowbell   = kit("~ ~ ~ ~ ~ ~ 6 ~ ~ ~ ~ ~ 6 ~ ~ ~").gain(.15)
const percussion = stack(shaker, tambourine, congas, cowbell)

// ---- end card: D floating to E --------------------------------------------------------
const endChords = "<[D E] E>"
const endCard = stack(
  chord(endChords).voicing().s("gm_drawbar_organ").attack(.3).release(3).gain(.2).room(.8),
  chord(endChords).voicing().struct("<[x x] ~>").s("gm_electric_guitar_clean")
    .gain(.4).delay(.4).delaytime(.5).delayfeedback(.5).room(.7),
  note("<[d2 e2] ~>").s("gm_electric_bass_finger").release(2).gain(.8),
  kit("<[~ 8] ~>").gain(.4).room(.8),
  s("<~ sh*8>").bank("RolandR8").gain(.1)
)

// ---- sections --------------------------------------------------------------
const coldOpen    = stack(bass, shaker.gain(.15), swell.mask("<0 0 1>"))
const reveal      = stack(crash.mask("<1 0 0>"), bass, kick, snare, hats, congas, shaker, rhythm)
const liquidGlass = stack(bass, kick, snare, hats, congas, shaker, rhythm, lead)
const search      = stack(bass, kick, snare, hats, percussion, rhythm, organ)
const material    = stack(bass, kick, snare, hats, percussion, rhythm, organ, lead)
const montage     = stack(
  crash.mask("<1 0 0 0 0 0>"),
  percussion,
  stack(bass, kick, snare, ride, toms, rhythm, organ, lead).mask("<1 1 1 1 1 0>")
)
const performance = stack(
  crash.mask("<1 0 0 0 0 0>"),
  solo, bass, kick, snare, ride, toms, percussion, rhythm, organ
)
const makeItYours = stack(
  crash.mask("<1 0 0>"),
  kick, snare, ride, toms, percussion,
  up(stack(bass, rhythm, organ, lead))
)
const stillHere   = up(stack(organ, bass.gain(.6), shaker.gain(.1)))

arrange(
  [3, coldOpen],
  [3, reveal],
  [3, liquidGlass],
  [3, search],
  [3, material],
  [6, montage],
  [6, performance],
  [3, makeItYours],
  [1.5, stillHere],
  [1.5, endCard],
)
