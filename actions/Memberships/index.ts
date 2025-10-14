"use server";

import { serverFetch, buildQueryObj } from "../utils";
import {
  Membership,
  CompanyMembership,
  GetMembershipsParams,
  GetCompanyMembershipsParams,
  GeneralBenefit,
  Benefit,
  Condition,
} from "./types";
import { PaginatedResponse } from "../general";

export async function getMemberships(
  params: GetMembershipsParams
): Promise<PaginatedResponse<Membership>> {
  const queryObj = buildQueryObj({ ordering: "-id" }, params);
  const query = new URLSearchParams(queryObj).toString();
  const url = `/membership/?${query}`;
  const response = await serverFetch(url, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch memberships");
  }
  return response.json();
}

export async function getMembership(id: string): Promise<Membership> {
  const response = await serverFetch(`/website-membership/${id}/`, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch membership");
  }
  return response.json();
}

export async function addMembership(
  body: FormData
): Promise<Omit<Membership, "benefits">> {
  const response = await serverFetch("/membership/", {
    method: "POST",
    body,
  });
  if (!response.ok) {
    throw new Error("Failed to add membership");
  }
  return response.json();
}

export async function updateMembership(
  id: string,
  body: FormData
): Promise<Membership> {
  const response = await serverFetch(`/membership/${id}/`, {
    method: "PATCH",
    body,
  });
  if (!response.ok) {
    throw new Error("Failed to update membership");
  }
  return response.json();
}

export async function deleteMembership(
  id: string
): Promise<{ success: boolean }> {
  const response = await serverFetch(`/membership/${id}/`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete membership");
  }
  return response.json();
}

export async function deleteMembershipsBulk(
  ids: string
): Promise<{ success: boolean }> {
  const response = await serverFetch(`/membership/delete_bulk/?ids=${ids}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to bulk delete memberships");
  }
  return response.json();
}

export async function getMembershipTypes(
  params?: GetMembershipsParams
): Promise<PaginatedResponse<Membership>> {
  const queryObj = buildQueryObj(
    { company_slug: "poshsaver", page_size: 100, ordering: "-price" },
    params
  );
  const query = new URLSearchParams(queryObj).toString();
  const url = `/website-membership/?${query}`;
  const response = await serverFetch(url, {
    method: "GET",
  });
  if (!response.ok) {
    console.error(response);
    throw new Error("Failed to fetch membership types");
  }
  return response.json();
}

export async function getCompanyMemberships(
  params?: GetCompanyMembershipsParams
): Promise<PaginatedResponse<CompanyMembership>> {
  const queryObj = buildQueryObj({}, params);
  const query = new URLSearchParams(queryObj).toString();
  const url = `/company-membership/${query ? `?${query}` : ""}`;
  const response = await serverFetch(url, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch company memberships");
  }
  return response.json();
}

export async function addCompanyMemberships(
  body: Omit<CompanyMembership, "membership_name" | "company_name" | "id">[]
): Promise<CompanyMembership[]> {
  const response = await serverFetch("/company-membership/", {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to add company memberships");
  }
  return response.json();
}

export async function updateCompanyMemberships(
  body: Omit<
    CompanyMembership,
    "membership" | "company" | "membership_name" | "company_name"
  >[]
): Promise<CompanyMembership[]> {
  const response = await serverFetch("/company-membership/update_bulk/", {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to update company memberships");
  }
  return response.json();
}

export async function getGeneralBenefits(): Promise<GeneralBenefit[]> {
  const response = await serverFetch("/general-benefit/", {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch general benefits");
  }
  return response.json();
}

export async function addBenefits(
  body: Omit<Benefit, "id">[]
): Promise<Benefit> {
  const response = await serverFetch("/membership-benefit/", {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to add benefits");
  }
  return response.json();
}

export async function addConditions(
  body: Omit<Condition, "id">[]
): Promise<Condition> {
  const response = await serverFetch("/membership-benefit-condition/", {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to add conditions");
  }
  return response.json();
}

export async function updateBenefitsBulk(body: Benefit[]): Promise<Benefit[]> {
  const response = await serverFetch("/membership-benefit/update_bulk/", {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to bulk update benefits");
  }
  return response.json();
}
