import { getCollection } from "astro:content";

export const UPDATES_PER_PAGE = 10;

export async function getSortedUpdates() {
  const updates = await getCollection("updates");

  return updates.sort((a, b) => {
    const dateDifference =
      b.data.published.getTime() -
      a.data.published.getTime();

    return dateDifference || a.id.localeCompare(b.id);
  });
}

export function getUpdateUrl(id: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return `${base}updates/${id.replace(/\.(md|mdx)$/, "")}/`;
}

export function getUpdatesPageUrl(page: number): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return page <= 1
    ? `${base}updates/`
    : `${base}updates/page/${page}/`;
}