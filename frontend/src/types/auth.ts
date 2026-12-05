export type Role = "USER" | "ADMIN";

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

export interface UserProfile {
    id: number;
    name: string;
    email: string;
    role: Role;
    preferredGenres: Genre[];
}

export interface ProblemDetail {
    type?: string;
    title?: string;
    status: number;
    detail?: string;
    instance?: string;
    timestamp?: string;
    errors?: Record<string, string>;
}