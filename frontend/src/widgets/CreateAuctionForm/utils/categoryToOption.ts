import type { AuctionCategory } from "@/entities";

export function categoryToOption(category: AuctionCategory) {
    return {
        label: category.name, 
        value: category.id.toString()
    }
}