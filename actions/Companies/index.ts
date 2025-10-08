"use server";

import { serverFetch } from "../utils";
import { PaginatedResponse } from "../general";
import { Company, GetCompaniesParams } from "./types";

export async function getCompanies(
  params: GetCompaniesParams
): Promise<PaginatedResponse<Company>> {
  const queryObj: Record<string, string> = { ordering: "-id" };
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryObj[key] = String(value);
    }
  });

  const query = new URLSearchParams(queryObj).toString();
  const res = await serverFetch(`/company/?${query}`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch companies: ${res.status} ${text}`);
  }

  const data = (await res.json()) as PaginatedResponse<Company>;
  return data;
}

export async function getCompany(id: string): Promise<Company> {
  const res = await serverFetch(`/company/${id}/`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch company ${id}: ${res.status} ${text}`);
  }

  const data = (await res.json()) as Company;
  return data;
}

export async function addCompany(
  body: FormData
): Promise<Omit<Company, "company_memberships">> {
  const res = await serverFetch(`/company/`, {
    method: "POST",
    // pass FormData directly so serverFetch won't set Content-Type
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to add company: ${res.status} ${text}`);
  }

  return res.json();
}

export async function updateCompany(
  id: string,
  body: FormData
): Promise<Company> {
  const res = await serverFetch(`/company/${id}/`, {
    method: "PATCH",
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to update company ${id}: ${res.status} ${text}`);
  }

  return res.json();
}

export async function deleteCompany(id: string): Promise<any> {
  const res = await serverFetch(`/company/${id}/`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to delete company ${id}: ${res.status} ${text}`);
  }

  return res.json();
}

export async function deleteCompaniesBulk(ids: string): Promise<any> {
  const res = await serverFetch(`/company/delete_bulk/?ids=${ids}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to bulk delete companies: ${res.status} ${text}`);
  }

  return res.json();
}
