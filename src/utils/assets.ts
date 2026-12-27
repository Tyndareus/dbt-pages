export function resolveAssetPath(path?: string): string | undefined {
	if(!path) return undefined;

	if(/^https?:\/\//i.test(path)) {
		return path;
	}

	const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
	return `${base}${path.replace(/^\/+/, "")}`;
}