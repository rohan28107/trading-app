import { z } from "zod";

export const orderSchema = z.object({
  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1")
    .max(100000, "Maximum quantity is 100,000"),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
