"use server";

import { serverFetch } from "../utils";
import { PaginatedResponse } from "../general";
import {
  GeneralQuotation,
  GeneralQuotationGetReq,
  GetGeneralQuotationParams,
} from "./types";
import { AccommodationQuotation } from "../AccommodationQuotation/types";
import { FlightQuotation } from "../FlightQuotation/types";

export async function getGeneralQuotations(
  params: GetGeneralQuotationParams
): Promise<PaginatedResponse<GeneralQuotationGetReq>> {
  const queryObj: Record<string, string> = { ordering: "-id" };
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryObj[key] = String(value);
    }
  });

  const query = new URLSearchParams(queryObj).toString();
  const url = `/general-quotations/?${query}`;

  const response = await serverFetch(url, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch general quotations");
  }

  return response.json();
}

export async function getGeneralQuotation(
  id: string
): Promise<GeneralQuotationGetReq> {
  const response = await serverFetch(`/general-quotations/${id}/`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch general quotation");
  }

  return response.json();
}

export async function addGeneralQuotation(
  body: GeneralQuotation
): Promise<
  Pick<
    GeneralQuotationGetReq,
    "id" | "quotation_id" | "created_on" | "agent" | "customer" | "country"
  >
> {
  const response = await serverFetch(`/general-quotations/`, {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to add general quotation");
  }

  return response.json();
}

export async function updateGeneralQuotation(
  id: string,
  body: Partial<Omit<GeneralQuotation, "created_on">>
): Promise<GeneralQuotation> {
  const response = await serverFetch(`/general-quotations/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to update general quotation");
  }

  return response.json();
}

export async function requestcancelationQuotation(
  id: string
): Promise<GeneralQuotation> {
  const response = await serverFetch(
    `/general-quotations/${id}/request_cancellation/`,
    {
      method: "PATCH",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to request cancellation for quotation");
  }

  return response.json();
}

export async function deleteGeneralQuotation(
  id: string
): Promise<GeneralQuotation> {
  const response = await serverFetch(`/general-quotations/${id}/`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete general quotation");
  }

  return response.json();
}

export async function deleteGeneralQuotationsBulk(ids: string): Promise<any> {
  const response = await serverFetch(
    `/general-quotations/delete_bulk/?ids=${ids}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to bulk delete general quotations");
  }

  return response.json();
}

export async function addOrEditQuotations(
  body: (
    | Partial<Omit<AccommodationQuotation, "id">>
    | Partial<Omit<FlightQuotation, "id">>
  )[]
): Promise<any> {
  const response = await serverFetch(`/quotations/`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to add or edit quotations");
  }

  return response.json();
}

export async function approveQuotationWalletDeduction(
  id: string
): Promise<void> {
  const response = await serverFetch(
    `/general-quotations/${id}/approve_quotation/`,
    {
      method: "PATCH",
      body: JSON.stringify({ is_approved: true }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to approve quotation wallet deduction");
  }

  // No JSON expected; just return
  return;
}
