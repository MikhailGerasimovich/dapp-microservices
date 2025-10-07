import { z } from 'zod';
import { MIN_DATE } from '../constants';

export const createAuctionSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  categoryId: z.number(),
  step: z.number().min(1),
  startPrice: z.number().optional(),
  endDate: z.date().min(MIN_DATE),
  image: z
    .instanceof(FileList)
    .refine((fileList) => {
      if (!fileList.length) return false;
      const file = fileList[0];
      return ['image/jpeg', 'image/png'].includes(file.type);
    }, {
      message: 'Image must be a JPEG or PNG file',
    }),
});

export type CreateAuctionSchema = z.infer<typeof createAuctionSchema>;
