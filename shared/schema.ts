import { z } from "zod";

// Product schema for Wildberries products
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  imageUrl: z.string(),
  productUrl: z.string(),
  rating: z.number().optional(),
});

export type Product = z.infer<typeof productSchema>;

// Search request schema
export const searchRequestSchema = z.object({
  query: z.string().min(1, "Введите название товара"),
});

export type SearchRequest = z.infer<typeof searchRequestSchema>;
