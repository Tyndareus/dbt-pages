import { defineCollection, z } from "astro:content";

const articleSchema = z.object({
    title: z.string(),  
    description: z.string(),
    author: z.string().optional(),
    published: z.date().optional(),
  });

const community = defineCollection({
  schema: articleSchema
});

const traits = defineCollection({
  schema: articleSchema
});

const forms = defineCollection({
  schema: articleSchema
});

const items = defineCollection({
  schema: articleSchema
});

const quests = defineCollection({
  schema: articleSchema
});

const skills = defineCollection({
  schema: articleSchema
});

export const collections = {
  community, traits, forms, items, quests, skills
};