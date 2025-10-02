import { NameCategory, NameEntry, GenerationFilters, GeneratedName, CategoryKey } from '@/types/names';

// Import all name data
import babyNamesData from '@/data/baby-names.json';
import fantasyNamesData from '@/data/fantasy-names.json';
import scifiNamesData from '@/data/scifi-names.json';
import petNamesData from '@/data/pet-names.json';
import superheroNamesData from '@/data/superhero-names.json';
import mythologicalNamesData from '@/data/mythological-names.json';
import usernameNamesData from '@/data/username-names.json';
import surnameNamesData from '@/data/surname-names.json';
import pirateNamesData from '@/data/pirate-names.json';
import steampunkNamesData from '@/data/steampunk-names.json';
import comedyNamesData from '@/data/comedy-names.json';

// Combine all name data
const allNameData: { [key: string]: NameCategory[] } = {
  baby: babyNamesData.categories,
  fantasy: fantasyNamesData.categories,
  scifi: scifiNamesData.categories,
  pets: petNamesData.categories,
  superhero: superheroNamesData.categories,
  mythological: mythologicalNamesData.categories,
  username: usernameNamesData.categories,
  surnames: surnameNamesData.categories,
  pirate: pirateNamesData.categories,
  steampunk: steampunkNamesData.categories,
  comedy: comedyNamesData.categories,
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
  }));
}

// Function to get available categories
export function getAvailableCategories() {
  return [
    { value: 'any', label: '🎲 Any Category', emoji: '🎲' },
    { value: 'baby-male', label: '👶 Baby Names (Male)', emoji: '👶' },
    { value: 'baby-female', label: '👧 Baby Names (Female)', emoji: '👧' },
    { value: 'baby-unisex', label: '🧸 Baby Names (Unisex)', emoji: '🧸' },
    { value: 'fantasy-elf', label: '🧝 Fantasy (Elf)', emoji: '🧝' },
    { value: 'fantasy-dwarf', label: '⚒️ Fantasy (Dwarf)', emoji: '⚒️' },
    { value: 'fantasy-dragon', label: '🐉 Fantasy (Dragon)', emoji: '🐉' },
    { value: 'scifi', label: '🚀 Sci-Fi / Space', emoji: '🚀' },
    { value: 'superhero', label: '🦸 Superhero', emoji: '🦸' },
    { value: 'villain', label: '🦹 Villain', emoji: '🦹' },
    { value: 'pets', label: '🐾 Pet Names', emoji: '🐾' },
    { value: 'mythological', label: '⚡ Mythological', emoji: '⚡' },
    { value: 'username', label: '🎮 Username / Gamer Tag', emoji: '🎮' },
    { value: 'surnames', label: '📛 Surnames', emoji: '📛' },
    { value: 'pirate', label: '🏴‍☠️ Pirate Names', emoji: '🏴‍☠️' },
    { value: 'steampunk', label: '⚙️ Steampunk', emoji: '⚙️' },
    { value: 'comedy', label: '😂 Comedy / Funny', emoji: '😂' },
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
