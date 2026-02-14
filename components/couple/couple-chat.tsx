'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  connectSocket,
  disconnectSocket,
  getSocket,
  joinCoupleRoom,
  leaveCoupleRoom,
  sendCoupleMessage,
  onCoupleMessage,
  offCoupleMessage,
} from '@/lib/socket';
import { getAuthToken } from '@/lib/auth';

interface Message {
  id: string;
  senderName: string;
  content: string;
  timestamp: string;
  isCurrentUser: boolean;
}

interface CoupleChatProps {
  coupleId: string;
  currentUserName: string;
  partnerName: string;
  token: string;
}

export function CoupleChat({
  coupleId,
  currentUserName,
  partnerName,
  token,
}: CoupleChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Connect to Socket.io
    const socket = connectSocket(token);
    joinCoupleRoom(coupleId);

    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Listen for incoming messages
    const handleMessage = (data: any) => {
      const newMessage: Message = {
        id: Math.random().toString(),
        senderName: data.senderName || partnerName,
        content: data.message,
        timestamp: data.timestamp,
        isCurrentUser: false,
      };
      setMessages((prev) => [...prev, newMessage]);
    };

    onCoupleMessage(handleMessage);

    return () => {
      offCoupleMessage();
      leaveCoupleRoom(coupleId);
      disconnectSocket();
    };
  }, [coupleId, token, partnerName]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim() || !isConnected) {
      return;
    }

    // Add message to local state
    const newMessage: Message = {
      id: Math.random().toString(),
      senderName: currentUserName,
      content: inputValue,
      timestamp: new Date().toISOString(),
      isCurrentUser: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    sendCoupleMessage(coupleId, inputValue);
    setInputValue('');
  };

  return (
    <div className="flex flex-col h-full max-h-96 bg-white rounded-lg border">
      {/* Header */}
      <div className="border-b p-4 flex justify-between items-center">
        <h3 className="font-semibold">{partnerName}</h3>
        <div
          className={`w-2 h-2 rounded-full ${
            isConnected ? 'bg-green-500' : 'bg-gray-300'
          }`}
        />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p>Start a conversation with {partnerName}</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.isCurrentUser ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  message.isCurrentUser
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {!message.isCurrentUser && (
                  <p className="text-xs font-medium mb-1">{message.senderName}</p>
                )}
                <p className="break-words">{message.content}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="border-t p-4 flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Say something..."
          disabled={!isConnected}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={!isConnected || !inputValue.trim()}
          className="bg-pink-500 hover:bg-pink-600"
        >
          Send
        </Button>
      </form>
    </div>
  );
}
