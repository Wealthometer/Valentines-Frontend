'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { generateCardMessage } from '@/lib/api-client';

const TONES = ['romantic', 'playful', 'funny', 'heartfelt', 'silly'];

export function CardMessageGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    prompt: '',
    tone: 'romantic',
  });

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (!formData.prompt.trim()) {
        throw new Error('Please enter a message idea or topic');
      }

      const result = await generateCardMessage(formData.prompt, formData.tone);
      setGeneratedMessage(result.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate message');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedMessage) {
      navigator.clipboard.writeText(generatedMessage);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Valentine Card Message Generator</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium mb-2">
              What's the occasion or message idea?
            </label>
            <Textarea
              id="prompt"
              name="prompt"
              placeholder="E.g., 'A sweet message about how much I appreciate her kindness'"
              value={formData.prompt}
              onChange={handleChange}
              disabled={isLoading}
              rows={3}
              required
            />
          </div>

          <div>
            <label htmlFor="tone" className="block text-sm font-medium mb-2">
              Tone
            </label>
            <select
              id="tone"
              name="tone"
              value={formData.tone}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-3 py-2 border rounded-md"
            >
              {TONES.map((tone) => (
                <option key={tone} value={tone}>
                  {tone.charAt(0).toUpperCase() + tone.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Generating...' : 'Generate Message'}
          </Button>
        </form>
      </div>

      {generatedMessage && (
        <div className="bg-white rounded-lg border-2 border-pink-200 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Your Card Message</h3>
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
            >
              Copy
            </Button>
          </div>
          <div className="text-center py-4 px-4 bg-pink-50 rounded-lg">
            <p className="text-gray-800 text-lg leading-relaxed italic">
              {generatedMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
