const base = import.meta.env.VITE_API_BASE_URL;

export async function getJson(
  path: string,
  signal: AbortSignal,
  params: Record<string, string> = {},
): Promise<unknown> {
  const url = new URL(path, base || window.location.origin);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);

  const response = await fetch(url, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`GET ${url.pathname} failed (${response.status})`);
  return response.json();
}
