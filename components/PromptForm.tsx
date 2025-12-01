import React from 'react';
import { AspectRatio } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  quantity: number;
  setQuantity: (q: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const QUANTITY_OPTIONS = [1, 2, 3, 4, 5, 6];

export const PromptForm: React.FC<PromptFormProps> = ({
  prompt,
  setPrompt,
  aspectRatio,
  setAspectRatio,
  quantity,
  setQuantity,
  onSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-lg mx-auto space-y-6">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">
          Your Vision
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A majestic lion king on a cliff, cinematic lighting..."
          rows={4}
          className="w-full p-3 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 text-light-text-primary dark:text-dark-text-primary"
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
           <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">
              Aspect Ratio
            </label>
            <div className="flex space-x-2">
              {Object.values(AspectRatio).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`flex-1 py-2 px-1 text-xs font-semibold rounded-md transition-colors duration-200 ${
                    aspectRatio === ratio
                      ? 'bg-indigo-600 text-white'
                      : 'bg-light-surface dark:bg-dark-surface hover:bg-light-border dark:hover:bg-dark-border border border-light-border dark:border-dark-border'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
        </div>
        <div>
           <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">
              Number of Images
            </label>
            <div className="flex space-x-2">
              {QUANTITY_OPTIONS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setQuantity(num)}
                  className={`flex-1 py-2 px-1 text-xs font-semibold rounded-md transition-colors duration-200 ${
                    quantity === num
                      ? 'bg-indigo-600 text-white'
                      : 'bg-light-surface dark:bg-dark-surface hover:bg-light-border dark:hover:bg-dark-border border border-light-border dark:border-dark-border'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center px-6 py-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 disabled:bg-indigo-400 disabled:cursor-not-allowed"
      >
        <SparklesIcon className={`mr-2 h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
        {isLoading ? 'Generating...' : `Generate ${quantity} Image${quantity > 1 ? 's' : ''}`}
      </button>
    </form>
  );
};