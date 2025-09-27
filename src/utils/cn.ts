import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': ['text-title-h1', 'text-title-h2', 'text-title-h3', 'text-title-h4', 'text-title-h5', 'text-title-h6'],
      'text-color': [
        'text-primary-50', 'text-primary-100', 'text-primary-200', 'text-primary-300', 
        'text-primary-400', 'text-primary-500', 'text-primary-600', 'text-primary-700', 
        'text-primary-800', 'text-primary-900',
        'text-secondary-50', 'text-secondary-100', 'text-secondary-200', 'text-secondary-300',
        'text-secondary-400', 'text-secondary-500', 'text-secondary-600', 'text-secondary-700',
        'text-secondary-800', 'text-secondary-900',
        'text-grayscale-50', 'text-grayscale-100', 'text-grayscale-200', 'text-grayscale-300',
        'text-grayscale-400', 'text-grayscale-500', 'text-grayscale-600', 'text-grayscale-700',
        'text-grayscale-800', 'text-grayscale-900',
        'text-base-black', 'text-base-white',
        'text-status-negative', 'text-status-positive', 'text-status-warning'
      ],
      'bg-color': [
        'bg-primary-50', 'bg-primary-100', 'bg-primary-200', 'bg-primary-300',
        'bg-primary-400', 'bg-primary-500', 'bg-primary-600', 'bg-primary-700',
        'bg-primary-800', 'bg-primary-900',
        'bg-secondary-50', 'bg-secondary-100', 'bg-secondary-200', 'bg-secondary-300',
        'bg-secondary-400', 'bg-secondary-500', 'bg-secondary-600', 'bg-secondary-700',
        'bg-secondary-800', 'bg-secondary-900',
        'bg-grayscale-50', 'bg-grayscale-100', 'bg-grayscale-200', 'bg-grayscale-300',
        'bg-grayscale-400', 'bg-grayscale-500', 'bg-grayscale-600', 'bg-grayscale-700',
        'bg-grayscale-800', 'bg-grayscale-900',
        'bg-base-black', 'bg-base-white'
      ]
    }
  }
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
} 