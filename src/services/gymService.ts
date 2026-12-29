import type { Gym, OverpassElement, OverpassResponse } from "@/types/gym";

const calculateDistance = (
  userLat: number,
  userLon: number,
  gymLat: number,
  gymLon: number,
) => {
  const R = 6371000;
  const dLat = ((gymLat - userLat) * Math.PI) / 180;
  const dLon = ((gymLon - userLon) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((userLat * Math.PI) / 180) *
      Math.cos((gymLat * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const mapToGym = (
  element: OverpassElement,
  userLat: number,
  userLon: number,
): Gym | null => {
  const latitude = element.lat ?? element.center?.lat;
  const longitude = element.lon ?? element.center?.lon;

  if (latitude === undefined || longitude === undefined) {
    return null;
  }

  const tags = element.tags;

  const address = [
    tags?.["addr:street"],
    tags?.["addr:housenumber"],
    tags?.["addr:city"],
  ]
    .filter(Boolean)
    .join(" ");

  return {
    id: `${element.type}-${element.id}`,
    name: tags?.name ?? tags?.brand ?? "Unknown gym",
    address: address || null,
    openingHours: tags?.opening_hours ?? null,
    website: tags?.website ?? tags?.["contact:website"] ?? null,
    distance: calculateDistance(userLat, userLon, latitude, longitude),
    longitude: longitude,
    latitude: latitude,
  };
};

export const getNearbyGyms = async (
  latitude: number,
  longitude: number,
  radius: number = 5000,
) => {
  const query = `
        [out:json][timeout:25];

        nwr["leisure"="fitness_centre"]
            (around:${radius},${latitude},${longitude});

        out center;
    `;

  const response = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: `data=${encodeURIComponent(query)}`,
  });
  console.log("Response status:", response.status);

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Overpass error:", errorText);

    throw new Error(`Failed to fetch nearby gyms: ${response.status}`);
  }

  const data: OverpassResponse = await response.json();

  const mappedGyms = data.elements.map((element) =>
    mapToGym(element, latitude, longitude),
  );

  const gyms = mappedGyms.filter((gym): gym is Gym => gym !== null);

  gyms.sort((a, b) => a.distance - b.distance);

  return gyms;
};
