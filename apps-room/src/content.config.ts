import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const apps = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/apps" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    path: z.string(),
    status: z.enum(["open", "close"]),
  }),
});

export const collections = { apps };
