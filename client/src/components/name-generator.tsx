import { useState } from 'react';
import { GenerationFilters } from '@/types/names';
import { useNameGenerator } from '@/hooks/use-name-generator';
import { useFavorites } from '@/hooks/use-favorites';
import { ControlsPanel } from './controls-panel';
import { ResultsPanel } from './results-panel';
import { FavoritesSection } from './favorites-section';
import { NameShowdown } from './name-showdown';
import { Button } from './ui/button';
import { Gamepad2 } from 'lucide-react';
import { Card } from './ui/card';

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
  const [showdownActive, setShowdownActive] = useState(false);
  const [showdownNames, setShowdownNames] = useState<typeof results>([]);

  const handleGenerate = () => {
    generate(filters);
  };

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    clearResults();
  };

  const handleStartShowdown = (namesSource: 'results' | 'favorites') => {
    const names = namesSource === 'results' ? results : favoritesHook.favorites;
    if (names.length < 2) return;
    setShowdownNames(names);
    setShowdownActive(true);
  };

  const handleSaveWinner = (winner: typeof results[0]) => {
    if (!favoritesHook.isFavorite(winner.id)) {
      favoritesHook.toggleFavorite(winner);
    }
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

        {/* Name Showdown Game Card */}
        {(results.length >= 2 || favoritesHook.favorites.length >= 2) && (
          <Card className="p-6 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-2 border-primary/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Can't decide? Play Name Showdown!</h3>
                  <p className="text-sm text-muted-foreground">Find your perfect name through an exciting tournament</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap justify-center">
                {results.length >= 2 && (
                  <Button
                    onClick={() => handleStartShowdown('results')}
                    className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                    data-testid="button-showdown-results"
                  >
                    <Gamepad2 className="w-4 h-4 mr-2" />
                    Play with Results
                  </Button>
                )}
                {favoritesHook.favorites.length >= 2 && (
                  <Button
                    onClick={() => handleStartShowdown('favorites')}
                    variant="outline"
                    className="border-primary/50 hover:bg-primary/10"
                    data-testid="button-showdown-favorites"
                  >
                    <Gamepad2 className="w-4 h-4 mr-2" />
                    Play with Favorites
                  </Button>
                )}
              </div>
            </div>
          </Card>
        )}

        <FavoritesSection favoritesHook={favoritesHook} />

        {/* Ad Placeholder */}
        <div className="bg-muted/30 border border-border rounded-xl p-6 text-center">
          <p className="text-sm text-muted-foreground">{/* AD SPACE */}</p>
        </div>
      </div>
      
      {/* Name Showdown Game Modal */}
      {showdownActive && (
        <NameShowdown
          names={showdownNames}
          onClose={() => setShowdownActive(false)}
          onSaveWinner={handleSaveWinner}
        />
      )}
    </div>
  );
}
