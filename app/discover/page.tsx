import { DiscoverSection } from '@/components/discover/discover-section';

export const metadata = {
  title: 'Discover Matches | Valentine',
  description: 'Find your perfect match with our AI-powered matching algorithm',
};

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 to-pink-50 p-4">
      <div className="max-w-2xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Discover Matches</h1>
          <p className="text-muted-foreground">
            Find people with similar interests and values. Our AI analyzes compatibility and suggests matches tailored for you.
          </p>
        </div>

        <DiscoverSection />
      </div>
    </main>
  );
}
