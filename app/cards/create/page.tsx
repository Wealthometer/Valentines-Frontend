import { CardMessageGenerator } from '@/components/ai/card-message-generator';
import { CardDesigner } from '@/components/cards/card-designer';

export const metadata = {
  title: 'Create Valentine Card | Valentine',
  description: 'Design and create beautiful Valentine cards with AI-generated messages',
};

export default function CreateCardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto py-8 space-y-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Create Valentine Card</h1>
          <p className="text-muted-foreground">
            Design a beautiful Valentine card with a personalized message. Get AI inspiration or create your own.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Get AI Inspiration</h2>
          <CardMessageGenerator />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Design Your Card</h2>
          <CardDesigner />
        </div>
      </div>
    </main>
  );
}
