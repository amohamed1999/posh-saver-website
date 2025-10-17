"use server";

import { serverFetch, buildQueryObj } from "../utils";
import { PaginatedResponse } from "../general";
import { GetInvoicesParams, Invoice } from "./types";
import { ServerFetchResponse } from "../utils/types";

export async function getInvoices(
  params: GetInvoicesParams
): Promise<PaginatedResponse<Invoice> | ServerFetchResponse> {
  const queryObj = buildQueryObj(
    { company_slug: "poshsaver", ordering: "-id" },
    params
  );
  const query = new URLSearchParams(queryObj).toString();
  const url = `/invoices/?${query}`;

  const response = await serverFetch(url, {
    method: "GET",
  });

  if (!response.ok) {
    return {
      success: false,
      message: "Failed to fetch invoices",
      error: response,
    };
  }

  return response.json() as unknown as PaginatedResponse<Invoice>;
}

export async function createInvoice(
  formData: FormData
): Promise<Invoice | ServerFetchResponse> {
  const response = await serverFetch(`/invoices/`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    return {
      success: false,
      message: "Failed to create invoice",
      error: response,
    };
  }

  return response.json() as unknown as Invoice;
}

export async function getInvoiceById(
  id: string | number
): Promise<Invoice | ServerFetchResponse> {
  const response = await serverFetch(`/invoices/${id}/`, {
    method: "GET",
  });

  if (!response.ok) {
    return {
      success: false,
      message: "Failed to fetch invoice",
      error: response,
    };
  }

  return response.json() as unknown as Invoice;
}
