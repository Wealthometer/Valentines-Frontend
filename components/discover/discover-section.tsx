'use client';

import { useState, useEffect } from 'react';
import { MatchCard } from '@/components/matching/match-card';
import { getMatchSuggestions, sendConnectionRequest, dismissSuggestion as dismissSuggestionAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';

interface Suggestion {
  id: string;
  suggested_match_id: string;
  compatibility_score: number;
  reason: string;
  suggested_user: {
    id: string;
    display_name: string;
    avatar_url?: string;
    interests: string[];
  };
}

export function DiscoverSection() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getMatchSuggestions();
      setSuggestions(data.suggestions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load suggestions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnect = async (userId: string) => {
    try {
      setSendingId(userId);
      await sendConnectionRequest(userId);
      // Remove from suggestions
      setSuggestions((prev) => prev.filter((s) => s.suggested_match_id !== userId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send connection request');
    } finally {
      setSendingId(null);
    }
  };

  const handleDismiss = async (suggestionId: string) => {
    try {
      setSendingId(suggestionId);
      await dismissSuggestionAPI(suggestionId);
      setSuggestions((prev) => prev.filter((s) => s.id !== suggestionId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to dismiss suggestion');
    } finally {
      setSendingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <p className="text-muted-foreground">Loading suggestions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-destructive/15 text-destructive p-4 rounded-lg space-y-4">
        <p>{error}</p>
        <Button onClick={loadSuggestions} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-muted-foreground">No more suggestions right now</p>
        <Button onClick={loadSuggestions} variant="outline">
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {suggestions.map((suggestion) => (
        <MatchCard
          key={suggestion.id}
          id={suggestion.suggested_match_id}
          name={suggestion.suggested_user.display_name}
          avatar={suggestion.suggested_user.avatar_url}
          compatibilityScore={Math.round(suggestion.compatibility_score)}
          reason={suggestion.reason}
          interests={suggestion.suggested_user.interests || []}
          onConnect={handleConnect}
          onDismiss={() => handleDismiss(suggestion.id)}
          isLoading={sendingId === suggestion.suggested_match_id || sendingId === suggestion.id}
        />
      ))}
    </div>
  );
}
