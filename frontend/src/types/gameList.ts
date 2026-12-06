export type ListItemStatus = "WISHLIST" | "PLAYING" | "COMPLETED" | "FAVORITE";

export interface GameListItemDto {
    id: number;
    gameId: number;
    gameTitle: string;
    releaseYear: number;
    rating: number | null;
    status: ListItemStatus;
    position: number;
    addedAt: string;
}

export interface GameListResponse {
    id: number;
    name: string;
    description: string | null;
    isPublic: boolean;
    isFeatured: boolean;
    ownerName: string;
    ownerEmail: string;
    createdAt: string;
    updatedAt: string;
    items: GameListItemDto[];
}

export interface CatalogGameSummary {
    id: number;
    title: string;
    releaseYear: number;
    rating?: number | null;
}