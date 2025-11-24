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
  category?: string;
}

export type CategoryKey = 
  | 'baby-indian'
  | 'baby-chinese' 
  | 'baby-japanese'
  | 'baby-arabic'
  | 'baby-african'
  | 'baby-irish'
  | 'baby-biblical'
  | 'baby-english';
