export interface CategoryEntry {
	id: string;
	title: string;
	description: string;
	href: string;
  icon?: string;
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

  for (const entry of entries) {
    const segments = entry.id.split("/");
    const categories = segments.slice(0, -1);

    let current = root;

    for (const category of categories) {
      let child = current.children.find(
        node => node.path.split("/").at(-1) === category
      );

      if (!child) {
        const path = current.path ? `${current.path}/${category}` : category;

        child = {
          name: formatCategoryName(category),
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