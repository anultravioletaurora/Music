/**
 * Strudel's audio engine, loaded on the first press of play: browsers only let a page start audio after a click,
 * and the engine plus its sample maps are heavy enough that nobody should download them just to read a page.
 *
 * This sets up what @strudel/web's initStrudel does, from Strudel's own packages: @strudel/web ships a bundle with
 * its own copy of the audio engine, so the soundfonts would play through a second engine that never starts
 */

// The same sound libraries strudel.cc loads, so a score sounds here the way it did in the REPL
const DOUGH = 'https://raw.githubusercontent.com/felixroos/dough-samples/main'

export interface Repl {
	evaluate: (code: string, autostart?: boolean) => Promise<unknown>
	setPattern: (pattern: unknown, autostart?: boolean) => Promise<unknown>
	scheduler: { now: () => number; stop: () => void; cps: number }
}

let engine: Promise<Repl> | undefined

export function loadEngine(): Promise<Repl> {
	engine ??= (async () => {
		const [core, mini, tonal, webaudio, { transpiler }, { registerSoundfonts }] =
			await Promise.all([
				import('@strudel/core'),
				import('@strudel/mini'),
				import('@strudel/tonal'),
				import('@strudel/webaudio'),
				import('@strudel/transpiler'),
				import('@strudel/soundfonts'),
			])
		/**
		 * The REPL has to get its own audio context before anything else asks for one: in Strudel 1.4, webaudioRepl
		 * closes the current context before setting the one it's given, which closes it outright when they're the same
		 */
		const context = new AudioContext()
		const repl = webaudio.webaudioRepl({
			transpiler,
			audioContext: context,
		}) as Repl
		// This runs inside the click on play, so the browser lets audio start right away
		await context.resume()
		await webaudio.initAudio()
		// Scores are written for the REPL, so they expect every function to be in scope and every string to be mini-notation
		await core.evalScope(core, mini, tonal, webaudio)
		mini.miniAllStrings()
		await Promise.all([
			webaudio.registerSynthSounds(),
			registerSoundfonts(),
			webaudio.samples(`${DOUGH}/tidal-drum-machines.json`),
			webaudio.samples(`${DOUGH}/piano.json`),
			webaudio.samples('github:tidalcycles/dirt-samples'),
		])
		// Both sets have a "sax", and the last one loaded wins: strudel.cc plays this one, a real tenor recorded note by note
		await webaudio.samples(`${DOUGH}/vcsl.json`)
		return repl
	})()
	// Let a failed load be retried on the next press
	engine.catch(() => (engine = undefined))
	return engine
}
