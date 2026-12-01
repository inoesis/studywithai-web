import { GRAPHQL_URL } from "@/lib/site";

/** An error message from the API itself (e.g. the contact rate limit): safe to show. */
export class ApiError extends Error {}

/**
 * Public GraphQL (no login, no client library), for server pages and the contact form.
 * On the server the result is cached for `revalidate` seconds; the browser ignores it.
 */
export async function publicQuery<T>(
  query: string,
  variables?: Record<string, unknown>,
  revalidate = 300,
): Promise<T> {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = (await res.json()) as {
    data?: T;
    errors?: { message: string }[];
  };
  if (json.errors?.length) throw new ApiError(json.errors[0].message);
  if (!json.data) throw new Error("GraphQL returned no data");
  return json.data;
}
