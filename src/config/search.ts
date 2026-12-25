import type { CollectionKey } from "astro:content";

interface SearchCollection {
  collection: CollectionKey;
  path: string;
  category: string;
}

export const searchCollections: SearchCollection[] = [
  {
    collection: "community",
    path: "community",
    category: "Community"
  },	
  {
    collection: "forms",
    path: "forms",
    category: "Transformations"
  },
  {
    collection: "items",
    path: "items",
    category: "Items"
  },
  {
    collection: "quests",
    path: "quests",
    category: "Quests"
  },
  {
    collection: "skills",
    path: "skills",
    category: "Skills"
  }
]