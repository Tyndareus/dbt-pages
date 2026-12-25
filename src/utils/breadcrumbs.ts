export interface Breadcrumb {
	label: string;
	href?: string;
}

export function createBreadcrumbs(
	section: string,
	slug: string,
	title: string
): Breadcrumb[] {
	const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
	const breadcrumbs: Breadcrumb[] = [
		{ label: "Home", href: base },
		{
			label: section.charAt(0).toUpperCase() + section.slice(1),
			href: `${base}${section}/`
		}
	];

	const segments = slug.split("/");

	for(let i = 0; i < segments.length - 1; i++) {
		const segment = segments[i];
		breadcrumbs.push({
			label: segment.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
			href: `${base}${section}/${segments.slice(0, i + 1).join("/")}/`
		});
	}

	breadcrumbs.push({ label: title });
	return breadcrumbs;
}