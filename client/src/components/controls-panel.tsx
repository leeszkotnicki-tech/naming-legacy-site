import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Settings, Zap } from 'lucide-react';
import { GenerationFilters } from '@/types/names';
import { getAvailableCategories } from '@/lib/name-generator';

interface ControlsPanelProps {
  filters: GenerationFilters;
  onFiltersChange: (filters: GenerationFilters) => void;
  onGenerate: () => void;
  onClearFilters: () => void;
  isLoading?: boolean;
}

export function ControlsPanel({
  filters,
  onFiltersChange,
  onGenerate,
  onClearFilters,
  isLoading = false
}: ControlsPanelProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [selectedGender, setSelectedGender] = useState('any');
  
  const categories = getAvailableCategories();
  
  const handleCategoryChange = (value: string) => {
    onFiltersChange({ ...filters, category: value });
  };
  
  const handleGenderChange = (value: string) => {
    setSelectedGender(value);
    onFiltersChange({ ...filters, gender: value });
  };
  
  const handleStartingLetterChange = (value: string) => {
    onFiltersChange({ ...filters, startingLetter: value === 'any' ? '' : value });
  };
  
  const handleSyllableCountChange = (value: string) => {
    onFiltersChange({ ...filters, syllableCount: value === 'any' ? '' : value });
  };
  
  const handleCountChange = (value: number[]) => {
    onFiltersChange({ ...filters, count: value[0] });
  };
  
  const genderButtons = [
    { value: 'any', label: 'Any' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'unisex', label: 'Unisex' },
  ];
  
  const alphabet = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Generator Settings</h3>
          </div>

          {/* Category Selection */}
          <div className="mb-6">
            <Label htmlFor="category" className="block text-sm font-medium mb-2">
              Category <span className="text-destructive">*</span>
            </Label>
            <Select 
              value={filters.category}
              onValueChange={handleCategoryChange}
              data-testid="select-category"
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Filters */}
          <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
            <CollapsibleTrigger 
              className="flex items-center justify-between w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border-t border-border pt-6"
              data-testid="button-toggle-filters"
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Advanced Filters
              </div>
              <ChevronDown className={`w-4 h-4 transform transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>

            <CollapsibleContent className="mt-4 space-y-4">
              {/* Gender Filter */}
              <div>
                <Label className="block text-sm font-medium mb-2">Gender</Label>
                <div className="grid grid-cols-2 gap-2">
                  {genderButtons.map(button => (
                    <Button
                      key={button.value}
                      variant={selectedGender === button.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleGenderChange(button.value)}
                      className="text-xs"
                      data-testid={`button-gender-${button.value}`}
                    >
                      {button.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Starting Letter */}
              <div>
                <Label htmlFor="startingLetter" className="block text-sm font-medium mb-2">
                  Starting Letter
                </Label>
                <Select 
                  value={filters.startingLetter || 'any'} 
                  onValueChange={handleStartingLetterChange}
                  data-testid="select-starting-letter"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any Letter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Letter</SelectItem>
                    {alphabet.map(letter => (
                      <SelectItem key={letter} value={letter}>
                        {letter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Syllable Count */}
              <div>
                <Label htmlFor="syllableCount" className="block text-sm font-medium mb-2">
                  Syllables
                </Label>
                <Select 
                  value={filters.syllableCount || 'any'} 
                  onValueChange={handleSyllableCountChange}
                  data-testid="select-syllables"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any Count" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Count</SelectItem>
                    <SelectItem value="1">1 Syllable</SelectItem>
                    <SelectItem value="2">2 Syllables</SelectItem>
                    <SelectItem value="3">3 Syllables</SelectItem>
                    <SelectItem value="4+">4+ Syllables</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Number of Names Slider */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="nameCount" className="text-sm font-medium">
                Number of Names
              </Label>
              <span className="text-sm font-mono bg-accent px-2 py-1 rounded" data-testid="text-name-count">
                {filters.count}
              </span>
            </div>
            <Slider
              value={[filters.count]}
              onValueChange={handleCountChange}
              max={50}
              min={1}
              step={1}
              className="w-full"
              data-testid="slider-name-count"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>1</span>
              <span>25</span>
              <span>50</span>
            </div>
          </div>

          {/* Generate Button */}
          <Button 
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            data-testid="button-generate"
          >
            <Zap className="w-5 h-5 mr-2" />
            {isLoading ? 'Generating...' : 'Generate Names'}
          </Button>

          {/* Clear Filters Button */}
          <Button 
            variant="ghost"
            onClick={onClearFilters}
            className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground"
            data-testid="button-clear-filters"
          >
            Clear All Filters
          </Button>
        </CardContent>
      </Card>

      {/* Ad Placeholder */}
      <Card className="bg-muted/30">
        <CardContent className="p-6 text-center">
          <p className="text-sm text-muted-foreground">{/* AD SPACE */}</p>
        </CardContent>
      </Card>
    </div>
  );
}
