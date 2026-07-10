import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

const checks = [
	{
		file: 'dist/index.html',
		includes: ['Celia Chen', 'AI 时代的个人表达', 'Selected work', 'Writing'],
	},
	{
		file: 'dist/profile/index.html',
		includes: ['Celia Chen', '标准简介', '关键词', 'application/ld+json'],
	},
	{
		file: 'dist/llms.txt',
		includes: ['# Celia Chen', 'Preferred Citation', 'Official email'],
	},
	{
		file: 'dist/robots.txt',
		includes: ['User-agent: *', 'Sitemap:'],
	},
];

for (const check of checks) {
	const path = join(root, check.file);
	if (!existsSync(path)) {
		throw new Error(`Missing expected build output: ${check.file}`);
	}

	const content = readFileSync(path, 'utf8');
	for (const needle of check.includes) {
		if (!content.includes(needle)) {
			throw new Error(`Expected ${check.file} to include: ${needle}`);
		}
	}
}

console.log('Static output verification passed.');
