const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, { ...options, credentials: "include" });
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

// Changing requests need a CSRF token
async function send(method, path, body) {
  const { csrfToken } = await request("/auth/csrf-token");
  return request(path, {
    method,
    headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
    body: body ? JSON.stringify(body) : undefined,
  });
}

export const getInvoices = () => request("/invoices");
export const createInvoice = (invoice) => send("POST", "/invoices", invoice);
export const setStatus = (id, status) => send("PATCH", `/invoices/${id}/status`, { status });
export const deleteInvoice = (id) => send("DELETE", `/invoices/${id}`);

export const money = (cents, currency) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency }).format(cents / 100);