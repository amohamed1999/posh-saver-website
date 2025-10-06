import { Country } from "../Countries/types";

export interface City {
  id: number;
  name: string;
  country: Omit<Country, "cities">;
}

export interface GetCitiesParams {
  page?: number;
  page_size?: number;
  search?: string;
}
