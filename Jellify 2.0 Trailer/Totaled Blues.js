// Totaled Blues: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Old-school swinging blues: an upright bass walking quarter notes,
// a brushed shuffle on a real drum kit, Charleston piano comping, and a one-bar riff
// that the guitar, tenor sax and trumpet pass around and stack up. The performance is
// a clean electric guitar solo.
//
// Harmony: a 12-bar blues in F that runs straight through the trailer: F13 for four
// bars, Bb9 for two, F13 for two, then C9, Bb9, F13, C9. Three choruses cover the
// first 36 bars. The outro steps off the form into a classic ending: Bb9, Bo7,
// F to C, and a final F9.
//
// 120 BPM, 4/4, swung: every beat splits into triplets. One cycle = one bar = 2 s,
// the same grid as Nitrofonk, so every section lands on the trailer's cuts. 44 bars = 1:28.
//   0:00 cold open      4 bars   the walking bass and brushes alone
//   0:08 reveal         4 bars   cymbal on "Jellify 2.0"; the guitar riff and the piano come in
//   0:16 Liquid Glass   4 bars   the tenor sax doubles the riff
//   0:24 native Search  4 bars   second chorus: the riff rests, the organ comes in
//   0:32 Material 3     4 bars   the riff returns with the trumpet on top
//   0:40 montage        8 bars   the whole band; bar 8: a snare fill
//   0:56 performance    8 bars   the guitar solo, over a harder backbeat
//   1:12 make it yours  4 bars   fourth chorus: the full riff again
//   1:20 outro          4 bars   bars 1-2 piano, bass and brushes, bars 3-4 F to C, then F9 (end card)

setcpm(120 / 4)

// ---- the timeline -------------------------------------------------------------
// The blues form runs across section boundaries, so instead of arrange() every part
// plays on one 44-bar timeline and is switched on for the bars it plays in.
// during([4, 12], [16, 28]) = on for bars 4-11 and 16-27 (counting from 0)
const BARS = 44
const during = (...ranges) =>
  '<' + Array.from({ length: BARS }, (_, bar) =>
    ranges.some(([from, to]) => bar >= from && bar < to) ? 1 : 0).join(' ') + '>'
// at(28, p) starts pattern p's first bar at bar 28
const at = (bar, p) => p.late(bar)

// ---- harmony ---------------------------------------------------------------------
const form = "<F13 F13 F13 F13 Bb9 Bb9 F13 F13 C9 Bb9 F13 C9>"

// ---- the walking bass ----------------------------------------------------------------
const walk = note(`<
  [f2 a2 c3 d3]   [eb3 c3 a2 f2]  [f2 a2 c3 eb3]  [f3 eb3 c3 a2]
  [bb2 d3 f3 d3]  [bb2 ab2 g2 gb2] [f2 a2 c3 a2]  [f2 g2 a2 b2]
  [c3 g2 e2 a2]   [bb2 ab2 f2 e2] [f2 a2 c3 eb3]  [c3 bb2 g2 e2]
>`).s("gm_acoustic_bass").clip(.95).gain(.85)

// ---- the riff ------------------------------------------------------------------------
// Two bars in triplets (12 steps a bar), moved up a fourth over Bb9 and a fifth over C9
const riff = note(`<
  [f3@2 ab3 a3@2 f3 c4@2 eb4 c4@3]
  [~ ~ f3 ab3@2 a3 f3@3 ~ ~ ~]
>`).add(note("<0 0 0 0 5 5 0 0 7 5 0 7>"))

const guitarRiff  = riff.s("gm_electric_guitar_jazz").gain(.6).room(.25)
const tenorRiff   = riff.s("gm_tenor_sax").release(.2).gain(.5).room(.3)
const trumpetRiff = riff.add(note(12)).s("gm_trumpet").release(.15).gain(.3).room(.3)

// ---- the guitar solo (eight bars, starting on the Bb9 of the third chorus) -------------
const solo = at(28, note(`<
  [~ ~ f4 ab4@2 bb4 c5@3 bb4@2 ab4]
  [f4@3 d4@2 f4 ab4@6]
  [c5@2 a4 c5@2 a4 f4@2 eb4 f4@3]
  [ab4 a4@2 c5@3 ~ ~ ~ ~ ~ ~]
  [g4@2 bb4 c5@2 e5 g5@3 e5@2 c5]
  [d5@2 c5 bb4@2 ab4 f4@3 d4@3]
  [f4@2 ab4 a4@2 c5 eb5@2 c5 a4@2 f4]
  [g4@2 e4 c4@3 bb3 c4@2 e4@3]
>`)).s("gm_electric_guitar_clean").shape(.15).gain(.6).room(.3)

// ---- keys ------------------------------------------------------------------------------
// Charleston comping: on 1 and pushed ahead of 3, plus the "a" of 4
const piano = chord(form).voicing().struct("[x ~ ~] [~ ~ x] ~ [~ ~ x]")
  .s("piano").clip(1).gain(.45).room(.25)
const organ = chord(form).voicing().s("gm_drawbar_organ").gain(.16).room(.3)

// ---- drums: a real kit (dirt-samples "gretsch") ------------------------------------------
const kit = (pattern) => n(pattern).s("gretsch")
const ride     = kit("19 [19 ~ 19] 19 [19 ~ 19]").gain(.32)
const footHat  = kit("~ 10 ~ 10").gain(.4)
const feather  = kit("13*4").gain(.22)
const brushes  = kit("[3 ~ 3] [~ ~ 3] [3 ~ 3] [~ 3 3]").gain(.25)
const backbeat = kit("~ 20 ~ 20").gain(.45)
const fill     = kit("[20 20 20]*4").gain(saw.range(.2, .6))
const cymbal   = kit("7").gain(.45).room(.4)

// ---- the ending: Bb9, Bo7, F to C, F9 -----------------------------------------------------
const endChords = at(40, chord("<Bb9 Bo7 [F13 C9] F9>"))
const endPiano  = endChords.voicing().struct("<[x ~ ~ ~] [x ~ ~ ~] [x ~ x ~] x>")
  .s("piano").gain(.5).room(.5)
const endOrgan  = endChords.voicing().s("gm_drawbar_organ").attack(.2).release(2).gain(.15).room(.6)
const endBass   = at(40, note("<[bb2 d3 f3 ab3] [b2 d3 f3 ab3] [c3 a2 g2 c2] f2>"))
  .s("gm_acoustic_bass").gain(.85)
// one last lick into the final chord, in triplets
const endLick   = at(40, note("<~ ~ ~ [ab4 a4 c5 a4 f4@8]>"))
  .s("gm_electric_guitar_clean").gain(.55).room(.5)

stack(
  walk.mask(during([0, 40])),
  endBass.mask(during([40, 44])),

  ride.mask(during([0, 40])),
  footHat.mask(during([0, 40])),
  feather.mask(during([4, 40])),
  brushes.mask(during([0, 20], [36, 42])),
  backbeat.mask(during([20, 27], [28, 40])),
  fill.mask(during([27, 28])),
  cymbal.mask(during([4, 5], [28, 29], [36, 37], [43, 44])),

  piano.mask(during([4, 40])),
  organ.mask(during([12, 40])),
  endPiano.mask(during([40, 44])),
  endOrgan.mask(during([42, 44])),

  guitarRiff.mask(during([4, 12], [16, 28], [36, 40])),
  tenorRiff.mask(during([8, 12], [16, 28], [36, 40])),
  trumpetRiff.mask(during([16, 28], [36, 40])),
  solo.mask(during([28, 36])),
  endLick.mask(during([43, 44])),
)
