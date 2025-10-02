export interface NameEntry {
  name: string;
  gender?: string;
  syllables?: number;
  meaning?: string;
  origin?: string;
}

export interface NameCategory {
  category: string;
  subcategory?: string;
  names: NameEntry[];
}

export interface GenerationFilters {
  category: string;
  gender?: string;
  startingLetter?: string;
  syllableCount?: string;
  count: number;
}

export interface GeneratedName extends NameEntry {
  id: string;
  isFavorite?: boolean;
}

export type CategoryKey = 
  | 'baby-male'
  | 'baby-female' 
  | 'baby-unisex'
  | 'fantasy-elf'
  | 'fantasy-dwarf'
  | 'fantasy-dragon'
  | 'scifi'
  | 'superhero'
  | 'villain'
  | 'pets'
  | 'mythological'
  | 'username'
  | 'surnames'
  | 'pirate'
  | 'steampunk'
  | 'comedy';
