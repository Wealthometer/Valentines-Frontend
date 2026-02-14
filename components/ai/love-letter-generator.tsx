'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { generateLoveLetter } from '@/lib/api-client';

const TONES = ['romantic', 'playful', 'poetic', 'passionate', 'tender'];
const THEMES = ['classic', 'modern', 'vintage', 'adventurous', 'humorous'];

export function LoveLetterGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    prompt: '',
    tone: 'romantic',
    theme: 'classic',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
        throw new Error('Please enter a description or topic');
      }

      const result = await generateLoveLetter(formData.prompt, formData.tone, formData.theme);
      setGeneratedLetter(result.loveLetter);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate love letter');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedLetter) {
      navigator.clipboard.writeText(generatedLetter);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">AI Love Letter Generator</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium mb-2">
              What would you like to say?
            </label>
            <Textarea
              id="prompt"
              name="prompt"
              placeholder="E.g., 'Write a romantic love letter about our first date and how much I love her sense of humor'"
              value={formData.prompt}
              onChange={handleChange}
              disabled={isLoading}
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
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

            <div>
              <label htmlFor="theme" className="block text-sm font-medium mb-2">
                Theme
              </label>
              <select
                id="theme"
                name="theme"
                value={formData.theme}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-3 py-2 border rounded-md"
              >
                {THEMES.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </option>
                ))}
              </select>
            </div>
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
            {isLoading ? 'Generating...' : 'Generate Love Letter'}
          </Button>
        </form>
      </div>

      {generatedLetter && (
        <div className="bg-white rounded-lg border p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Your Love Letter</h3>
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
            >
              Copy
            </Button>
          </div>
          <div className="prose max-w-none">
            <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {generatedLetter}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
