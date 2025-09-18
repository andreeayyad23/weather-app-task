export interface ParsedLocation {
  type: "coordinates" | "query";
  lat?: number;
  lon?: number;
  q?: string;
}

export const parseLocationInput = (input: string): ParsedLocation => {
  const trimmed = input.trim();

  const coordRegex = /^(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)$/;
  const match = trimmed.match(coordRegex);

  if (match) {
    const lat = parseFloat(match[1]);
    const lon = parseFloat(match[3]);
    return { type: "coordinates", lat, lon };
  }

  return { type: "query", q: trimmed };
};
