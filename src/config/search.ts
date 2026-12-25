import type { CollectionKey} from "astro:content";

interface SearchCollection {
  collection: CollectionKey;
  path: string;
  category: string;
}

export const searchCollections: SearchCollection{} [
  {
    collection: "Community",
    path: "community",
    category: "Community"
  },	
  {
    collection: "Forms",
    path: "forms",
    category: "Transformations"
  },
  {
    collection: "Items",
    path: "items",
    category: "Items"
  },
  {
    collection: "Quests",
    path: "quests",
    category: "Quests"
  },
  {
    collection: "Skills",
    path: "skills",
    category: "Skills"
  },
]