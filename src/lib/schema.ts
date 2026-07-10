import { profile, site } from '../data/site';
import { absoluteUrl } from './seo';

export function websiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${site.url}/#person`,
				name: site.name,
				url: site.url,
				image: absoluteUrl(site.image),
				email: site.email,
				description: profile.shortBio,
				knowsAbout: profile.knowsAbout,
				sameAs: site.socials.map((item) => item.href),
			},
			{
				'@type': 'WebSite',
				'@id': `${site.url}/#website`,
				url: site.url,
				name: site.name,
				description: site.description,
				inLanguage: site.locale,
				publisher: { '@id': `${site.url}/#person` },
			},
		],
	};
}

export function profilePageSchema(path = '/profile/') {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${absoluteUrl(path)}#profile`,
		url: absoluteUrl(path),
		name: `About ${site.name}`,
		inLanguage: site.locale,
		mainEntity: { '@id': `${site.url}/#person` },
	};
}

export function articleSchema(entry: {
	id: string;
	data: { title: string; description: string; publishDate: Date; updatedDate?: Date; tags?: string[] };
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: entry.data.title,
		description: entry.data.description,
		datePublished: entry.data.publishDate.toISOString(),
		dateModified: (entry.data.updatedDate ?? entry.data.publishDate).toISOString(),
		keywords: entry.data.tags,
		url: absoluteUrl(`/writing/${entry.id}/`),
		author: { '@id': `${site.url}/#person` },
		publisher: { '@id': `${site.url}/#person` },
	};
}

export function projectSchema(entry: {
	id: string;
	data: { title: string; description: string; date: Date; role: string; stack?: string[] };
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: entry.data.title,
		description: entry.data.description,
		dateCreated: entry.data.date.toISOString(),
		url: absoluteUrl(`/work/${entry.id}/`),
		creator: { '@id': `${site.url}/#person` },
		keywords: entry.data.stack,
		contributor: {
			'@type': 'Person',
			name: site.name,
			roleName: entry.data.role,
		},
	};
}
