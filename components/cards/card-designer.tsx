'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { createCard } from '@/lib/api-client';

const CARD_TEMPLATES = [
  { id: 'romantic', label: 'Romantic', colors: ['#FF69B4', '#FFB6C1'] },
  { id: 'elegant', label: 'Elegant', colors: ['#8B0000', '#FF6347'] },
  { id: 'playful', label: 'Playful', colors: ['#FFD700', '#FF69B4'] },
  { id: 'modern', label: 'Modern', colors: ['#FF1493', '#FFFFFF'] },
];

const CARD_COLORS = [
  '#FF69B4',
  '#FF1493',
  '#FFB6C1',
  '#FF6347',
  '#FF0000',
  '#8B0000',
  '#FFD700',
  '#FFFFFF',
];

const FONTS = ['Serif', 'Sans Serif', 'Cursive', 'Monospace'];

interface CardCustomization {
  template: string;
  primaryColor: string;
  accentColor: string;
  font: string;
  pattern?: string;
}

export function CardDesigner({ coupleId }: { coupleId?: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [customization, setCustomization] = useState<CardCustomization>({
    template: 'romantic',
    primaryColor: '#FF69B4',
    accentColor: '#FFB6C1',
    font: 'Serif',
  });
  const [recipientMessage, setRecipientMessage] = useState('');

  const handleTemplateChange = (templateId: string) => {
    const template = CARD_TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      setCustomization((prev) => ({
        ...prev,
        template: templateId,
        primaryColor: template.colors[0],
        accentColor: template.colors[1],
      }));
    }
  };

  const handleColorChange = (colorType: 'primaryColor' | 'accentColor', color: string) => {
    setCustomization((prev) => ({
      ...prev,
      [colorType]: color,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (!recipientMessage.trim()) {
        throw new Error('Please enter a message for the card');
      }

      await createCard({
        coupleId,
        designTemplate: customization.template,
        customization,
        recipientMessage,
      });

      setSuccess(true);
      setRecipientMessage('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create card');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Preview */}
        <div className="bg-white rounded-lg border p-6 flex flex-col items-center justify-center min-h-96">
          <div
            className="w-full h-full rounded-lg flex flex-col items-center justify-center space-y-4 p-6"
            style={{
              backgroundColor: customization.accentColor,
              borderLeft: `6px solid ${customization.primaryColor}`,
            }}
          >
            <div
              className="text-4xl font-bold text-center"
              style={{
                color: customization.primaryColor,
                fontFamily: customization.font,
              }}
            >
              ❤️
            </div>
            <p
              className="text-center text-sm leading-relaxed max-w-xs"
              style={{
                color: customization.primaryColor,
                fontFamily: customization.font,
              }}
            >
              {recipientMessage || 'Your message will appear here...'}
            </p>
          </div>
        </div>

        {/* Customization */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Template Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Card Template</label>
              <div className="grid grid-cols-2 gap-2">
                {CARD_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => handleTemplateChange(template.id)}
                    className={`p-3 rounded-lg border-2 transition ${
                      customization.template === template.id
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-pink-200'
                    }`}
                  >
                    <div className="text-xs font-medium">{template.label}</div>
                    <div className="flex gap-1 mt-2">
                      {template.colors.map((color) => (
                        <div
                          key={color}
                          className="w-3 h-3 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium mb-2">Primary Color</label>
              <div className="grid grid-cols-4 gap-2">
                {CARD_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleColorChange('primaryColor', color)}
                    className={`w-full h-8 rounded border-2 transition ${
                      customization.primaryColor === color
                        ? 'border-black'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Accent Color */}
            <div>
              <label className="block text-sm font-medium mb-2">Accent Color</label>
              <div className="grid grid-cols-4 gap-2">
                {CARD_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleColorChange('accentColor', color)}
                    className={`w-full h-8 rounded border-2 transition ${
                      customization.accentColor === color
                        ? 'border-black'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Font */}
            <div>
              <label htmlFor="font" className="block text-sm font-medium mb-2">
                Font Style
              </label>
              <select
                id="font"
                value={customization.font}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    font: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border rounded-md"
              >
                {FONTS.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Your Message
              </label>
              <Textarea
                id="message"
                value={recipientMessage}
                onChange={(e) => setRecipientMessage(e.target.value)}
                placeholder="Write your heartfelt message..."
                rows={4}
                required
              />
            </div>

            {error && (
              <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 text-green-700 text-sm p-3 rounded-md">
                Card created successfully!
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600"
            >
              {isLoading ? 'Creating card...' : 'Create Card'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
