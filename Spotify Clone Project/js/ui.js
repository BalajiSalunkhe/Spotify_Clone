/**
 * @fileoverview UI rendering and component management
 * @description Handles all DOM creation, rendering, and UI updates
 */

export class UI {
  /**
   * Show a toast notification
   * @param {string} message - Message to display
   * @param {string} type - Toast type ('success', 'error', 'info')
   */
  static showToast(message, type = 'success') {
    try {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.textContent = message;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease forwards';
        setTimeout(() => {
          if (toast.parentNode) {
            toast.remove();
          }
        }, 300);
      }, 3000);
    } catch (error) {
      console.error('Error showing toast:', error);
    }
  }

  /**
   * Create a music card element
   * @param {Object} song - Song object
   * @returns {HTMLElement} Music card DOM element
   */
  static createMusicCard(song) {
    if (!song || !song.id) {
      console.warn('Invalid song object provided to createMusicCard');
      return document.createElement('div');
    }

    const card = document.createElement('div');
    card.className = 'music-card';
    card.dataset.songId = song.id;
    card.innerHTML = `
      <div class="card-cover">
        <img src="${song.cover}" alt="${song.album || 'Album cover'}" loading="lazy">
        <button class="card-play-btn" aria-label="Play ${song.title}">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </button>
      </div>
      <div class="card-title">${song.title || 'Unknown Title'}</div>
      <div class="card-subtitle">${song.artist || 'Unknown Artist'}</div>
    `;
    return card;
  }

  /**
   * Create a quick pick element
   * @param {Object} song - Song object
   * @returns {HTMLElement} Quick pick DOM element
   */
  static createQuickPick(song) {
    if (!song || !song.id) {
      console.warn('Invalid song object provided to createQuickPick');
      return document.createElement('div');
    }

    const pick = document.createElement('div');
    pick.className = 'quick-pick';
    pick.dataset.songId = song.id;
    pick.innerHTML = `
      <img src="${song.cover}" alt="${song.album || 'Album cover'}">
      <span>${song.title || 'Unknown'}</span>
    `;
    return pick;
  }

  /**
   * Create a search result item element
   * @param {Object} song - Song object
   * @returns {HTMLElement} Search item DOM element
   */
  static createSearchItem(song) {
    if (!song || !song.id) {
      console.warn('Invalid song object provided to createSearchItem');
      return document.createElement('div');
    }

    const item = document.createElement('div');
    item.className = 'search-item';
    item.dataset.songId = song.id;
    item.innerHTML = `
      <div class="search-item-cover">
        <img src="${song.cover}" alt="${song.album || 'Album cover'}">
      </div>
      <div class="search-item-info">
        <div class="search-item-title">${song.title || 'Unknown Title'}</div>
        <div class="search-item-artist">${song.artist || 'Unknown'} • ${song.album || 'Unknown'}</div>
      </div>
    `;
    return item;
  }

  /**
   * Create a queue item element
   * @param {Object} song - Song object
   * @param {boolean} isActive - Whether this song is currently playing
   * @returns {HTMLElement} Queue item DOM element
   */
  static createQueueItem(song, isActive = false) {
    if (!song || !song.id) {
      console.warn('Invalid song object provided to createQueueItem');
      return document.createElement('div');
    }

    const item = document.createElement('div');
    item.className = `queue-item ${isActive ? 'active' : ''}`;
    item.dataset.songId = song.id;
    item.innerHTML = `
      <div class="queue-item-cover">
        <img src="${song.cover}" alt="${song.album || 'Album cover'}">
      </div>
      <div class="queue-item-info">
        <div class="queue-item-title">${song.title || 'Unknown Title'}</div>
        <div class="queue-item-artist">${song.artist || 'Unknown'}</div>
      </div>
      <div class="queue-item-duration">${song.duration || '0:00'}</div>
    `;
    return item;
  }

  /**
   * Render music cards into a container
   * @param {HTMLElement} container - Container element
   * @param {Array<Object>} songs - Array of song objects
   */
  static renderCards(container, songs) {
    if (!container) {
      console.warn('Container not provided to renderCards');
      return;
    }

    try {
      container.innerHTML = '';
      
      if (!Array.isArray(songs) || songs.length === 0) {
        return;
      }

      songs.forEach(song => {
        const card = this.createMusicCard(song);
        container.appendChild(card);
      });
    } catch (error) {
      console.error('Error rendering cards:', error);
    }
  }

  /**
   * Render quick picks into a container
   * @param {HTMLElement} container - Container element
   * @param {Array<Object>} songs - Array of song objects
   */
  static renderQuickPicks(container, songs) {
    if (!container) {
      console.warn('Container not provided to renderQuickPicks');
      return;
    }

    try {
      container.innerHTML = '';
      
      if (!Array.isArray(songs) || songs.length === 0) {
        return;
      }

      songs.slice(0, 6).forEach(song => {
        const pick = this.createQuickPick(song);
        container.appendChild(pick);
      });
    } catch (error) {
      console.error('Error rendering quick picks:', error);
    }
  }

  /**
   * Render search results into a container
   * @param {HTMLElement} container - Container element
   * @param {Array<Object>} songs - Array of song objects
   */
  static renderSearchResults(container, songs) {
    if (!container) {
      console.warn('Container not provided to renderSearchResults');
      return;
    }

    try {
      container.innerHTML = '';
      
      if (!Array.isArray(songs)) {
        return;
      }

      songs.forEach(song => {
        const item = this.createSearchItem(song);
        container.appendChild(item);
      });
    } catch (error) {
      console.error('Error rendering search results:', error);
    }
  }

  /**
   * Render queue into a container
   * @param {HTMLElement} container - Container element
   * @param {Array<Object>} queue - Array of song objects
   * @param {number} currentSongId - ID of currently playing song
   */
  static renderQueue(container, queue, currentSongId) {
    if (!container) {
      console.warn('Container not provided to renderQueue');
      return;
    }

    try {
      container.innerHTML = '';
      
      if (!Array.isArray(queue)) {
        return;
      }

      queue.forEach(song => {
        const item = this.createQueueItem(song, song.id === currentSongId);
        container.appendChild(item);
      });
    } catch (error) {
      console.error('Error rendering queue:', error);
    }
  }

  /**
   * Switch between content sections
   * @param {string} sectionId - Section ID to switch to
   */
  static switchSection(sectionId) {
    try {
      const sections = document.querySelectorAll('.content-section');
      sections.forEach(section => {
        section.classList.add('hidden');
      });

      const targetSection = document.getElementById(`${sectionId}-section`);
      if (targetSection) {
        targetSection.classList.remove('hidden');
      }

      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionId) {
          item.classList.add('active');
        }
      });
    } catch (error) {
      console.error('Error switching section:', error);
    }
  }
}