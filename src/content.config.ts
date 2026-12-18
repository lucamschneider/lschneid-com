import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const career = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/career" }),
	schema: z.object({
		kind: z.enum(["job", "edu"]),
		name: z.string(),
		parent: z.string().optional(),
		place: z.string(),
		start: z.coerce.date(),
		end: z.coerce.date().optional(),
		roles: z
			.array(
				z.object({
					title: z.string(),
					start: z.coerce.date(),
					end: z.coerce.date().optional(),
				}),
			)
			.optional(),
	}),
});

export const collections = { career };
