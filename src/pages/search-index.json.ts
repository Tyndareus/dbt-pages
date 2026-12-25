import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

import { searchCollections} from "../config/search";

export const GET: APIRoute = async () => {
    const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

    const results = await Promise.all(
      searchCollections.map(async config => {
      const entries = await getCollection(config.collection);

      return entries.map(entry => {
        const data = entry.data as {
          title?: string;
          name?: string;
          description?: string;
          author?: string;
        };

        return {
          title: data.title ?? data.name ?? entry.id,
          description: data.description ?? "",
          author: data.author ?? "",
          category: config.category,
          url: `${base}${config.path}/${entry.id.replace(/\.md$/, "")}/`
        };
      });
    })
  );

  return new Response(JSON.stringify(results.flat()), {
    headers: {
      "Content-Type": "application/json"
    }
  });
};