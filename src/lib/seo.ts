import { site } from '../data/site';

type PageMeta = {
	title?: string;
	description?: string;
	path?: string;
	image?: string;
	type?: 'website' | 'article';
};

export function absoluteUrl(path = '/') {
	return new URL(path, site.url).toString();
}

export function getMeta(meta: PageMeta = {}) {
	const title = meta.title ? `${meta.title} | ${site.name}` : site.title;
	const description = meta.description ?? site.description;
	const canonical = absoluteUrl(meta.path ?? '/');
	const image = absoluteUrl(meta.image ?? site.image);

	return {
		title,
		description,
		canonical,
		image,
		type: meta.type ?? 'website',
	};
}
