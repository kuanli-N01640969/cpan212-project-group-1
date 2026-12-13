import { createApiError } from "./apiError";

const API_URL = "/api/logs";

// GET all logs
export async function getAllLogs(params = {}) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      searchParams.set(key, String(value).trim());
    }
  }

  const queryString = searchParams.toString();
  const url = queryString ? `${API_URL}?${queryString}` : API_URL;

  const response = await fetch(url, {
    credentials: "include" //sends auth cookies across different ports
  });

  if (!response.ok) {
    throw await createApiError(response, "Failed to fetch logs");
  }

  return response.json();
}

// GET one log
export async function getLogById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    credentials: "include"
  });

  if (!response.ok) {
    throw await createApiError(response, "Failed to fetch log");
  }

  const result = await response.json();
  return result.data;
}

// POST create log
export async function createLog(date, targetCalories) {
  const response = await fetch(API_URL, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      date,
      targetCalories
    })
  });

  if (!response.ok) {
    throw await createApiError(response, "Failed to create log");
  }

  const result = await response.json();
  return result.data;
}

// PUT update log
export async function updateLog(id, updates) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updates)
  });

  if (!response.ok) {
    throw await createApiError(response, "Failed to update log");
  }

  const result = await response.json();
  return result.data;
}

// DELETE log
export async function deleteLog(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    credentials: "include"
  });

  if (!response.ok) {
    throw await createApiError(response, "Failed to delete log");
  }

  return true;
}