import { NameCategory, NameEntry, GenerationFilters, GeneratedName, CategoryKey } from '@/types/names';

// Import all name data
import babyNamesData from '@/data/baby-names.json';

// Combine all name data
const allNameData: { [key: string]: NameCategory[] } = {
  baby: babyNamesData.categories,
};

// Function to get names by category
function getNamesByCategory(categoryKey: CategoryKey): NameEntry[] {
  const [mainCategory, subCategory] = categoryKey.split('-');
  
  const categories = allNameData[mainCategory];
  if (!categories) return [];
  
  if (subCategory) {
    const category = categories.find(cat => cat.subcategory === subCategory);
    return category ? category.names : [];
  } else {
    // Return all names from all subcategories
    return categories.flatMap(cat => cat.names);
  }
}

// Function to get all names from all categories
function getAllNames(): NameEntry[] {
  return Object.values(allNameData).flatMap(categories => 
    categories.flatMap(category => category.names)
  );
}

// Function to count syllables in a word (basic implementation)
function countSyllables(word: string): number {
  if (!word) return 0;
  
  word = word.toLowerCase();
  let count = 0;
  let previousWasVowel = false;
  
  for (let i = 0; i < word.length; i++) {
    const isVowel = 'aeiouy'.includes(word[i]);
    if (isVowel && !previousWasVowel) {
      count++;
    }
    previousWasVowel = isVowel;
  }
  
  // Handle silent 'e' at the end
  if (word.endsWith('e') && count > 1) {
    count--;
  }
  
  return Math.max(1, count); // At least 1 syllable
}

// Function to filter names based on criteria
function filterNames(names: NameEntry[], filters: GenerationFilters): NameEntry[] {
  return names.filter(name => {
    // Gender filter
    if (filters.gender && filters.gender !== 'any' && name.gender && name.gender !== filters.gender) {
      return false;
    }
    
    // Starting letter filter
    if (filters.startingLetter && !name.name.toLowerCase().startsWith(filters.startingLetter.toLowerCase())) {
      return false;
    }
    
    // Syllable count filter
    if (filters.syllableCount && filters.syllableCount !== '') {
      const syllableCount = name.syllables || countSyllables(name.name);
      
      if (filters.syllableCount === '4+') {
        if (syllableCount < 4) return false;
      } else {
        const targetCount = parseInt(filters.syllableCount);
        if (syllableCount !== targetCount) return false;
      }
    }
    
    return true;
  });
}

// Function to shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Function to capitalize name properly
function capitalizeName(name: string): string {
  return name.split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}

// Function to get category label
function getCategoryLabel(category: CategoryKey): string {
  const labels: Record<CategoryKey, string> = {
    'baby-indian': 'Indian',
    'baby-chinese': 'Chinese',
    'baby-japanese': 'Japanese',
    'baby-arabic': 'Arabic',
    'baby-african': 'African',
    'baby-irish': 'Irish',
    'baby-biblical': 'Biblical',
    'baby-english': 'English/American',
  };
  return labels[category] || 'Unknown';
}

// Main generation function
export function generateNames(filters: GenerationFilters): GeneratedName[] {
  let names: NameEntry[] = [];
  
  // Get names based on category
  if (filters.category === 'any') {
    names = getAllNames();
  } else {
    names = getNamesByCategory(filters.category as CategoryKey);
  }
  
  // Apply filters
  const filteredNames = filterNames(names, filters);
  
  // If no names match filters, return empty array
  if (filteredNames.length === 0) {
    return [];
  }
  
  // Shuffle and take the requested count
  const shuffledNames = shuffleArray(filteredNames);
  const selectedNames = shuffledNames.slice(0, filters.count);
  
  // Convert to GeneratedName format with IDs
  return selectedNames.map((name, index) => ({
    ...name,
    id: `${Date.now()}-${index}`,
    name: capitalizeName(name.name),
    syllables: name.syllables || countSyllables(name.name),
    category: filters.category === 'any' ? undefined : getCategoryLabel(filters.category as CategoryKey),
  }));
}

// Function to get available categories
export function getAvailableCategories() {
  return [
    { value: 'any', label: '🌍 All Cultures', emoji: '🌍' },
    { value: 'baby-indian', label: '🇮🇳 Indian Names', emoji: '🇮🇳' },
    { value: 'baby-chinese', label: '🇨🇳 Chinese Names', emoji: '🇨🇳' },
    { value: 'baby-japanese', label: '🇯🇵 Japanese Names', emoji: '🇯🇵' },
    { value: 'baby-arabic', label: '🇸🇦 Arabic Names', emoji: '🇸🇦' },
    { value: 'baby-african', label: '🌍 African Names', emoji: '🌍' },
    { value: 'baby-irish', label: '🇮🇪 Irish Names', emoji: '🇮🇪' },
    { value: 'baby-biblical', label: '✝️ Biblical Names', emoji: '✝️' },
    { value: 'baby-english', label: '🇬🇧🇺🇸 English/American Names', emoji: '🇬🇧' },
  ];
}

// Function to get stats for the home page
export function getNameStats() {
  const totalNames = getAllNames().length;
  const categories = Object.keys(allNameData).length;
  
  return {
    categories: categories,
    totalNames: totalNames,
    isFree: true,
    possibilities: '∞',
  };
}
