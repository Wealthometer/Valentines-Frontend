'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface MatchCardProps {
  id: string;
  name: string;
  avatar?: string;
  compatibilityScore: number;
  reason: string;
  interests: string[];
  onConnect: (userId: string) => void;
  onDismiss: (suggestionId: string) => void;
  isLoading?: boolean;
}

export function MatchCard({
  id,
  name,
  avatar,
  compatibilityScore,
  reason,
  interests,
  onConnect,
  onDismiss,
  isLoading = false,
}: MatchCardProps) {
  return (
    <div className="bg-white rounded-lg border p-6 space-y-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex gap-4 flex-1">
          {avatar && (
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
              <Image
                src={avatar}
                alt={name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h3 className="text-lg font-semibold">{name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-12 h-1.5 bg-gradient-to-r from-pink-400 to-red-400 rounded-full" />
              <span className="text-sm font-medium text-pink-600">{compatibilityScore}% Match</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{reason}</p>

      {interests.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {interests.slice(0, 3).map((interest) => (
            <span
              key={interest}
              className="px-3 py-1 bg-pink-100 text-pink-700 text-xs rounded-full"
            >
              {interest}
            </span>
          ))}
          {interests.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              +{interests.length - 3} more
            </span>
          )}
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <Button
          onClick={() => onConnect(id)}
          disabled={isLoading}
          className="flex-1 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600"
        >
          {isLoading ? 'Sending...' : 'Connect'}
        </Button>
        <Button
          onClick={() => onDismiss(id)}
          disabled={isLoading}
          variant="outline"
          className="flex-1"
        >
          Skip
        </Button>
      </div>
    </div>
  );
}
