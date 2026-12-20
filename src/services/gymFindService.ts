import type {
    Gym,
    OverpassElement,
    OverpassResponse
} from "@/types/gym";

const mapToGym = (element: OverpassElement): Gym | null => {

    const latitude = element.lat ?? element.center?.lat;
    const longitude = element.lon ?? element.center?.lon;

    if (latitude === undefined || longitude === undefined) {
        return null;
    }

    const tags = element.tags;

    const address = [
        tags?.["addr:street"],
        tags?.["addr:housenumber"],
        tags?.["addr:city"]
    ].filter(Boolean).join(" ");

    return {
        id: `${element.type}-${element.id}`,
        name: tags?.name ?? tags?.brand ?? "Unknown gym",
        latitude,
        longitude,
        address: address || null,
        openingHours: tags?.opening_hours ?? null,
        website: tags?.website ?? tags?.["contact:website"] ?? null
    };
};

export const getNearbyGyms = async (
    latitude: number,
    longitude: number,
    radius: number = 5000
) => {

    const query = `
        [out:json][timeout:25];

        nwr["leisure"="fitness_centre"]
            (around:${radius},${latitude},${longitude});

        out center;
    `;

    const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `data=${encodeURIComponent(query)}`
        }
    );
console.log("Response status:", response.status);

if (!response.ok) {
    const errorText = await response.text();

    console.error("Overpass error:", errorText);

    throw new Error(
        `Failed to fetch nearby gyms: ${response.status}`
    );
}

const data: OverpassResponse = await response.json();

console.log("Raw elements:", data.elements);
console.log("Raw count:", data.elements.length);

const mappedGyms = data.elements.map(mapToGym);

console.log("Mapped gyms:", mappedGyms);

const gyms = mappedGyms.filter(
    (gym): gym is Gym => gym !== null
);

console.log("Final gym count:", gyms.length);

return gyms;}