import { z } from "zod";

export const createBidSchema = z.object({
    amount: z.number(),
});

export type CreateBidSchema = z.infer<typeof createBidSchema>;