"use server";

import { serverFetch } from "../utils";
import { Currencies } from "./types";

export async function getCurrencies(): Promise<Currencies> {
  const response = await serverFetch("/currency-converter/", {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch currencies");
  }
  return response.json();
}
