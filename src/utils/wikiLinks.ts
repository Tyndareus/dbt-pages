import { getCollection, type CollectionKey } from "astro:content";

export interface WikiLink {
	title: string;
	collection: string;
	href: string;
}

export interface WikiLinkResolver {
	resolver(value: string, collection?: string): string | undefined;
}

const fieldCollections: Record<string, string> = {
	trait: "traits",
    traits: "traits",

    form: "forms",
    forms: "forms",
    transformation: "forms",
    transformations: "forms",
    "required form": "forms",
    "required forms": "forms",
    "previous form": "forms",

    skill: "skills",
    skills: "skills",
    "required skill": "skills",
    "required skills": "skills",

    item: "items",
    items: "items",
    "required item": "items",
    "required items": "items",

    quest: "quests",
    quests: "quests",
    "required quest": "quests",
    "required quests": "quests"
};

function normalize(value: string) : string {
	return value.trim().toLocaleLowerCase();
}

export function getFieldCollection(label: string): string | undefined {
	return fieldCollections[normalize(label)];
}

let resolverPromise : Promise<WikiLinkResolver> | undefined;

export async function createWikiLinkResolver(): Promise<WikiLinkResolver> {
	return resolverPromise ??= buildWikiLinkResolver();
}

async function buildWikiLinkResolver() : Promise<WikiLinkResolver> {
	const collections: CollectionKey[] = [
		"forms",
		"skills",
		"items",
		"traits",
		"quests"
	];

	const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

	const entries = await Promise.all(
		collections.map(async collection => {
			const documents = await getCollection(collection);

			return documents.map(document => ({
				title: document.data.title,
				collection,
				href: `${base}${collection}/${document.id.replace(/\.(md|mdx)$/, "")}/`
			}));
		})
	);

	const links = entries.flat();

	return {
		resolve(value, collection) {
			const matches = links.filter(link => 
				normalize(link.title) === normalize(value) &&
				(!collection || link.collection === collection));

			return matches.length === 1 ? matches[0].href : undefined;
		}
	}
}