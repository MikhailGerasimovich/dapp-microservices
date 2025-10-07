import { userResponseSchema, userSchema } from '../../user/schemas/user.schema';
import { auctionCategorySchema } from '../schemas/auction-category.schema';
import { bidSchema } from '../../bid/schemas/bid.schema';
import { z } from 'zod';

export const auctionSchema = z.object({
  id: z.number(),
  name: z.string(),
  author: userSchema,
  category: auctionCategorySchema,
  description: z.string(),
  step: z.number(),
  endDate: z.date(),
  currentBid: bidSchema.nullable(),
  startPrice: z.number(),
  imageUrl: z.string(),
  isActive: z.boolean(),
  winner: userSchema.nullable(),
  isRedeemed: z.boolean(),
});

export const auctionResponseSchema = auctionSchema.extend({
  endDate: z.string().transform((str) => new Date(str)),
  author: userResponseSchema,
  winner: userResponseSchema.nullable(),
});

export type AuctionSchema = z.infer<typeof auctionSchema>;
