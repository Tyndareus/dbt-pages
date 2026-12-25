import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const community = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

const forms = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

const items = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

const quests = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

const skills = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

export const collections = {
  community, forms, guides, items, quests, skills
};