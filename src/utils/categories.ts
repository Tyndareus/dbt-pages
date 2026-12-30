export interface CategoryEntry {
	id: string;
	title: string;
	description: string;
	href: string;
  icon?: string;
  categories?: string[];
}

export interface CategoryNode {
	name: string;
	path: string;
	entries: CategoryEntry[];
	children: CategoryNode[];	
}

export function formatCategoryName(value: string) : string  {
	return value.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export function buildCategoryTree(entries: CategoryEntry[]): CategoryNode {
  const root: CategoryNode = {
    name: "Root",
    path: "",
    entries: [],
    children: []
  };

  for(const entry of entries) {
    if(!entry.categories?.length) {
      root.entries.push(entry);
      continue;
    }

    const categories = [ ... new Set(entry.categories) ];

    for (const categoryPath of categories) {
      const segments = categoryPath.split("/").map(segment => segment.trim()).filter(Boolean);

      if(segments.length === 0) {
        root.entries.push(entry);
        continue;
      }

      let current = root;

      for(const segment of segments) {
        const path = current.path
          ? `${current.path}/${segment}`
          : segment;

        let child = current.children.find(node => node.path === path);
        if(!child) {
          child = {
            name: formatCategoryName(segment),
            path,
            entries: [],
            children: []
          };

          current.children.push(child);
        }

        current = child;
      }

      current.entries.push(entry);
    }
  }

  function sortNode(node: CategoryNode) {
    node.entries.sort((a, b) =>
      a.title.localeCompare(b.title)
    );

    node.children.sort((a, b) => {
      const aGeneral = a.name.toLowerCase() === "general";
      const bGeneral = b.name.toLowerCase() === "general";

      if(aGeneral !== bGeneral) {
        return aGeneral ? -1 : 1;
      }

      return a.name.localeCompare(b.name);
    })

    node.children.forEach(sortNode);
  }

  sortNode(root);

  return root;
}