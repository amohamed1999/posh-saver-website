"use server";

import { serverFetch, buildQueryObj } from "../utils";
import {
  Card,
  CardPostRequest,
  Customer,
  CustomerPostRerquest,
  CustomerRegisterPostRerquest,
  GetCustomersParams,
} from "./types";
import { PaginatedResponse } from "../general";
import { ServerFetchResponse } from "../utils/types";

export async function getCustomers(
  params: GetCustomersParams
): Promise<PaginatedResponse<Customer>> {
  const queryObj = buildQueryObj({ ordering: "-id" }, params);
  const query = new URLSearchParams(queryObj).toString();
  const url = `/customers/?${query}`;
  const response = await serverFetch(url, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }
  return response.json();
}

export async function getCustomer(id: string): Promise<Customer> {
  const response = await serverFetch(`/customers/${id}/`, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch customer");
  }
  return response.json();
}

export async function addCustomer(
  body: CustomerPostRerquest
): Promise<Customer> {
  const response = await serverFetch("/customers/", {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to add customer");
  }
  return response.json();
}

export async function customerRegister(
  body: CustomerRegisterPostRerquest
): Promise<Customer | ServerFetchResponse> {
  const response = await serverFetch("/customers/customer_register/", {
    method: "POST",
    body: JSON.stringify(body),
  });

  console.error(await response.json());
  if (!response.ok) {
    return {
      success: false,
      message: "Failed to register customer",
      error: await response.json(),
    };
  }

  return response.json();
}

export async function updateCustomer(
  id: string,
  body: Partial<Customer>
): Promise<Customer> {
  const response = await serverFetch(`/customers/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to update customer");
  }
  return response.json();
}

export async function updateCard(
  id: string,
  body: CardPostRequest
): Promise<Card> {
  const response = await serverFetch(`/cards/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to update card");
  }
  return response.json();
}

export async function deleteCustomer(id: string): Promise<Customer> {
  const response = await serverFetch(`/customers/${id}/`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete customer");
  }
  return response.json();
}

export async function deleteCustomersBulk(ids: string): Promise<any> {
  const response = await serverFetch(`/customers/delete_bulk/?ids=${ids}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to bulk delete customers");
  }
  return response.json();
}

export async function renewCustomerCard(body: {
  card_id: string;
}): Promise<{ payment_link: string }> {
  const response = await serverFetch(`/customers/renew_customer_card/`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to renew customer card");
  }
  return response.json();
}
