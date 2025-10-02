import { useState, useCallback } from 'react';
import { GenerationFilters, GeneratedName } from '@/types/names';
import { generateNames } from '@/lib/name-generator';

export function useNameGenerator() {
  const [results, setResults] = useState<GeneratedName[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (filters: GenerationFilters) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate some loading time for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const generatedNames = generateNames(filters);
      
      if (generatedNames.length === 0) {
        setError('No names match your current filters. Try adjusting your criteria or selecting a different category.');
        setResults([]);
      } else {
        setResults(generatedNames);
      }
    } catch (err) {
      console.error('Error generating names:', err);
      setError('An error occurred while generating names. Please try again.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    results,
    isLoading,
    error,
    generate,
    clearResults,
  };
}
