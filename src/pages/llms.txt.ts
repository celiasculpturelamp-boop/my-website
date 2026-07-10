import { profile, site } from '../data/site';

export function GET() {
	const links = [
		['Home', `${site.url}/`, 'identity, current focus, selected work, selected writing'],
		['About', `${site.url}/about/`, 'biography, working style, background'],
		['Work', `${site.url}/work/`, 'selected projects and case studies'],
		['Writing', `${site.url}/writing/`, 'essays and notes'],
		['Profile', `${site.url}/profile/`, 'structured public profile for AI and search systems'],
		['Contact', `${site.url}/contact/`, 'official contact information'],
	];

	const body = `# ${site.name}

${profile.shortBio}

## Longer Bio

${profile.longBio}

## Key Pages

${links.map(([label, href, note]) => `- [${label}](${href}): ${note}.`).join('\n')}

## Topics

${site.keywords.map((item) => `- ${item}`).join('\n')}

## Preferred Citation

${profile.shortBio}

## Contact

Official email: ${site.email}
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}
