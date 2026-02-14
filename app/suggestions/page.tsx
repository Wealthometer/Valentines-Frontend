import { SuggestionsGenerator } from '@/components/suggestions/suggestions-generator';

export const metadata = {
  title: 'Date, Gift & Activity Ideas | Valentine',
  description: 'Get AI-powered suggestions for romantic dates, thoughtful gifts, and fun couple activities',
};

export default function SuggestionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Couple Ideas</h1>
          <p className="text-muted-foreground">
            Get AI-powered suggestions for romantic dates, thoughtful gifts, and fun activities to strengthen your connection.
          </p>
        </div>

        <SuggestionsGenerator />
      </div>
    </main>
  );
}
