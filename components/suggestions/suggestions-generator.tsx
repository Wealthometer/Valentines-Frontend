'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { generateSuggestions as generateSuggestionsAPI } from '@/lib/api-client';

type SuggestionType = 'dates' | 'gifts' | 'activities';

const SUGGESTION_TYPES: { type: SuggestionType; label: string; color: string }[] = [
  { type: 'dates', label: '🌹 Date Ideas', color: 'from-pink-500 to-red-500' },
  { type: 'gifts', label: '🎁 Gift Ideas', color: 'from-purple-500 to-pink-500' },
  { type: 'activities', label: '🎉 Activity Ideas', color: 'from-blue-500 to-purple-500' },
];

interface Suggestions {
  type: SuggestionType;
  suggestions: string[];
  count: number;
}

export function SuggestionsGenerator() {
  const [selectedType, setSelectedType] = useState<SuggestionType>('dates');
  const [preferences, setPreferences] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestions | null>(null);

  const handleGenerate = async (type: SuggestionType) => {
    setSelectedType(type);
    setError(null);
    setIsLoading(true);

    try {
      const result = await generateSuggestionsAPI(type);
      setSuggestions(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate suggestions');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl space-y-6">
      {/* Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SUGGESTION_TYPES.map(({ type, label, color }) => (
          <button
            key={type}
            onClick={() => handleGenerate(type)}
            disabled={isLoading}
            className={`p-6 rounded-lg text-white font-semibold transition hover:shadow-lg disabled:opacity-50 bg-gradient-to-r ${color}`}
          >
            {label}
            {isLoading && selectedType === type && <p className="text-sm mt-2">Generating...</p>}
          </button>
        ))}
      </div>

      {/* Preferences Input */}
      <div className="bg-white rounded-lg border p-6 space-y-4">
        <div>
          <label htmlFor="preferences" className="block text-sm font-medium mb-2">
            Any preferences? (Optional)
          </label>
          <Textarea
            id="preferences"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder={`E.g., "We love outdoor activities" or "Budget under $50"`}
            rows={2}
          />
        </div>

        {error && (
          <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
            {error}
          </div>
        )}
      </div>

      {/* Suggestions Display */}
      {suggestions && (
        <div className="bg-white rounded-lg border p-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">
              {SUGGESTION_TYPES.find((t) => t.type === suggestions.type)?.label}
            </h3>
            <span className="text-sm text-muted-foreground">
              {suggestions.count} ideas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestions.suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-br from-pink-50 to-red-50 rounded-lg border border-pink-200 hover:shadow-md transition"
              >
                <div className="flex gap-3">
                  <span className="text-2xl font-bold text-pink-500 flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {suggestion}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={() => handleGenerate(suggestions.type)}
            variant="outline"
            className="w-full mt-4"
          >
            Generate More {SUGGESTION_TYPES.find((t) => t.type === suggestions.type)?.label}
          </Button>
        </div>
      )}
    </div>
  );
}
