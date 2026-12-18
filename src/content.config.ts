import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const meows = defineCollection({
    loader: glob({ base: "./src/content/meows", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        icon: z.enum(["openmarch", "slate", "kor", "bibleio"]),
        date: z.coerce.date(),
    }),
});

export const collections = { meows };
