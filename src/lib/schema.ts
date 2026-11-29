import { z } from 'astro/zod';

export const postSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  pubDate: z.coerce.date(),
  draft: z.boolean().default(false),
  tags: z.array(z.string().min(1)).default([]),
});
