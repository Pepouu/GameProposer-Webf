export type Genre =
    | "RPG"
    | "ACTION"
    | "ADVENTURE"
    | "STRATEGY"
    | "INDIE"
    | "SHOOTER"
    | "PUZZLE"
    | "SIMULATION"
    | "HORROR"
    | "SPORTS"
    | "RACING"
    | "ROGUELIKE";

export type Platform =
    | "PC"
    | "PS5"
    | "XBOX_SERIES"
    | "NINTENDO_SWITCH"
    | "MOBILE";

export interface GameItem {
    id: number;
    title: string;
    description: string;
    releaseYear: number;
    rating: number;
    ratingSource: string | null;
    genres: Genre[];
    platforms: Platform[];
    matchedGenres: Genre[];
}

export const ALL_GENRES: Genre[] = [
    "RPG",
    "ACTION",
    "ADVENTURE",
    "STRATEGY",
    "INDIE",
    "SHOOTER",
    "PUZZLE",
    "SIMULATION",
    "HORROR",
    "SPORTS",
    "RACING",
    "ROGUELIKE",
];

export const ALL_PLATFORMS: Platform[] = [
    "PC",
    "PS5",
    "XBOX_SERIES",
    "NINTENDO_SWITCH",
    "MOBILE",
];