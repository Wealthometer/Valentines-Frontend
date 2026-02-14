'use client';

import { useState, useEffect } from 'react';
import { CoupleChat } from '@/components/couple/couple-chat';
import { Button } from '@/components/ui/button';
import { getCouple } from '@/lib/api-client';
import { getAuthToken, getUserData } from '@/lib/auth';

export default function CoupleSpacePage({
  params,
}: {
  params: { coupleId: string };
}) {
  const [couple, setCouple] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentUser = getUserData();
  const token = getAuthToken();

  useEffect(() => {
    const loadCouple = async () => {
      try {
        setIsLoading(true);
        const data = await getCouple(params.coupleId);
        setCouple(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load couple data');
      } finally {
        setIsLoading(false);
      }
    };

    loadCouple();
  }, [params.coupleId]);

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-destructive">{error}</p>
          <Button onClick={() => window.location.reload()}>Reload</Button>
        </div>
      </main>
    );
  }

  if (!couple) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Couple not found</p>
      </main>
    );
  }

  // Determine partner name based on current user
  const partnerName =
    currentUser?.id === couple.user1_id
      ? couple.user2?.display_name
      : couple.user1?.display_name;

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Our Love Space</h1>
          <p className="text-muted-foreground">
            A private space for you and {partnerName} to connect and share
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Section */}
          <div className="lg:col-span-2">
            {token && currentUser ? (
              <CoupleChat
                coupleId={params.coupleId}
                currentUserName={currentUser.displayName || 'You'}
                partnerName={partnerName || 'Your Partner'}
                token={token}
              />
            ) : (
              <div className="bg-white rounded-lg border p-6">
                <p className="text-muted-foreground">Loading chat...</p>
              </div>
            )}
          </div>

          {/* Couple Info Section */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg border p-6 space-y-4">
              <h2 className="text-lg font-semibold">Us</h2>
              
              {couple.relationship_start_date && (
                <div>
                  <p className="text-sm text-muted-foreground">Together since</p>
                  <p className="font-medium">
                    {new Date(couple.relationship_start_date).toLocaleDateString()}
                  </p>
                </div>
              )}

              {couple.anniversary_date && (
                <div>
                  <p className="text-sm text-muted-foreground">Anniversary</p>
                  <p className="font-medium">
                    {new Date(couple.anniversary_date).toLocaleDateString()}
                  </p>
                </div>
              )}

              {couple.status === 'active' && (
                <div className="flex gap-2 pt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1" />
                  <span className="text-sm text-green-700">Connected</span>
                </div>
              )}
            </div>

            {/* Partner Info */}
            <div className="bg-white rounded-lg border p-6 space-y-4">
              <h2 className="text-lg font-semibold">{partnerName}</h2>
              <p className="text-sm text-muted-foreground">
                Connected on{' '}
                {new Date(couple.matched_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
