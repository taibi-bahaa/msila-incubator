const WORDPRESS_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const WORDPRESS_GRAPHQL_URL = process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL;

type FetchOptions = RequestInit & {
  revalidate?: number;
};

export async function fetchFromWordPress<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  if (!WORDPRESS_API_URL) {
    throw new Error("NEXT_PUBLIC_WORDPRESS_API_URL is not configured.");
  }

  const response = await fetch(`${WORDPRESS_API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    next: {
      revalidate: options.revalidate ?? 300,
    },
  });

  if (!response.ok) {
    throw new Error(`WordPress REST request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  if (!WORDPRESS_GRAPHQL_URL) {
    throw new Error("NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL is not configured.");
  }

  const response = await fetch(WORDPRESS_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: {
      revalidate: 300,
    },
  });

  if (!response.ok) {
    throw new Error(`WordPress GraphQL request failed: ${response.status}`);
  }

  const payload = (await response.json()) as {
    data?: T;
    errors?: { message: string }[];
  };

  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join("; "));
  }

  if (!payload.data) {
    throw new Error("WordPress GraphQL response did not include data.");
  }

  return payload.data;
}
