import { LoveLetterGenerator } from '@/components/ai/love-letter-generator';

export const metadata = {
  title: 'AI Love Letter Generator | Valentine',
  description: 'Write beautiful, personalized love letters with AI assistance',
};

export default function LoveLetterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Love Letters</h1>
          <p className="text-muted-foreground">
            Create heartfelt, personalized love letters with AI assistance. Choose your tone and theme to match your feelings.
          </p>
        </div>

        <LoveLetterGenerator />
      </div>
    </main>
  );
}
