import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Download, Share2, Copy, Heart, Lightbulb } from 'lucide-react';
import { GeneratedName } from '@/types/names';
import { downloadAsText, downloadAsCSV, copyToClipboard, createShareText } from '@/lib/file-utils';
import { useToast } from '@/hooks/use-toast';

interface ResultsPanelProps {
  results: GeneratedName[];
  isLoading: boolean;
  error: string | null;
  onClearFilters: () => void;
  favoritesHook: ReturnType<typeof import('@/hooks/use-favorites').useFavorites>;
}

export function ResultsPanel({ results, isLoading, error, onClearFilters, favoritesHook }: ResultsPanelProps) {
  const { isFavorite, toggleFavorite } = favoritesHook;
  const { toast } = useToast();

  const handleDownloadTXT = () => {
    if (results.length === 0) return;
    downloadAsText(results);
    toast({
      title: "Download Started",
      description: "Your names are being downloaded as a TXT file.",
    });
  };

  const handleDownloadCSV = () => {
    if (results.length === 0) return;
    downloadAsCSV(results);
    toast({
      title: "Download Started", 
      description: "Your names are being downloaded as a CSV file.",
    });
  };

  const handleShare = async () => {
    if (results.length === 0) return;
    
    const shareText = createShareText(results);
    const success = await copyToClipboard(shareText);
    
    if (success) {
      toast({
        title: "Copied to Clipboard",
        description: "Share text has been copied to your clipboard.",
      });
    } else {
      toast({
        title: "Copy Failed",
        description: "Unable to copy to clipboard. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCopyName = async (name: string) => {
    const success = await copyToClipboard(name);
    
    if (success) {
      toast({
        title: "Copied!",
        description: `"${name}" has been copied to your clipboard.`,
      });
    } else {
      toast({
        title: "Copy Failed",
        description: "Unable to copy to clipboard. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleToggleFavorite = (name: GeneratedName) => {
    const wasFavorited = toggleFavorite(name);
    
    toast({
      title: wasFavorited ? "Added to Favorites" : "Removed from Favorites",
      description: `"${name.name}" ${wasFavorited ? 'added to' : 'removed from'} your favorites.`,
    });
  };

  const renderEmptyState = () => (
    <div className="text-center py-12" data-testid="empty-state">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
        <Lightbulb className="w-8 h-8 text-muted-foreground" />
      </div>
      <h4 className="text-lg font-semibold mb-2">Ready to Generate!</h4>
      <p className="text-muted-foreground max-w-md mx-auto">
        Select your preferences and click "Generate Names" to get started. 
        Your custom name list will appear here.
      </p>
    </div>
  );

  const renderLoadingState = () => (
    <div className="space-y-3" data-testid="loading-state">
      {Array(5).fill(0).map((_, i) => (
        <div key={i} className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
          <Skeleton className="h-4 w-1/3" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderErrorState = () => (
    <div className="text-center py-12" data-testid="error-state">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-destructive/10 rounded-full mb-4">
        <FileText className="w-8 h-8 text-destructive" />
      </div>
      <h4 className="text-lg font-semibold mb-2 text-destructive">No Names Found</h4>
      <p className="text-muted-foreground max-w-md mx-auto mb-4">
        {error}
      </p>
      <Button 
        onClick={onClearFilters}
        className="bg-primary text-primary-foreground hover:bg-primary/90"
        data-testid="button-clear-filters-error"
      >
        Clear Filters
      </Button>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-2" data-testid="results-list">
      {results.map((name, index) => (
        <div 
          key={name.id}
          className="group flex items-center justify-between p-4 bg-accent/30 hover:bg-accent rounded-lg transition-all border border-transparent hover:border-border animate-slide-in"
          data-testid={`result-item-${index}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground w-8">
              #{index + 1}
            </span>
            <div className="flex flex-col">
              <span className="font-medium text-lg" data-testid={`text-name-${index}`}>
                {name.name}
              </span>
              {name.meaning && /[\u4E00-\u9FFF]/.test(name.meaning) && (
                <span className="text-sm text-muted-foreground">
                  {name.meaning}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleCopyName(name.name)}
              className="p-2 hover:bg-background rounded-lg"
              title="Copy to clipboard"
              data-testid={`button-copy-${index}`}
            >
              <Copy className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleToggleFavorite(name)}
              className="p-2 hover:bg-background rounded-lg"
              title={isFavorite(name.id) ? "Remove from favorites" : "Add to favorites"}
              data-testid={`button-favorite-${index}`}
            >
              <Heart 
                className={`w-4 h-4 ${isFavorite(name.id) ? 'fill-destructive text-destructive' : ''}`} 
              />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Card className="shadow-lg">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="w-6 h-6 text-secondary" />
              Generated Names
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              <span data-testid="text-results-count">{results.length}</span> names generated
            </p>
          </div>

          {/* Action Buttons */}
          {results.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="outline"
                size="sm"
                onClick={handleDownloadTXT}
                className="inline-flex items-center gap-2"
                data-testid="button-download-txt"
              >
                <Download className="w-4 h-4" />
                TXT
              </Button>
              <Button 
                variant="outline"
                size="sm"
                onClick={handleDownloadCSV}
                className="inline-flex items-center gap-2"
                data-testid="button-download-csv"
              >
                <Download className="w-4 h-4" />
                CSV
              </Button>
              <Button 
                size="sm"
                onClick={handleShare}
                className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        {isLoading && renderLoadingState()}
        {!isLoading && error && renderErrorState()}
        {!isLoading && !error && results.length === 0 && renderEmptyState()}
        {!isLoading && !error && results.length > 0 && renderResults()}
      </CardContent>
    </Card>
  );
}
