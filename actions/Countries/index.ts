"use server";

import { serverFetch } from "../utils";
import { AllCountriesItem, Country, GetCountriesParams } from "./types";
import { PaginatedResponse } from "../general";

export async function getCountries(params: GetCountriesParams) {
  const query = new URLSearchParams();
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) query.append(key, String(value));
  });

  );

  const res = await serverFetch(`/countries/?${query.toString()}`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch countries: ${res.status} ${text}`);
  }

  const data = (await res.json()) as PaginatedResponse<Country>;
  return data;
}

export async function getCountry(id: string) {
  const res = await serverFetch(`/countries/${id}`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch country ${id}: ${res.status} ${text}`);
  }

  const data = (await res.json()) as Country;
  return data;
}

export async function getAllCountries(): Promise<AllCountriesItem[]> {
  const res = await serverFetch(`/all-countries/`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch all countries: ${res.status} ${text}`);
  }

  const data = (await res.json()) as AllCountriesItem[];
  return data;
}
