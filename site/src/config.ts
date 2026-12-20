import {
	mdiButterflyOutline,
	mdiGithub,
	mdiLinkedin,
	mdiMastodon,
	mdiMusic,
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
