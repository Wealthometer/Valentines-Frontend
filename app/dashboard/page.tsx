'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { isAuthenticated, getUserData, logout } from '@/lib/auth';
import { getConnections } from '@/lib/api-client';

export default function DashboardPage() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [connections, setConnections] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/auth/login');
      return;
    }

    const data = getUserData();
    setUserData(data);

    const loadConnections = async () => {
      try {
        const connData = await getConnections();
        setConnections(connData);
      } catch (error) {
        console.error('Failed to load connections:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadConnections();
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (isLoading || !userData) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </main>
    );
  }

  const coupleCount = connections?.couples?.length || 0;
  const pendingCount = connections?.pendingRequests?.length || 0;

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <nav className="border-b bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Valentine</h1>
          <div className="flex gap-4 items-center">
            <span className="text-sm text-muted-foreground">{userData.displayName}</span>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
            >
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-pink-500 to-red-500 rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">Welcome back, {userData.displayName}! 💕</h2>
            <p className="text-pink-100">
              {coupleCount > 0
                ? `You have ${coupleCount} couple connection${coupleCount !== 1 ? 's' : ''}`
                : 'Ready to find your perfect match or connect with someone special?'}
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border p-6 space-y-2">
              <p className="text-sm text-muted-foreground">Connections</p>
              <p className="text-3xl font-bold text-pink-600">{coupleCount}</p>
            </div>
            <div className="bg-white rounded-lg border p-6 space-y-2">
              <p className="text-sm text-muted-foreground">Pending Requests</p>
              <p className="text-3xl font-bold text-purple-600">{pendingCount}</p>
            </div>
            <div className="bg-white rounded-lg border p-6 space-y-2">
              <p className="text-sm text-muted-foreground">Love Letters</p>
              <p className="text-3xl font-bold text-blue-600">-</p>
              <p className="text-xs text-muted-foreground">(Coming soon)</p>
            </div>
            <div className="bg-white rounded-lg border p-6 space-y-2">
              <p className="text-sm text-muted-foreground">Cards Created</p>
              <p className="text-3xl font-bold text-red-600">-</p>
              <p className="text-xs text-muted-foreground">(Coming soon)</p>
            </div>
          </div>

          {/* Main Features */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Explore Features</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/love-letter" className="block group">
                <div className="bg-white rounded-lg border p-6 hover:shadow-lg hover:border-pink-300 transition h-full space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition">💌</div>
                  <div>
                    <h3 className="font-semibold text-lg">Love Letters</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Write heartfelt letters with AI assistance
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Create Letter
                  </Button>
                </div>
              </Link>

              <Link href="/cards/create" className="block group">
                <div className="bg-white rounded-lg border p-6 hover:shadow-lg hover:border-pink-300 transition h-full space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition">🎨</div>
                  <div>
                    <h3 className="font-semibold text-lg">Design Cards</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Create custom Valentine cards
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Design Now
                  </Button>
                </div>
              </Link>

              <Link href="/discover" className="block group">
                <div className="bg-white rounded-lg border p-6 hover:shadow-lg hover:border-pink-300 transition h-full space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition">❤️</div>
                  <div>
                    <h3 className="font-semibold text-lg">Discover</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Find compatible matches
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Browse Matches
                  </Button>
                </div>
              </Link>

              <Link href="/suggestions" className="block group">
                <div className="bg-white rounded-lg border p-6 hover:shadow-lg hover:border-pink-300 transition h-full space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition">🎁</div>
                  <div>
                    <h3 className="font-semibold text-lg">Couple Ideas</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Get date, gift & activity ideas
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Get Ideas
                  </Button>
                </div>
              </Link>

              {coupleCount > 0 && (
                <Link href={`/couple/${connections.couples[0].id}`} className="block group">
                  <div className="bg-white rounded-lg border p-6 hover:shadow-lg hover:border-pink-300 transition h-full space-y-4">
                    <div className="text-5xl group-hover:scale-110 transition">💬</div>
                    <div>
                      <h3 className="font-semibold text-lg">Our Space</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Chat with your partner
                      </p>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      Go to Chat
                    </Button>
                  </div>
                </Link>
              )}
            </div>
          </div>

          {/* Pending Requests */}
          {pendingCount > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Pending Connection Requests</h2>
              <div className="bg-white rounded-lg border p-6 space-y-4">
                {connections?.pendingRequests?.map((request: any) => {
                  const isFromCurrentUser = request.from_user_id === userData.id;
                  const otherUser = isFromCurrentUser ? request.to_user : request.from_user;

                  return (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-medium">{otherUser?.display_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {isFromCurrentUser
                            ? 'You sent a request'
                            : 'Sent you a connection request'}
                        </p>
                      </div>
                      {!isFromCurrentUser && (
                        <div className="flex gap-2">
                          <Button size="sm">Accept</Button>
                          <Button size="sm" variant="outline">
                            Decline
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
