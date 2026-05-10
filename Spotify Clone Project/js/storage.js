/**
 * @fileoverview LocalStorage wrapper for Melodia
 * @description Handles all data persistence using LocalStorage
 */

/**
 * Storage keys for LocalStorage
 * @constant
 */
const STORAGE_KEYS = {
  FAVORITES: 'melodia_favorites',
  RECENTLY_PLAYED: 'melodia_recently_played',
  PLAYLISTS: 'melodia_playlists',
  THEME: 'melodia_theme',
  VOLUME: 'melodia_volume'
};

/**
 * Static class for LocalStorage operations
 * @class Storage
 */
export class Storage {
  /**
   * Get an item from LocalStorage
   * @param {string} key - Storage key
   * @param {*} defaultValue - Default value if key not found
   * @returns {*} Parsed value or default
   */
  static get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error getting ${key} from storage:`, error);
      return defaultValue;
    }
  }

  /**
   * Set an item in LocalStorage
   * @param {string} key - Storage key
   * @param {*} value - Value to store
   * @returns {boolean} Success status
   */
  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} in storage:`, error);
      return false;
    }
  }

  /**
   * Remove an item from LocalStorage
   * @param {string} key - Storage key
   * @returns {boolean} Success status
   */
  static remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from storage:`, error);
      return false;
    }
  }

  /**
   * Get all favorite song IDs
   * @returns {Array<number>} Array of song IDs
   */
  static getFavorites() {
    return this.get(STORAGE_KEYS.FAVORITES, []);
  }

  /**
   * Add a song to favorites
   * @param {number} songId - Song ID to add
   * @returns {Array<number>} Updated favorites array
   */
  static addFavorite(songId) {
    const favorites = this.getFavorites();
    if (!favorites.includes(songId)) {
      favorites.push(songId);
      this.set(STORAGE_KEYS.FAVORITES, favorites);
    }
    return favorites;
  }

  /**
   * Remove a song from favorites
   * @param {number} songId - Song ID to remove
   * @returns {Array<number>} Updated favorites array
   */
  static removeFavorite(songId) {
    const favorites = this.getFavorites().filter(id => id !== songId);
    this.set(STORAGE_KEYS.FAVORITES, favorites);
    return favorites;
  }

  /**
   * Check if a song is favorited
   * @param {number} songId - Song ID to check
   * @returns {boolean} True if song is in favorites
   */
  static isFavorite(songId) {
    return this.getFavorites().includes(songId);
  }

  /**
   * Get recently played songs
   * @returns {Array<Object>} Array of song objects
   */
  static getRecentlyPlayed() {
    return this.get(STORAGE_KEYS.RECENTLY_PLAYED, []);
  }

  /**
   * Add a song to recently played
   * @param {Object} song - Song object to add
   * @returns {Array<Object>} Updated recently played array
   */
  static addToRecentlyPlayed(song) {
    if (!song || !song.id) return this.getRecentlyPlayed();
    
    const recentlyPlayed = this.getRecentlyPlayed().filter(s => s.id !== song.id);
    recentlyPlayed.unshift(song);
    this.set(STORAGE_KEYS.RECENTLY_PLAYED, recentlyPlayed.slice(0, 20));
    return recentlyPlayed;
  }

  /**
   * Get all playlists
   * @returns {Array<Object>} Array of playlist objects
   */
  static getPlaylists() {
    return this.get(STORAGE_KEYS.PLAYLISTS, []);
  }

  /**
   * Save playlists to storage
   * @param {Array<Object>} playlists - Array of playlist objects
   */
  static savePlaylists(playlists) {
    this.set(STORAGE_KEYS.PLAYLISTS, playlists);
  }

  /**
   * Get saved theme preference
   * @returns {string} 'dark' or 'light'
   */
  static getTheme() {
    return this.get(STORAGE_KEYS.THEME, 'dark');
  }

  /**
   * Save theme preference
   * @param {string} theme - 'dark' or 'light'
   */
  static setTheme(theme) {
    this.set(STORAGE_KEYS.THEME, theme);
  }

  /**
   * Get saved volume level
   * @returns {number} Volume between 0 and 1
   */
  static getVolume() {
    return this.get(STORAGE_KEYS.VOLUME, 0.7);
  }

  /**
   * Save volume level
   * @param {number} volume - Volume between 0 and 1
   */
  static setVolume(volume) {
    this.set(STORAGE_KEYS.VOLUME, volume);
  }
}