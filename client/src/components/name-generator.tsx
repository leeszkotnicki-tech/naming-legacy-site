import { useState } from 'react';
import { GenerationFilters } from '@/types/names';
import { useNameGenerator } from '@/hooks/use-name-generator';
import { useFavorites } from '@/hooks/use-favorites';
import { ControlsPanel } from './controls-panel';
import { ResultsPanel } from './results-panel';
import { FavoritesSection } from './favorites-section';

const defaultFilters: GenerationFilters = {
  category: 'any',
  gender: 'any',
  startingLetter: '',
  syllableCount: '',
  count: 10,
};

export function NameGenerator() {
  const [filters, setFilters] = useState<GenerationFilters>(defaultFilters);
  const { results, isLoading, error, generate, clearResults } = useNameGenerator();
  const favoritesHook = useFavorites();

  const handleGenerate = () => {
    generate(filters);
  };

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    clearResults();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Left Column: Controls */}
      <div className="lg:col-span-1">
        <div className="sticky top-24">
          <ControlsPanel
            filters={filters}
            onFiltersChange={setFilters}
            onGenerate={handleGenerate}
            onClearFilters={handleClearFilters}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Right Column: Results */}
      <div className="lg:col-span-2 space-y-6">
        <ResultsPanel
          results={results}
          isLoading={isLoading}
          error={error}
          onClearFilters={handleClearFilters}
          favoritesHook={favoritesHook}
        />

        <FavoritesSection favoritesHook={favoritesHook} />

        {/* Ad Placeholder */}
        <div className="bg-muted/30 border border-border rounded-xl p-6 text-center">
          <p className="text-sm text-muted-foreground">{/* AD SPACE */}</p>
        </div>
      </div>
    </div>
  );
}
