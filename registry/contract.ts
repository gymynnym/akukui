import { z } from 'zod'

export const id = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/)
const unique = <T extends z.ZodType>(schema: T) =>
  z
    .array(schema)
    .min(1)
    .refine((values) => new Set(values).size === values.length, 'Duplicate value')
const framework = z.enum(['react', 'astro', 'svelte'])
export const styleSchema = z
  .strictObject({
    id,
    name: z.string().trim().min(1),
    description: z.string().trim().min(1),
    frameworks: unique(framework),
    components: unique(id),
    theme: z.strictObject({
      baseColors: unique(id),
      fonts: unique(id),
      modes: unique(z.enum(['light', 'dark'])),
    }),
    preview: id,
  })
  .refine((style) => style.components.includes(style.preview), 'Unknown preview component')

export const effectsSchema = z.strictObject({
  id: z.literal('effects'),
  frameworks: unique(framework),
  components: unique(id),
})
