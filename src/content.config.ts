import { defineCollection, z } from "astro:content";

const infoboxValueSchema = z.union([
  z.string(),
  z.number(),
  z.boolean()
]);

const infoboxFieldSchema = z.object({
  label: z.string(),
  value: infoboxValueSchema.optional(),
  values: z.array(
    z.union([
      infoboxValueSchema,
      z.object({
        value: infoboxValueSchema,
        link: z.string().optional()
      })
    ])
    ).optional(),

  link: z.string().optional()
}).refine(field => field.value !== undefined || (field.values?.length ?? 0) > 0, "An infobox field must contain a value or values");

const infoboxSectionSchema = z.object({
  title: z.string(),
  fields: z.array(infoboxFieldSchema)
});

const infoboxSchema = z.object({
  image: z.string().optional(),
  icon: z.string().optional(),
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
  schema: articleSchema.extend({
    categories: z.array(z.string()).optional()
  })
});

const items = defineCollection({
  schema: articleSchema
});

const quests = defineCollection({
  schema: articleSchema
});

const npcs = defineCollection({
  schema: articleSchema
});

const skills = defineCollection({
  schema: articleSchema.extend({
    categories: z.array(z.string()).optional()
  })
});

const updates = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    author: z.string().optional(),
    published: z.coerce.date(),

    type: z.enum([
      "Patch Notes",
      "Announcement",
      "Update"
    ]),

    version: z.string().optional()
  })
});

export const collections = {
  community, 
  traits, 
  forms, 
  items, 
  quests,
  npcs, 
  skills,
  updates
};