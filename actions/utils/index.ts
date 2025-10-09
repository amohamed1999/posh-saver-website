import { cookies, headers } from "next/headers";
import * as jose from "jose";
import { cache } from "react";
import { redirect } from "next/navigation";

// JWT types
interface JWTPayload {
  token_type: "access" | "refresh";
  exp: number;
  iat: number;
  jti: string;
  user_id: number;
}

// Verify a JWT token
export function decodeJWT(token: string): JWTPayload | void {
  try {
    const payload = jose.decodeJwt(token) as JWTPayload;

    return payload;
  } catch (error) {
    console.error("JWT verification failed:", error);
  }
}

// Check if token needs refresh
// export async function shouldRefreshToken(token: string): Promise<boolean> {
//   try {
//     const { payload } = await jose.jwtVerify(token, JWT_SECRET, {
//       clockTolerance: 15, // 15 seconds tolerance for clock skew
//     })

//     // Get expiration time
//     const exp = payload.exp as number
//     const now = Math.floor(Date.now() / 1000)

//     // If token expires within the threshold, refresh it
//     return exp - now < REFRESH_THRESHOLD
//   } catch {
//     // If verification fails, token is invalid or expired
//     return false
//   }
// }

export async function storeSecureSession(name: string, token: string) {
  try {
    const { exp } = decodeJWT(token) as JWTPayload;
    // Store JWT in a cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: name,
      value: token,
      expires: new Date(exp * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });

    return true;
  } catch (error) {
    console.error("Error creating session:", error);
    return false;
  }
}

// Get current session from JWT
export const getAccessToken = cache(async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    return token;
  } catch (error) {
    // Handle the specific prerendering error

    console.error("Error getting session:", error);
  }
});

export const isLoggedIn = cache(async () => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("access_token")?.value;

    if (!accessToken) return false;

    return true;
  } catch (error) {
    // Handle the specific prerendering error
    if (
      error instanceof Error &&
      error.message.includes("During prerendering, `cookies()` rejects")
    ) {
      return false;
    }

    console.error("Error getting session:", error);
    return false;
  }
});

export const protectedRoute = cache(async () => {
  const isAuthenticated = await isLoggedIn();
  if (!isAuthenticated) return redirect("/login");
});

export function mockDelay(ms: number = 3000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Builds a query object from parameters, converting all values to strings
 * @param baseParams - Base query parameters that are always included
 * @param params - Dynamic parameters to add if they exist
 * @returns Query object ready for URLSearchParams
 */
export function buildQueryObj<T extends Record<string, any>>(
  baseParams: Record<string, any> = {},
  params?: T
): Record<string, string> {
  const queryObj: Record<string, string> = { ...baseParams };

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryObj[key] = String(value);
      }
    });
  }

  return queryObj;
}

interface ServerFetchOptions extends RequestInit {
  cache?: "default" | "no-store" | "force-cache";
  revalidate?: number;
  timeout?: number;
}

export const serverFetch = async (
  endpoint: string | URL | Request,
  options: ServerFetchOptions = {}
): Promise<Response> => {
  if (!process.env.DOMAIN_URL) {
    throw new Error("DOMAIN_URL environment variable is not set");
  }

  const requestHeaders = await headers();
  const acceptLanguage = requestHeaders.get("Accept-Language");
  const language = acceptLanguage?.split(",")[0].split("-")[0];

  const lang = language === "ar" ? "ar" : "en";

  const fullUrl = process.env.DOMAIN_URL + `/${lang}/api` + endpoint;

  let token;
  try {
    token = await getAccessToken();
  } catch {}

  const {
    cache,
    revalidate,
    timeout,
    headers: customHeaders,
    ...fetchOptions
  } = options;

  // If the caller provided a FormData body, avoid forcing a Content-Type so
  // the browser/node runtime can set the multipart boundary automatically.
  // ...(options.body instanceof FormData
  //   ? {}
  //   : { "Content-Type": "application/json" }),

  // Default configurations optimized for Next.js server-side usage
  const defaultOptions: RequestInit = {
    // Set default headers for better compatibility
    headers: {
      "Content-Type": "application/json",
      ...customHeaders,
      Authorization: token ? `Token ${token}` : "",
    },
    // Enable keep-alive for better performance
    keepalive: true,
  };

  // Handle Next.js specific cache options
  const nextOptions: { revalidate?: number; cache?: string } = {};

  if (cache === "no-store") {
    nextOptions.cache = "no-store";
  } else if (cache === "force-cache") {
    nextOptions.cache = "force-cache";
  } else if (revalidate) {
    nextOptions.revalidate = revalidate;
  }

  // Merge options
  const mergedOptions: RequestInit = {
    ...defaultOptions,
    ...fetchOptions,
    headers: {
      ...defaultOptions.headers,
    },
  };

  // Add Next.js specific options if provided
  if (Object.keys(nextOptions).length > 0) {
    (mergedOptions as any).next = {
      ...(mergedOptions as any).next,
      ...nextOptions,
    };
  }

  // Handle timeout if specified
  if (timeout) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(fullUrl, {
        ...mergedOptions,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error(`Request timeout after ${timeout}ms`);
      }
      throw error;
    }
  }

  // Standard fetch without timeout
  return fetch(fullUrl, mergedOptions);
};
