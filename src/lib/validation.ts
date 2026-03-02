import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.email(),
  password: z.string().min(8).max(100),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(100),
});

const optionEnum = z.enum(["STYLE", "SIZE", "FINISH", "BASE", "ADDON"]);

export const selectedOptionSchema = z.object({
  type: optionEnum,
  name: z.string().min(1),
  priceDelta: z.number(),
});

export const productCreateSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(5),
  basePrice: z.number().nonnegative(),
  active: z.boolean().default(true),
  images: z.array(z.object({ url: z.string().min(1), sortOrder: z.number().int().nonnegative().default(0) })).default([]),
  options: z
    .array(
      z.object({
        type: optionEnum,
        name: z.string().min(1),
        priceDelta: z.number(),
      }),
    )
    .default([]),
});

export const productUpdateSchema = productCreateSchema.partial();

export const cartAddItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(50),
  selectedOptions: z.array(selectedOptionSchema).default([]),
  unitPrice: z.number().nonnegative(),
});

export const cartUpdateItemSchema = z.object({
  quantity: z.number().int().min(1).max(50).optional(),
  selectedOptions: z.array(selectedOptionSchema).optional(),
});

export const checkoutSchema = z.object({
  email: z.email(),
  phone: z.string().min(6).max(20),
  address: z.object({
    line1: z.string().min(2),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    zip: z.string().min(2),
    country: z.string().min(2),
  }),
  shipping: z.number().nonnegative().default(0),
  directCreateFlow: z.boolean().optional(),
});

export const uploadKindSchema = z.enum(["FRONT", "THREE_QUARTER", "PROFILE", "EXTRA"]);

export const uploadSchema = z.object({
  orderId: z.string().optional(),
  kind: uploadKindSchema,
});
