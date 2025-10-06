import { City } from "../Cities/types";

export interface Country {
  id: number;
  cities: City[];
  name: string;
  country_card_code: string;
  mobile_code: string;
}

export interface GetCountriesParams {
  page?: number;
  page_size?: number;
  search?: string;
}

export interface AllCountriesItem {
  id: number;
  name: string;
}
