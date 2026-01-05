type GetTokenType = () => Promise<string | null>;

interface FetchOptions {
  method?: string;
  url: string;
  body?: unknown;
  response?: "string" | "json" | "boolean";
}

export async function fetcher<T>(
  baseUrl: string,
  getToken: GetTokenType,
  { method = "GET", url, body, response = "json" }: FetchOptions
): Promise<T> {
  const token = await getToken();
  if (!token) throw new Error("No access token available");

  const res = await fetch(`${baseUrl}${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  switch (response) {
    case "string":
      const text = await res.text();

      if (!res.ok) {
        throw new Error(`Error ${res.status}`);
      }
      console.log(text)
      return text as T;

    case "boolean":
      if (!res.ok) {
        throw new Error(`Error ${res.status} `);
      }
      return true as T;

    case "json":
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `Error ${res.status}`);
      }
      return data as T;
  }
}
