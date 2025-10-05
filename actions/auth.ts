"use server";

import { cookies } from "next/headers";
import { mockDelay, serverFetch, storeSecureSession } from "./utils";
import { redirect } from "next/navigation";

export async function sendOtpToCustomer(email: string) {
  await mockDelay();
  const response = await serverFetch("/users/customer_otp/", {
    method: "POST",
    body: JSON.stringify({ phone_or_email: email }),
  });

  if (!response.ok) {
    return {
      success: false,
      message: "Failed to send OTP to customer",
      error: response.statusText,
    };
  }

  return {
    success: true,
    message: "OTP sent to customer",
  };
}

export async function customerLogin(phone_or_email: string, otp: string) {
  try {
    const response = await serverFetch(`/users/customer_login/`, {
      method: "POST",
      body: JSON.stringify({ phone_or_email, otp }),
    });

    if (!response.ok) {
      return {
        success: false,
        message: "Login failed",
        error: response.statusText,
      };
    }

    const res = await response.json();

    await storeSecureSession("access_token", res.access_token);
    await storeSecureSession("refresh_token", res.refresh_token);

    return {
      success: true,
      message: "Login successful",
    };
  } catch (error) {
    return {
      success: false,
      message: "Login failed",
      error: error,
    };
  }
}

export async function logout() {
  await mockDelay();
  const cookieStore = await cookies();

  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");

  return redirect("/");
}
