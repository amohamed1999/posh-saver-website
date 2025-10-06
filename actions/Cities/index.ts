"use server";

import { serverFetch } from "../utils";
import { City, GetCitiesParams } from "./types";
import { PaginatedResponse } from "../general";

export async function getCities(params: GetCitiesParams) {
  const query = new URLSearchParams();
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) query.append(key, String(value));
  });

  const res = await serverFetch(`/cities/?${query.toString()}`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch cities: ${res.status} ${text}`);
  }

  const data = (await res.json()) as PaginatedResponse<City>;
  return data;
}

export async function getCity(id: string) {
  const res = await serverFetch(`/cities/${id}`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch city ${id}: ${res.status} ${text}`);
  }

  const data = (await res.json()) as City;
  return data;
}
