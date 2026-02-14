'use client';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface RequestOptions extends RequestInit {
  skipAuth?: boolean;
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add authorization token if available
  if (!options.skipAuth) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}

// Auth endpoints
export async function login(email: string, password: string) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    skipAuth: true,
  });
}

export async function signup(email: string, password: string, displayName: string) {
  return request('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, displayName }),
    skipAuth: true,
  });
}

export async function refreshToken() {
  return request('/auth/refresh', {
    method: 'POST',
  });
}

// AI endpoints
export async function generateLoveLetter(prompt: string, tone: string, theme: string) {
  return request('/ai/love-letter', {
    method: 'POST',
    body: JSON.stringify({ prompt, tone, theme }),
  });
}

export async function generateCardMessage(prompt: string, tone: string) {
  return request('/ai/card-message', {
    method: 'POST',
    body: JSON.stringify({ prompt, tone }),
  });
}

export async function generateSuggestions(type: 'dates' | 'gifts' | 'activities') {
  return request('/ai/suggestions', {
    method: 'POST',
    body: JSON.stringify({ type }),
  });
}

// Connection endpoints
export async function sendConnectionRequest(toUserId: string, message?: string) {
  return request('/connections/request', {
    method: 'POST',
    body: JSON.stringify({ toUserId, message }),
  });
}

export async function respondToConnection(requestId: string, accepted: boolean) {
  return request('/connections/respond', {
    method: 'POST',
    body: JSON.stringify({ requestId, accepted }),
  });
}

export async function getConnections() {
  return request('/connections');
}

export async function getMatchSuggestions() {
  return request('/matches/suggestions');
}

export async function dismissSuggestion(suggestionId: string) {
  return request('/matches/dismiss', {
    method: 'POST',
    body: JSON.stringify({ suggestionId }),
  });
}

// Card endpoints
export async function createCard(data: any) {
  return request('/cards', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getCards() {
  return request('/cards');
}

export async function getCard(cardId: string) {
  return request(`/cards/${cardId}`);
}

export async function updateCard(cardId: string, data: any) {
  return request(`/cards/${cardId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteCard(cardId: string) {
  return request(`/cards/${cardId}`, {
    method: 'DELETE',
  });
}

// Couple endpoints
export async function getCouple(coupleId: string) {
  return request(`/couple/${coupleId}`);
}

export async function updateCouple(coupleId: string, data: any) {
  return request(`/couple/${coupleId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function getSharedNotes(coupleId: string) {
  return request(`/couple/${coupleId}/notes`);
}

export async function addSharedNote(coupleId: string, note: string) {
  return request(`/couple/${coupleId}/notes`, {
    method: 'POST',
    body: JSON.stringify({ note }),
  });
}

export async function getCoupleCalendar(coupleId: string) {
  return request(`/couple/${coupleId}/calendar`);
}

export async function addCalendarEvent(coupleId: string, event: any) {
  return request(`/couple/${coupleId}/calendar`, {
    method: 'POST',
    body: JSON.stringify(event),
  });
}

// Notification endpoints
export async function getNotifications() {
  return request('/notifications');
}

export async function markNotificationAsRead(notificationId: string) {
  return request('/notifications/mark-read', {
    method: 'POST',
    body: JSON.stringify({ notificationId }),
  });
}

export async function deleteNotification(notificationId: string) {
  return request(`/notifications/${notificationId}`, {
    method: 'DELETE',
  });
}

// User endpoints
export async function getUserProfile() {
  return request('/user/profile');
}

export async function updateUserProfile(data: any) {
  return request('/user/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function uploadAvatar(file: File) {
  const formData = new FormData();
  formData.append('avatar', file);

  const token = localStorage.getItem('authToken');
  const response = await fetch(`${API_URL}/user/avatar`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload avatar');
  }

  return response.json();
}
