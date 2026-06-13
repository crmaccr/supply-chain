const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getAuthHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

export async function loginUser(username, password) {
  const form = new URLSearchParams();
  form.append("username", username);
  form.append("password", password);

  const response = await fetch(`${API_URL}/token`, {
    method: "POST",
    body: form,
  });

  if (!response.ok) {
    throw new Error("Invalid credentials");
  }

  return response.json();
}

export async function registerUser(username, password) {
  const response = await fetch(`${API_URL}/users/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Registration failed");
  }

  return response.json();
}

export async function fetchClients(token) {
  const response = await fetch(`${API_URL}/clients/`, {
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Unable to load clients");
  }

  return response.json();
}

export async function fetchClientSummary(token, clientId) {
  const response = await fetch(`${API_URL}/clients/${clientId}`, {
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Unable to load client summary");
  }

  return response.json();
}

export async function createClient(token, client) {
  const response = await fetch(`${API_URL}/clients/`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not create client");
  }

  return response.json();
}

export async function updateClient(token, clientId, client) {
  const response = await fetch(`${API_URL}/clients/${clientId}`, {
    method: "PUT",
    headers: getAuthHeaders(token),
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not update client");
  }

  return response.json();
}

export async function deleteClient(token, clientId) {
  const response = await fetch(`${API_URL}/clients/${clientId}`, {
    method: "DELETE",
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not delete client");
  }
}

export async function createTransaction(token, clientId, transaction) {
  const response = await fetch(`${API_URL}/clients/${clientId}/transactions/`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(transaction),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not create transaction");
  }

  return response.json();
}

export async function getParticulars(token) {
  const response = await fetch(`${API_URL}/particulars/`, {
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Unable to load particulars");
  }

  return response.json();
}

export async function createParticular(token, name) {
  const response = await fetch(`${API_URL}/particulars/`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not create particular");
  }

  return response.json();
}

export async function updateTransaction(
  token,
  clientId,
  transactionId,
  transaction,
) {
  const response = await fetch(
    `${API_URL}/clients/${clientId}/transactions/${transactionId}`,
    {
      method: "PUT",
      headers: getAuthHeaders(token),
      body: JSON.stringify(transaction),
    },
  );

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not update transaction");
  }

  return response.json();
}

export async function deleteTransaction(token, clientId, transactionId) {
  const response = await fetch(
    `${API_URL}/clients/${clientId}/transactions/${transactionId}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(token),
    },
  );

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "Could not delete transaction");
  }
}
