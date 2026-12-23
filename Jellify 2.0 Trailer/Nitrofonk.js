// Nitrofonk: Jellify 2.0 trailer score (Strudel)
// Paste into https://strudel.cc and press Ctrl+Enter (Cmd+Enter on Mac).
//
// Original sketch. Hard-hitting synth funk / electro-funk: everything hangs off a
// low, syncopated two-bar synth bass line in E dorian (short sixteenth-note pushes with
// rests between them, playing off the kick), with punchy synth brass, clav stabs, an
// electric piano, a tenor sax joined by an alto in the drop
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
// Funk sixteenths: a solid hit on the downbeat, then pushes on the "a" and "e" with rests
// between them, so the gaps groove as much as the notes. It stays low, with no octave pops
const hook = note(`<
  [e2@2 ~ e2 ~ e2 g2@2 ~ a2 ~ a2 b2@2 d3 ~]
  [a2@2 ~ a2 ~ a2 c#3@2 ~ d3 ~ c#3 a2@2 g2 f#2]
>`)
  // accents on the downbeat and the longer notes, with quieter pickups in between
  .velocity("1 1 1 .7 1 .65 1 1 1 .85 1 .65 1 1 .85 .75")

// A quick attack, and a filter that snaps shut on every note so the rhythm speaks
const bass = hook
  .s("sawtooth").lpf(700).lpenv(1.3).lpattack(.003).lpdecay(.11).lpsustain(.25)
  .attack(.004).decay(.14).sustain(.6).release(.05).clip(.9)
  .shape(.15).gain(.78)

// The sub sits an octave below for weight
const bassSub = hook.add(note(-12)).s("sine").attack(.006).sustain(.85).release(.05).clip(.9).gain(.5)

const bassIntro = bass.lpf(saw.range(250, 700).slow(4))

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
// Every sax is a real tenor recorded note by note (VCSL, public domain). There's no alto or
// bari in the set, so those shift the tenor by the difference in size between the horns: up
// a fourth for the alto, down a fifth for the bari. Shifting the whole recording moves the
// body of the sound along with the pitch, so each one sounds like a smaller or bigger horn.
// The set names its notes an octave below where they sound, hence the extra 12.
// (sample names go in single quotes: Strudel reads double-quoted strings as patterns)
const horn = (line, size, level, name = 'sax') => line.add(note(-12 - size))
  .s(name).speed(2 ** (size / 12)).release(.12).gain(level).room(.3)
const ALTO = 5
const TENOR = 0
const BARI = -7

// three notes a bar, held, starting on beat 2 so the bass hook has the downbeat
const leadPickup = note(`<
  [~ ~ ~ ~ b3 d4 ~@6 ~ ~ ~ ~]
  [~ ~ ~ ~ a4@2 g4@2 ~@6 ~ ~]
>`)
const leadHold = note(`<
  [~ ~ ~ ~ ~ ~ e4@6 ~ ~ ~ ~]
  [~ ~ ~ ~ ~@2 ~@2 e4@6 ~ ~]
>`)

// The tenor plays it on its own in the montage and "make it yours". The held notes use
// the takes played with vibrato, skipping the first breath so they still land on time
const tenor = stack(
  horn(leadPickup, TENOR, 1.3),
  horn(leadHold, TENOR, 1.55, 'sax_vib').begin(.006)
)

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
  horn(callLine, ALTO, 1.4),
  horn(callLine.add(note(-12)), TENOR, .75),
  horn(response, BARI, 1.45),
  horn(response.add(note(12)), TENOR, .75)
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
// The sax recordings are big, so the cold open plays every sax line silently: they're
// loaded by the time the first one is heard
const warmUp      = stack(tenor, up(callAndResponse)).gain(0)
const coldOpen    = stack(bassIntro, bassSub, warmUp)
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
