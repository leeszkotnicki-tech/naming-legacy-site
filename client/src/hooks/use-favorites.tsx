import { useState, useEffect } from 'react';
import { GeneratedName } from '@/types/names';

const FAVORITES_STORAGE_KEY = 'random-name-chaos-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<GeneratedName[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, [favorites]);

  const addFavorite = (name: GeneratedName) => {
    setFavorites(prev => {
      // Check if already favorited
      if (prev.some(fav => fav.id === name.id)) {
        return prev;
      }
      return [...prev, { ...name, isFavorite: true }];
    });
  };

  const removeFavorite = (nameId: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== nameId));
  };

  const toggleFavorite = (name: GeneratedName) => {
    const wasFavorited = favorites.some(fav => fav.id === name.id);
    if (wasFavorited) {
      removeFavorite(name.id);
      return false;
    } else {
      addFavorite(name);
      return true;
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const isFavorite = (nameId: string) => {
    return favorites.some(fav => fav.id === nameId);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    isFavorite,
  };
}
