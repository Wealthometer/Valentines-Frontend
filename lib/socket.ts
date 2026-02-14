'use client';

import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

let socket: Socket | null = null;

export function connectSocket(token: string): Socket {
  if (socket?.connected) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    auth: {
      token,
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('[Socket.io] Connected');
  });

  socket.on('disconnect', () => {
    console.log('[Socket.io] Disconnected');
  });

  socket.on('connect_error', (error) => {
    console.error('[Socket.io] Connection error:', error);
  });

  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket(): Socket | null {
  return socket;
}

export function joinCoupleRoom(coupleId: string): void {
  if (socket?.connected) {
    socket.emit('join-couple', coupleId);
  }
}

export function leaveCoupleRoom(coupleId: string): void {
  if (socket?.connected) {
    socket.emit('leave-couple', coupleId);
  }
}

export function sendCoupleMessage(coupleId: string, message: string): void {
  if (socket?.connected) {
    socket.emit('couple:message', { coupleId, message });
  }
}

export function setTypingStatus(coupleId: string, isTyping: boolean): void {
  if (socket?.connected) {
    socket.emit('couple:typing', { coupleId, isTyping });
  }
}

export function onCoupleMessage(callback: (data: any) => void): void {
  if (socket) {
    socket.on('couple:message', callback);
  }
}

export function onTypingStatus(callback: (data: any) => void): void {
  if (socket) {
    socket.on('couple:typing', callback);
  }
}

export function offCoupleMessage(): void {
  if (socket) {
    socket.off('couple:message');
  }
}

export function offTypingStatus(): void {
  if (socket) {
    socket.off('couple:typing');
  }
}
