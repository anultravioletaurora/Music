import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Scores live next to this site in the Music repo: each top-level folder is a project,
 * and each Strudel `.js` file in it is a score. They're read at build time, so adding a file is all it takes
 */
const REPO_ROOT = resolve(process.cwd(), '..')
const IGNORED = new Set(['site', 'node_modules'])

export interface Section {
	name: string
	// When the section starts, as written in the score's header, e.g. "0:40"
	time: string
	bars: number
	// Bars before this section; one bar is one Strudel cycle
	start: number
	note: string
}

export interface Score {
	slug: string
	title: string
	file: string
	code: string
	summary: string
	// Header comment paragraphs; a line in a paragraph that starts with "- " is a bullet
	notes: string[][]
	sections: Section[]
	// Total length in bars, when the header lists the sections
	bars: number
	// Total length in seconds, when the header has times for the sections
	seconds?: number
}

export interface Project {
	slug: string
	name: string
	scores: Score[]
}

export const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')

const toSeconds = (time: string) => {
	const [minutes, seconds] = time.split(':').map(Number)
	return minutes * 60 + seconds
}

// Matches a section line in a header, e.g. "  0:40 montage        8 bars   the vowel lead answers the bass"
const SECTION = /^\s+(\d+:\d{2})\s+(.+?)\s{2,}(\d+) bars?\s{2,}(.*)$/

// Lines that only make sense in the Strudel REPL
const REPL_ONLY = /^(Paste into|Original sketch\.?$)/

function parseHeader(code: string) {
	const lines: string[] = []
	for (const line of code.split('\n')) {
		if (!line.startsWith('//')) break
		lines.push(line.replace(/^\/\/ ?/, ''))
	}

	const paragraphs: string[][] = [[]]
	const sections: Section[] = []
	for (const line of lines) {
		const section = line.match(SECTION)
		if (section) {
			const [, time, name, bars, note] = section
			const previous = sections.at(-1)
			sections.push({
				time,
				name: name.trim(),
				bars: Number(bars),
				start: previous ? previous.start + previous.bars : 0,
				note: note.trim(),
			})
		} else if (!line.trim()) {
			paragraphs.push([])
		} else if (!REPL_ONLY.test(line)) {
			const paragraph = paragraphs.at(-1)!
			const text = line.replace(/^Original sketch\.\s*/, '').trim()
			// Wrapped lines join the line above; bullets start their own
			if (paragraph.length && !text.startsWith('- ')) {
				paragraph[paragraph.length - 1] += ` ${text}`
			} else {
				paragraph.push(text)
			}
		}
	}

	// The first line is the score's own title, e.g. "Jellify 2.0 trailer: score sketch (Strudel)", which the page already shows
	const notes = paragraphs.filter((paragraph) => paragraph.length).slice(1)
	// The timing line above the sections ("120 BPM, 4/4. One cycle = ...") reads oddly on its own, so it's left out
	const prose = notes.filter((paragraph) => !/^\d+ BPM/.test(paragraph[0]))

	const last = sections.at(-1)
	const bars = last ? last.start + last.bars : 0
	let seconds: number | undefined
	if (last && sections.length > 1) {
		const perBar = toSeconds(sections[1].time) / sections[0].bars
		seconds = Math.round(bars * perBar)
	}

	return { notes: prose, sections, bars, seconds }
}

function readScore(dir: string, file: string): Score {
	const code = readFileSync(join(dir, file), 'utf8')
	const name = file.replace(/\.js$/, '')
	// "2.0 Trailer Score (Synth Funk)" is titled "Synth Funk"; a file with no version in brackets keeps its name
	const title = name.match(/\(([^)]+)\)$/)?.[1] ?? name
	const header = parseHeader(code)
	const firstSentence = header.notes[0]?.[0]?.match(/^.+?\.(\s|$)/)?.[0]

	return {
		slug: slugify(title),
		title,
		file,
		code,
		summary: (firstSentence ?? header.notes[0]?.[0] ?? '').trim(),
		...header,
	}
}

export function getProjects(): Project[] {
	return readdirSync(REPO_ROOT)
		.filter(
			(entry) =>
				!entry.startsWith('.') &&
				!IGNORED.has(entry) &&
				statSync(join(REPO_ROOT, entry)).isDirectory(),
		)
		.map((name) => {
			const dir = join(REPO_ROOT, name)
			const scores = readdirSync(dir)
				.filter((file) => file.endsWith('.js'))
				.sort((a, b) => a.localeCompare(b))
				.map((file) => readScore(dir, file))
			return { slug: slugify(name), name, scores }
		})
		.filter((project) => project.scores.length)
		.sort((a, b) => a.name.localeCompare(b.name))
}

export const formatTime = (seconds: number) =>
	`${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
