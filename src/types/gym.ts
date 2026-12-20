export interface OverpassElement {
    id: number;
    type: "node" | "way" | "relation";

    lat?: number;
    lon?: number;

    center?: {
        lat: number;
        lon: number;
    };

    tags?: {
        [key: string]: string | undefined;
    };
}

export interface OverpassResponse {
    elements: OverpassElement[];
}

export interface Gym {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    address: string | null;
    openingHours: string | null;
    website: string | null;
}