const base = import.meta.env.BASE_URL;

export function withBase(path = '/') {
	if (/^(https?:|mailto:|#)/.test(path)) {
		return path;
	}

	const normalizedBase = base.endsWith('/') ? base : `${base}/`;
	const cleanPath = path.replace(/^\/+/, '');

	return cleanPath ? `${normalizedBase}${cleanPath}` : normalizedBase;
}
