import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * A date written as "2027" (year only) or "2026-03" (year and month).
 * YAML reads a bare 2027 as a number, so coerce to string first.
 * `month` remembers the precision, so pages show "2027" or "03/2026".
 */
const yearMonth = z.coerce
	.string()
	.regex(/^\d{4}(-\d{2})?$/, 'use "YYYY" or "YYYY-MM"')
	.transform((value) => ({ date: new Date(value), month: value.length > 4 }));

export type YearMonth = z.infer<typeof yearMonth>;

const career = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/career" }),
	schema: z.object({
		kind: z.enum(["job", "edu"]),
		/** short name, used in the sidebar tree */
		name: z.string(),
		place: z.string(),
		start: yearMonth,
		/** missing = ongoing */
		end: yearMonth.optional(),
		/** heading above the markdown body, defaults per kind */
		bodyTitle: z.string().optional(),

		// jobs
		company: z.string().optional(),
		roles: z
			.array(
				z.object({
					title: z.string(),
					start: yearMonth,
					end: yearMonth.optional(),
				}),
			)
			.optional(),
		stack: z.array(z.string()).optional(),

		// edu
		degree: z.string().optional(),
		focus: z.string().optional(),
		thesis: z
			.object({
				title: z.string(),
				grade: z.string().optional(),
				summary: z.string().optional(),
			})
			.optional(),
	}),
});

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		name: z.string(),
		/** dot colour in the sidebar: green, yellow, grey */
		status: z.enum(["stable", "wip", "archived"]),
		/** main language, short form shown in the sidebar ("TS") */
		lang: z.string(),
		/** long form for the tooltip ("TypeScript"), if lang is an abbreviation */
		langLong: z.string().optional(),
		repo: z.string().url().optional(),
		/** position in the sidebar, lower comes first */
		order: z.number().default(100),
	}),
});

export const collections = { career, projects };
