'use client';

export function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token);
  }
}

export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken');
  }
  return null;
}

export function clearAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken');
  }
}

export function isAuthenticated(): boolean {
  return !!getAuthToken();
}

export function setUserData(data: any): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('userData', JSON.stringify(data));
  }
}

export function getUserData(): any | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem('userData');
    return data ? JSON.parse(data) : null;
  }
  return null;
}

export function clearUserData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('userData');
  }
}

export function logout(): void {
  clearAuthToken();
  clearUserData();
}
