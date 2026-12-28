const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/auth${path}`, { ...options, credentials: "include" });
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.errors?.[0]?.message || data.message || "Something went wrong");
    error.status = res.status;
    throw error;
  }
  return data;
}

export const apiGet = (path) => request(path);

// Har POST se pehle naya CSRF token. Token sirf memory mein rehta hai.
export async function apiPost(path, body = {}) {
  const { csrfToken } = await request("/csrf-token");
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
    body: JSON.stringify(body),
  });
}
