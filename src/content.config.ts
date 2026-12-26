import { defineCollection, z } from "astro:content";

const infoboxFieldSchema = z.object({
  label: z.string(),
  value: z.union([
    z.string(),
    z.number(),
    z.boolean()
  ])
});

const infoboxSectionSchema = z.object({
  title: z.string(),
  fields: z.array(infoboxFieldSchema)
});

const infoboxSchema = z.object({
  image: z.string().optional(),
  caption: z.string().optional(),

  fields: z.array(infoboxFieldSchema).optional(),
  sections: z.array(infoboxSectionSchema).optional()
})

const articleSchema = z.object({
    title: z.string(),  
    description: z.string(),
    author: z.string().optional(),
    published: z.date().optional(),
    infobox: infoboxSchema.optional()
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