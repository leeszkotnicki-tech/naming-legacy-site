import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FavoritesSectionProps {
  favoritesHook: ReturnType<typeof import('@/hooks/use-favorites').useFavorites>;
}

export function FavoritesSection({ favoritesHook }: FavoritesSectionProps) {
  const { favorites, removeFavorite, clearFavorites } = favoritesHook;
  const { toast } = useToast();

  const handleRemoveFavorite = (nameId: string, name: string) => {
    removeFavorite(nameId);
    toast({
      title: "Removed from Favorites",
      description: `"${name}" has been removed from your favorites.`,
    });
  };

  const handleClearAll = () => {
    if (favorites.length === 0) return;
    
    clearFavorites();
    toast({
      title: "Favorites Cleared",
      description: "All favorites have been removed.",
    });
  };

  return (
    <Card className="shadow-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Heart className="w-5 h-5 text-destructive fill-destructive" />
            Favorites
            <span className="text-sm text-muted-foreground" data-testid="text-favorites-count">
              ({favorites.length})
            </span>
          </h3>
          {favorites.length > 0 && (
            <Button 
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-sm text-muted-foreground hover:text-foreground"
              data-testid="button-clear-favorites"
            >
              Clear All
            </Button>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        {favorites.length === 0 ? (
          <div className="text-center py-8" data-testid="empty-favorites">
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              No favorites yet. Click the heart icon on any name to save it here.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2" data-testid="favorites-list">
            {favorites.map((favorite) => (
              <div
                key={favorite.id}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full border border-border hover:border-primary transition-colors group"
                data-testid={`favorite-item-${favorite.id}`}
              >
                <span className="font-medium" data-testid={`text-favorite-name-${favorite.id}`}>
                  {favorite.name}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveFavorite(favorite.id, favorite.name)}
                  className="p-0.5 h-auto hover:bg-destructive/10 rounded transition-colors"
                  title="Remove from favorites"
                  data-testid={`button-remove-favorite-${favorite.id}`}
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-destructive transition-colors" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
