import { z } from "zod";

export const alertSchema = z.object({
  symbol: z.string().min(1, "Please select a stock"),

  targetPrice: z
    .string()
    .min(1, "Target price is required")
    .refine((value) => {
      const price = Number(value);
      return Number.isFinite(price) && price > 0;
    }, "Enter a valid price greater than zero"),

  direction: z.enum(["ABOVE", "BELOW"]),
});

export type AlertFormValues = z.infer<typeof alertSchema>;
