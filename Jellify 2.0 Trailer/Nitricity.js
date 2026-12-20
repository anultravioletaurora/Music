// Nitricity: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Late 90s / early 00s europop: a four-on-the-floor kick, a pumping
// offbeat octave bass, supersaw chord stabs, syncopated piano and a bright vibraphone
// lead. Everything hangs off one simple arpeggio that keeps the same shape on every
// chord, so it sticks after a single listen.
//
// Harmony: a four-chord loop in F minor, one chord a bar: Fm9, Cm7, Db^7, Eb6
// (i, v, VI, VII). "Make it yours" is the big key change, up a whole step to G minor,
// and the end card settles gently into the major there: Eb, F, G.
//
// 120 BPM, 4/4. One cycle = one bar = 2 s, the same grid as Nitrofonk, so every
// section lands on the trailer's cuts. 44 bars = 1:28.
//   0:00 cold open      4 bars   the arpeggio alone, filtered, opening up
//   0:08 reveal         4 bars   crash on "Jellify 2.0", the kick and the pumping bass
//   0:16 Liquid Glass   4 bars   + supersaw pad and hats under the vibraphone
//   0:24 native Search  4 bars   + clap, open hats and syncopated piano: the arpeggio rests
//   0:32 Material 3     4 bars   the piano switches to supersaw stabs, the arpeggio returns
//   0:40 montage        8 bars   everything together; bar 8: break + riser
//   0:56 performance    8 bars   the drop: the vibraphone doubled an octave up, stabs and piano
//   1:12 make it yours  4 bars   the key change: up a whole step, everything in
//   1:20 outro          4 bars   no drums: bars 1-2 the vibraphone softens, bars 3-4 soft Eb, F, G (end card)

setcpm(120 / 4)

// ---- harmony -------------------------------------------------------------
const prog = "<Fm9 Cm7 Db^7 Eb6>"

// the key change: melodic parts up a whole step
const up = (p) => p.add(note(2))

// ---- the arpeggio -------------------------------------------------------------
// Eight notes a bar, the same shape on every chord: up, back, a leap, and home
const arpLine = n("0 2 4 2 6 4 2 4").chord(prog).voicing()

// A vibraphone carries it, with a quiet square pluck underneath for definition
const vibes = arpLine.s("gm_vibraphone").gain(.6)
  .delay(.2).delaytime(.375).delayfeedback(.25).room(.35)

const pluck = arpLine.s("square").lpf(2600).attack(.002).decay(.12).sustain(0)
  .gain(.1)

const vibesHigh = arpLine.add(note(12)).s("gm_vibraphone").gain(.3).room(.5)

const arp = stack(vibes, pluck)

// ---- bass: offbeat octaves, the pump under every bar ------------------------------
const bassLine = note(`<
  [~ f1 ~ f2 ~ f1 ~ f2]
  [~ c2 ~ c3 ~ c2 ~ c3]
  [~ db1 ~ db2 ~ db1 ~ db2]
  [~ eb1 ~ eb2 ~ eb1 ~ eb2]
>`)

const bass = stack(
  bassLine.s("sawtooth").lpf(1100).attack(.005).decay(.14).sustain(.25).release(.05).gain(.45),
  bassLine.s("sine").decay(.2).sustain(.3).gain(.35)
)

// ---- chords --------------------------------------------------------------------
const pad = chord(prog).voicing()
  .s("supersaw").attack(.15).release(.6).lpf(2400)
  .gain(.17).room(.6)

const stabs = chord(prog).voicing().struct("[~ x]*4")
  .s("supersaw").attack(.004).decay(.14).sustain(0).lpf(4200)
  .gain(.26).room(.3)

// Pushed off the beat: hits on 1, the "a" of 1, the "and" of 2, then anticipating 3 and 4
const piano = chord(prog).voicing().struct("x ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ x ~ ~")
  .s("piano").clip(2).gain(.5).room(.3)

// ---- drums ---------------------------------------------------------------------
const kick   = s("bd*4").bank("RolandTR909").gain(.95)
const clap   = s("~ cp ~ cp").bank("RolandTR909").gain(.55).room(.25)
const hats   = s("hh*16").bank("RolandTR909").gain("[.1 .16 .22 .16]*4")
const openHh = s("[~ oh]*4").bank("RolandTR909").gain(.26)
const roll   = s("cp*16").bank("RolandTR909").gain(saw.range(.15, .8))
const crash  = s("<[cr, bd] ~ ~ ~>").bank("RolandTR909").gain(.9).room(.8)
const riser  = s("white").lpf(saw.range(300, 12000)).gain(saw.range(0, .35))

// ---- end card: Eb, F, G (in the new key), soft and unhurried ----------------------------
const endChords = "<[Eb^7 F6] G^9>"
const cadence = stack(
  chord(endChords).voicing().s("supersaw").attack(.4).release(4).lpf(1600)
    .gain(.22).room(.9),
  chord(endChords).voicing().s("piano").gain(.32).room(.8)
)
const cadenceBass = note("<[eb2 f2] g1>").s("sine").attack(.1).release(2).gain(.35)
// The last chord rolls up gently on the vibraphone
const endRoll = n("<~ [0 1 2 3 4 ~ ~ ~]>").chord(endChords).voicing()
  .s("gm_vibraphone").gain(.35).room(.8)

// ---- sections --------------------------------------------------------------
const coldOpen    = stack(
  vibes.lpf(saw.range(500, 3200).slow(4)),
  pad.gain(.1),
  riser.mask("<0 0 0 1>")
)
const reveal      = stack(crash, kick, bass, arp)
const liquidGlass = stack(kick, bass, pad, arp, hats)
const search      = stack(kick, clap, hats, openHh, bass, pad, piano)
const material    = stack(kick, clap, hats, openHh, bass, pad, stabs, arp)
const montage     = stack(
  bass, pad, stabs, piano, arp, hats,
  kick.mask("<1 1 1 1 1 1 1 0>"),
  clap.mask("<1 1 1 1 1 1 1 0>"),
  openHh.mask("<1 1 1 1 1 1 1 0>"),
  roll.mask("<0 0 0 0 0 0 0 1>"),
  riser.mask("<0 0 0 0 0 0 0 1>")
)
const drop        = stack(
  crash.mask("<1 0 0 0 0 0 0 0>"),
  kick, clap, hats, openHh,
  bass, pad, stabs, piano, arp, vibesHigh
)
const makeItYours = stack(
  crash.mask("<1 0 0 0>"),
  kick, clap, hats, openHh,
  up(stack(bass, pad, stabs, piano, arp, vibesHigh))
)
// The vibraphone softens and the filter closes as the drums fall away
const stillHere   = up(stack(vibes.gain(.4).lpf(saw.range(3000, 900).slow(2)), pad.gain(.12)))
const endCard     = stack(cadence, cadenceBass, endRoll)

arrange(
  [4, coldOpen],
  [4, reveal],
  [4, liquidGlass],
  [4, search],
  [4, material],
  [8, montage],
  [8, drop],
  [4, makeItYours],
  [2, stillHere],
  [2, endCard],
)
