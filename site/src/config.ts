import {
	mdiButterflyOutline,
	mdiGithub,
	mdiGuitarAcoustic,
	mdiGuitarElectric,
	mdiLinkedin,
	mdiMastodon,
	mdiMusic,
	mdiPeace,
	mdiPiano,
} from '@mdi/js'

export const SITE_NAME = 'Violet Caulfield'
export const SITE_TITLE = `Music - ${SITE_NAME}`
export const SITE_DESCRIPTION =
	'Scores and sketches, written in Strudel and playable right in the browser.'
export const BLOG_URL = 'https://violetcaulfield.com'

export interface Link {
	label: string
	icon?: string
	href: string
}

// Music sits alongside the blog's own pages, which link back to violetcaulfield.com
export const navLinks: Link[] = [
	{ label: 'Blog', href: `${BLOG_URL}/blog` },
	{ label: 'Contact', href: `${BLOG_URL}/contact` },
	{ label: 'Music', href: '/' },
]

export const socialLinks: Link[] = [
	{
		label: 'GitHub',
		icon: mdiGithub,
		href: 'https://github.com/anultravioletaurora',
	},
	{
		label: 'LinkedIn',
		icon: mdiLinkedin,
		href: 'https://www.linkedin.com/in/violet-caulfield-0a422b132',
	},
	{
		label: 'Bluesky',
		icon: mdiButterflyOutline,
		href: 'https://bsky.app/profile/violexene.bsky.social',
	},
	{
		label: 'Mastodon',
		icon: mdiMastodon,
		href: 'https://mastodon.social/@violexene',
	},
]

// Same icon the blog's header uses to link here, between GitHub and LinkedIn
export const musicLink: Link = { label: 'Music', icon: mdiMusic, href: '/' }

/**
 * Icons for the score cards, by score slug; a score without one gets a play button. Material Design Icons has no
 * drum, so Nitricity's is drawn here in the same filled 24x24 style: a snare with two crossed sticks over it
 */
const mdiStyleDrum =
	'M3 10a9 3 0 1 0 18 0a9 3 0 1 0-18 0zm1.6 0a7.4 1.9 0 1 1 14.8 0a7.4 1.9 0 1 1-14.8 0z' +
	'M3 10v7a9 3 0 0 0 18 0v-7a9 3 0 0 1-18 0z' +
	'M3.6 2.1l1-1.1l5.9 5.2l-1 1.1z' +
	'M20.4 2.1l-1-1.1l-5.9 5.2l1 1.1z'

export const scoreIcons: Record<string, string> = {
	nitrofonk: mdiPiano,
	nitricity: mdiStyleDrum,
	'totaled-blues': mdiGuitarElectric,
	nitrograss: mdiGuitarAcoustic,
	nitrous: mdiPeace,
}
