'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { isAuthenticated, getUserData } from '@/lib/auth';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [isAuth, setIsAuth] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    setIsAuth(isAuthenticated());
    setUserData(getUserData());
  }, []);

  if (isAuth && userData) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50">
        <nav className="border-b bg-white/80 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Valentine</h1>
            <Link href="/dashboard">
              <Button>Dashboard</Button>
            </Link>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h2 className="text-4xl font-bold mb-2">Welcome back, {userData.displayName}!</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Continue celebrating love together
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Link href="/love-letter" className="block">
              <div className="bg-white rounded-lg border p-6 hover:shadow-lg transition h-full space-y-4">
                <div className="text-4xl">💌</div>
                <h3 className="font-semibold text-lg">Love Letters</h3>
                <p className="text-sm text-muted-foreground">
                  Write AI-powered love letters with custom tones and themes
                </p>
              </div>
            </Link>

            <Link href="/cards/create" className="block">
              <div className="bg-white rounded-lg border p-6 hover:shadow-lg transition h-full space-y-4">
                <div className="text-4xl">🎨</div>
                <h3 className="font-semibold text-lg">Design Cards</h3>
                <p className="text-sm text-muted-foreground">
                  Create beautiful Valentine cards with custom colors and fonts
                </p>
              </div>
            </Link>

            <Link href="/discover" className="block">
              <div className="bg-white rounded-lg border p-6 hover:shadow-lg transition h-full space-y-4">
                <div className="text-4xl">❤️</div>
                <h3 className="font-semibold text-lg">Discover Matches</h3>
                <p className="text-sm text-muted-foreground">
                  Find new connections with AI-powered matching
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-12 space-y-4">
            <Link href="/suggestions">
              <Button variant="outline" className="w-full">
                Get Couple Ideas
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 flex flex-col">
      <nav className="border-b bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">
            Valentine
          </h1>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-balance">
              Celebrate <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">Love</span> Together
            </h2>
            <p className="text-xl text-muted-foreground text-balance">
              Create beautiful Valentine cards, write AI-powered love letters, find your perfect match, and strengthen your connection with real-time chat and shared experiences.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 w-full sm:w-auto"
              >
                Start Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 pt-12 border-t">
            <div className="space-y-2">
              <div className="text-3xl">💌</div>
              <h3 className="font-semibold">AI Love Letters</h3>
              <p className="text-sm text-muted-foreground">
                Write heartfelt love letters with multiple tones and themes
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">🎨</div>
              <h3 className="font-semibold">Custom Cards</h3>
              <p className="text-sm text-muted-foreground">
                Design personalized Valentine cards with colors and fonts
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">❤️</div>
              <h3 className="font-semibold">Smart Matching</h3>
              <p className="text-sm text-muted-foreground">
                Connect with compatible people using AI algorithms
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">💬</div>
              <h3 className="font-semibold">Real-time Chat</h3>
              <p className="text-sm text-muted-foreground">
                Private couple space for instant connection
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">🎁</div>
              <h3 className="font-semibold">Idea Generator</h3>
              <p className="text-sm text-muted-foreground">
                Get suggestions for dates, gifts, and activities
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">📅</div>
              <h3 className="font-semibold">Shared Calendar</h3>
              <p className="text-sm text-muted-foreground">
                Plan special dates together
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t bg-white/50 backdrop-blur py-6">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Made with ❤️ to celebrate love</p>
        </div>
      </footer>
    </main>
  );
}
