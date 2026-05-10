/**
 * Melodia - Music Player Application
 * Main entry point that initializes all modules and handles app lifecycle
 * @class App
 */

import { API } from './api.js';
import { Player } from './player.js';
import { UI } from './ui.js';
import { Storage } from './storage.js';
import { debounce } from './utils.js';

class App {
  /**
   * Initialize the application
   */
  constructor() {
    this.player = null;
    this.songs = [];
    this.isInitialized = false;
    this.init();
  }

  /**
   * Main initialization sequence
   * Loads data, initializes modules, and sets up UI
   */
  async init() {
    try {
      await this.loadSongs();
      this.initPlayer();
      this.initUI();
      this.initEventListeners();
      this.isInitialized = true;
      this.hideLoadingScreen();
    } catch (error) {
      console.error('Failed to initialize app:', error);
      UI.showToast('Failed to load application', 'error');
    }
  }

  /**
   * Load songs from API or fallback data
   */
  async loadSongs() {
    try {
      this.songs = await API.fetchSongs();
    } catch (error) {
      console.error('Error loading songs:', error);
      this.songs = API.getFallbackSongs();
    }
  }

  /**
   * Initialize music player with loaded songs
   */
  initPlayer() {
    try {
      this.player = new Player();
      this.player.setSongs(this.songs);
    } catch (error) {
      console.error('Error initializing player:', error);
    }
  }

  /**
   * Render initial UI components
   */
  initUI() {
    try {
      this.renderHome();
      this.renderRecentlyPlayed();
    } catch (error) {
      console.error('Error initializing UI:', error);
    }
  }

  /**
   * Hide loading screen and show main app
   */
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const app = document.getElementById('app');
    
    if (loadingScreen && app) {
      setTimeout(() => {
        app.style.opacity = '1';
        loadingScreen.classList.add('hidden');
      }, 500);
    }
  }

  /**
   * Render home section with quick picks and music cards
   */
  renderHome() {
    try {
      const quickPicks = document.getElementById('quick-picks');
      const madeForYou = document.getElementById('made-for-you');
      const trendingNow = document.getElementById('trending-now');

      if (quickPicks) UI.renderQuickPicks(quickPicks, this.songs);
      if (madeForYou) UI.renderCards(madeForYou, this.songs.slice(0, 6));
      if (trendingNow) UI.renderCards(trendingNow, this.songs.slice(2, 8));
    } catch (error) {
      console.error('Error rendering home section:', error);
    }
  }

  /**
   * Render recently played songs from storage
   */
  renderRecentlyPlayed() {
    try {
      const container = document.getElementById('recently-played');
      if (!container) return;

      const recentlyPlayed = Storage.getRecentlyPlayed();
      if (recentlyPlayed.length) {
        UI.renderCards(container, recentlyPlayed.slice(0, 8));
      } else {
        UI.renderCards(container, this.songs.slice(0, 8));
      }
    } catch (error) {
      console.error('Error rendering recently played:', error);
    }
  }

  /**
   * Initialize all event listeners
   */
  initEventListeners() {
    try {
      this.initNavigationListeners();
      this.initSearchListener();
      this.initCardListeners();
      this.initThemeListener();
    } catch (error) {
      console.error('Error initializing event listeners:', error);
    }
  }

  /**
   * Initialize sidebar navigation listeners
   */
  initNavigationListeners() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        if (section) {
          UI.switchSection(section);
          if (section === 'library') {
            this.renderLibrary();
          }
        }
      });
    });
  }

  /**
   * Initialize search input listener with debouncing
   */
  initSearchListener() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', debounce((e) => {
        this.handleSearch(e.target.value);
      }, 500));
    }
  }

  /**
   * Initialize click listeners for music cards and interactive elements
   */
  initCardListeners() {
    document.addEventListener('click', (e) => {
      try {
        const card = e.target.closest('.music-card');
        const quickPick = e.target.closest('.quick-pick');
        const searchItem = e.target.closest('.search-item');
        const queueItem = e.target.closest('.queue-item');

        if (card) {
          e.stopPropagation();
          this.playSongFromElement(card);
        }

        if (quickPick) {
          e.stopPropagation();
          this.playSongFromElement(quickPick);
        }

        if (searchItem) {
          e.stopPropagation();
          this.playSongFromElement(searchItem);
        }

        if (queueItem) {
          e.stopPropagation();
          this.playSongFromElement(queueItem);
        }
      } catch (error) {
        console.error('Error handling card click:', error);
      }
    });
  }

  /**
   * Play song from a DOM element with data-song-id
   */
  playSongFromElement(element) {
    const songId = parseInt(element.dataset.songId);
    const song = this.songs.find(s => s.id === songId);
    if (song && this.player) {
      this.player.playSong(song);
    }
  }

  /**
   * Initialize dark/light mode toggle listener
   */
  initThemeListener() {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.toggleTheme(sunIcon, moonIcon);
      });
    }

    const currentTheme = Storage.getTheme();
    if (currentTheme === 'light' && sunIcon && moonIcon) {
      document.body.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
    }
  }

  /**
   * Toggle between dark and light themes
   */
  toggleTheme(sunIcon, moonIcon) {
    const isDark = document.body.classList.contains('dark-mode');
    
    if (isDark) {
      document.body.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
      if (sunIcon) sunIcon.classList.add('hidden');
      if (moonIcon) moonIcon.classList.remove('hidden');
      Storage.setTheme('light');
    } else {
      document.body.classList.remove('light-mode');
      document.body.classList.add('dark-mode');
      if (sunIcon) sunIcon.classList.remove('hidden');
      if (moonIcon) moonIcon.classList.add('hidden');
      Storage.setTheme('dark');
    }
  }

  /**
   * Handle search functionality with real-time API search
   */
  async handleSearch(query) {
    try {
      if (!query.trim()) {
        UI.switchSection('home');
        return;
      }

      UI.switchSection('search');
      const container = document.getElementById('search-results-container');
      
      if (!container) return;
      
      container.innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
          <div style="font-size: 48px; margin-bottom: 16px; animation: pulse 1s ease-in-out infinite;">🔍</div>
          <p style="color: var(--text-secondary);">Searching...</p>
        </div>
      `;

      const results = await API.searchSongs(query);
      
      if (results.length > 0) {
        UI.renderSearchResults(container, results);
        this.songs = [...this.songs.filter(s => !results.find(r => r.id === s.id)), ...results];
        if (this.player) {
          this.player.setSongs(this.songs);
        }
      } else {
        container.innerHTML = `
          <div style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 64px; margin-bottom: 16px;">🔍</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">No results found</h3>
            <p style="color: var(--text-secondary);">Try searching for something else</p>
          </div>
        `;
      }
    } catch (error) {
      console.error('Error handling search:', error);
      const container = document.getElementById('search-results-container');
      if (container) {
        container.innerHTML = `
          <div style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 64px; margin-bottom: 16px;">⚠️</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">Search failed</h3>
            <p style="color: var(--text-secondary);">Please try again later</p>
          </div>
        `;
      }
    }
  }

  /**
   * Render library section with favorite songs
   */
  renderLibrary() {
    try {
      const container = document.getElementById('library-content');
      if (!container) return;

      const favorites = Storage.getFavorites();
      const favoriteSongs = this.songs.filter(s => favorites.includes(s.id));

      if (favoriteSongs.length) {
        UI.renderCards(container, favoriteSongs);
      } else {
        container.innerHTML = `
          <div style="text-align: center; padding: 60px 20px; grid-column: 1 / -1;">
            <div style="font-size: 64px; margin-bottom: 16px;">❤️</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">No favorites yet</h3>
            <p style="color: var(--text-secondary);">Start liking songs to add them here</p>
          </div>
        `;
      }
    } catch (error) {
      console.error('Error rendering library:', error);
    }
  }
}

/**
 * Initialize app when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  new App();
  
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .then(registration => {
        console.log('Service Worker registered:', registration.scope);
      })
      .catch(error => {
        console.log('Service Worker registration failed:', error);
      });
  }
});