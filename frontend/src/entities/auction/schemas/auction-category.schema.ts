import { z } from "zod";

export const auctionCategorySchema = z.object({
    id: z.number(),
    name: z.string()
})

export type AuctionCategory = z.infer<typeof auctionCategorySchema>