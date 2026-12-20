// Nitrofonk: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Hard-hitting synth funk / electro-funk: everything hangs off a
// low, rolling two-bar synth bass line in E dorian (long, connected notes under a
// warm filter), with punchy synth brass, clav stabs, an electric piano, a tenor sax
// joined by an alto in the drop
// and a tight four-on-the-floor funk kit with ghost-note snares.
//
// Harmony: Em9 to A9 vamp (i to IV in dorian). The drop moves up a whole
// step (F#m9 to B9). The end card resolves C, D, E.
//
// 120 BPM, 4/4. One cycle = one bar = 2 s. Every pattern fills 16 sixteenths per bar,
// and every section is a 4- or 8-bar phrase. 44 bars = 1:28.
//   0:00 cold open      4 bars   the bass hook alone, filter opening
//   0:08 reveal         4 bars   crash on "Jellify 2.0", kick, brass stabs
//   0:16 Liquid Glass   4 bars   + electric piano and hats
//   0:24 native Search  4 bars   + clap, snare and ghost notes, open hats: full groove
//   0:32 Material 3     4 bars   stabs switch to a square "clav"
//   0:40 montage        8 bars   the tenor sax answers the bass; bar 8: break + riser
//   0:56 performance    8 bars   the drop: up a whole step, a call and response each bar: alto + tenor, then bari + tenor
//   1:12 make it yours  4 bars   home key, everything in, the tenor on its own again
//   1:20 outro          4 bars   bars 1-2 drums out (still here), bars 3-4 C, D, E (end card)

setcpm(120 / 4)

// ---- harmony -------------------------------------------------------------
const prog = "<Em9 A9>"

// ---- the bass line (two bars) --------------------------------------------------
// Six held notes a bar instead of quick octave pops: it still syncopates, but rolls
// instead of poking
const hook = note(`<
  [e2@3 ~ e2@2 g2@2 a2@3 ~ b2@2 d3@2]
  [a2@3 ~ a2@2 c#3@2 d3@3 ~ e3@2 g2@2]
>`)

// A soft attack, a dark filter and only a touch of grit
const bass = hook
  .s("sawtooth").lpf(850).attack(.012).decay(.2).sustain(.75).release(.12)
  .shape(.12).gain(.6)

// The sub sits an octave below for weight
const bassSub = hook.add(note(-12)).s("sine").attack(.01).sustain(.9).release(.12).gain(.4)

const bassIntro = bass.lpf(saw.range(250, 850).slow(4))

// ---- keys ---------------------------------------------------------------------
// synth brass: short, punchy, on the off-16ths
const stabs = stack(
  chord(prog).voicing().struct("x ~ ~ x ~ ~ x ~ ~ ~ x ~ x ~ ~ ~")
    .s("sawtooth").attack(.01).decay(.18).sustain(.15).lpf(2800)
    .gain(.32).room(.3),
  chord(prog).voicing().struct("x ~ ~ x ~ ~ x ~ ~ ~ x ~ x ~ ~ ~")
    .s("supersaw").decay(.1).sustain(0).lpf(4000).gain(.2)
)

const clav = chord(prog).voicing()
  .struct("~ x ~ x x ~ ~ x ~ x ~ ~ x ~ x ~")
  .s("square").decay(.08).sustain(0).lpf(2400)
  .gain(.22)

const keys = chord(prog).voicing()
  .struct("x ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ ~ ~")
  .s("gm_epiano1").gain(.45).room(.5)

// ---- saxes ----------------------------------------------------------------------
// To get away from the "MIDI horn" sound, every sax is two sample sets played
// together: the warmer GeneralUser set, plus the JCLive set a hair sharp and a few
// milliseconds late, like a second player. Each note scoops up into pitch, has a slow
// vibrato and slightly uneven dynamics, and the brittle top end is filtered off
// (sax names go in single quotes: Strudel reads double-quoted strings as patterns)
const saxFonts = { gm_alto_sax: 3, gm_tenor_sax: 3, gm_baritone_sax: 4 }
const sax = (line, name, level) => stack(
  line.s(name).n(saxFonts[name]).velocity(perlin.range(.8, 1)),
  line.s(name).n(0).add(note(.12)).late(.006).velocity(.45)
).gain(level).penv(.5).pattack(.04).vib(5.5).vibmod(.12)
  .release(.2).lpf(3800).room(.35)

// three notes a bar, held, starting on beat 2 so the bass hook has the downbeat
const leadLine = note(`<
  [~ ~ ~ ~ b4 d5 e5@6 ~ ~ ~ ~]
  [~ ~ ~ ~ a5@2 g5@2 e5@6 ~ ~]
>`)

// The tenor plays it on its own in the montage and "make it yours"
const tenor = sax(leadLine.add(note(-12)), 'gm_tenor_sax', .65)

// The performance is a call and response inside every bar. Beats 1-2: the alto
// calls with the tenor an octave under it. Beats 3-4: the bari answers low with the
// tenor an octave over it, pushing in on the "a" of 2, walking up, then home to E
const callLine = note(`<
  [b4 d5 ~ e5@3 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~]
  [d5 e5 ~ a5@2 g5 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~]
>`)
const response = note(`<
  [~ ~ ~ ~ ~ ~ ~ e2 ~ g2 ~ a2 b2@4]
  [~ ~ ~ ~ ~ ~ ~ g2 ~ e2 ~ d2 e2@4]
>`)
const callAndResponse = stack(
  sax(callLine, 'gm_alto_sax', .7),
  sax(callLine.add(note(-12)), 'gm_tenor_sax', .4),
  sax(response, 'gm_baritone_sax', .75).penv(.7).pattack(.05),
  sax(response.add(note(12)), 'gm_tenor_sax', .45)
)

// the drop: melodic parts up a whole step
const up = (p) => p.add(note(2))

// end card: C, D, E
const cadence = chord("<[C^9 D9] E>").voicing()
  .s("supersaw").attack(.02).release(2).lpf(3500).gain(.4).room(.8)
const cadenceBass = note("<[c2 d2] e2>").s("sawtooth").lpf(800).sustain(.8).gain(.55)

// ---- drums -------------------------------------------------------------------
const kick   = stack(
  s("bd*4").bank("RolandTR909").gain(.95),
  s("bd*4").bank("LinnDrum").gain(.5)
)
const clap   = stack(
  s("~ cp ~ cp").bank("RolandTR909").gain(.6).room(.3),
  s("~ sd ~ sd").bank("LinnDrum").gain(.7),
  // ghost notes
  s("~ sd ~ ~ ~ ~ ~ sd ~ sd ~ ~ ~ ~ ~ sd").bank("LinnDrum").gain(.12)
)
const hats   = s("hh*16").bank("RolandTR909").gain("[.12 .2 .3 .2]*4")
const openHh = s("[~ oh]*4").bank("RolandTR909").gain(.28)
const shaker = s("[~ hh]*8").bank("RolandTR808").gain(.2)
const roll   = s("cp*16").bank("RolandTR909").gain(saw.range(.15, .8))
const crash  = s("<[cr, bd] ~ ~ ~>").bank("RolandTR909").gain(.9).room(.8)
const riser  = s("white").lpf(saw.range(300, 12000)).gain(saw.range(0, .35))

// ---- sections --------------------------------------------------------------
const coldOpen    = stack(bassIntro, bassSub)
const reveal      = stack(crash, bass, bassSub, stabs, kick)
const liquidGlass = stack(bass, bassSub, stabs, keys, kick, hats)
const search      = stack(bass, bassSub, stabs, keys, kick, clap, hats, openHh)
const material    = stack(bass, bassSub, clav, keys, kick, clap, hats, openHh, shaker)
const montage     = stack(
  bass, bassSub, stabs, keys, tenor, hats,
  kick.mask("<1 1 1 1 1 1 1 0>"),
  clap.mask("<1 1 1 1 1 1 1 0>"),
  openHh.mask("<1 1 1 1 1 1 1 0>"),
  roll.mask("<0 0 0 0 0 0 0 1>"),
  riser.mask("<0 0 0 0 0 0 0 1>")
)
const drop        = stack(
  crash.mask("<1 0 0 0 0 0 0 0>"),
  up(stack(bass, bassSub, stabs, keys, callAndResponse)),
  kick, clap, hats, openHh, shaker
)
const makeItYours = stack(bass, bassSub, stabs, clav, keys, tenor, kick, clap, hats, openHh, shaker)
const stillHere   = stack(bass, bassSub, keys)
const endHits     = s("<[[cr, bd] [cr, bd]] [cr, bd]>").bank("RolandTR909").gain(.9).room(.8)
const endCard     = stack(endHits, cadence, cadenceBass, kick.mask("<1 0>"), clap.mask("<1 0>"))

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
