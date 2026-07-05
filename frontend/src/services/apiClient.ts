/**
 * Thin fetch wrapper for the RetailMind AI backend.
 * The backend is not implemented in this project — every service function
 * documents the endpoint it will eventually call and returns typed mock data
 * so the UI can be built and reviewed independently of the API.
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed`, response.status);
  }
  return response.json() as Promise<T>;
}

/** Simulates network latency for mock service calls during development. */
export function simulateLatency<T>(data: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}
