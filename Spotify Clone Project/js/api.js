/**
 * @fileoverview API wrapper for Melodia
 * @description Handles fetching music data from Jamendo API with fallback
 */

import { formatTime } from './utils.js';

const JAMENDO_CLIENT_ID = '56d30c95';
const JAMENDO_BASE_URL = 'https://api.jamendo.com/v3.0';

export class API {
  /**
   * Map Jamendo track to our song format
   * @param {Object} jamendoTrack - Track from Jamendo API
   * @returns {Object} Formatted song object
   */
  static mapJamendoTrack(jamendoTrack) {
    console.log('Mapping Jamendo track:', jamendoTrack);
    return {
      id: jamendoTrack.id,
      title: jamendoTrack.name || 'Unknown Title',
      artist: jamendoTrack.artist_name || 'Unknown Artist',
      album: jamendoTrack.album_name || 'Unknown Album',
      duration: formatTime(jamendoTrack.duration || 0),
      cover: jamendoTrack.image || jamendoTrack.album_image || 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop',
      audio: jamendoTrack.audio || jamendoTrack.audiodownload || '',
      color: '#1DB954'
    };
  }

  /**
   * Fetch songs from Jamendo API
   * @param {number} limit - Number of songs to fetch
   * @returns {Promise<Array<Object>>} Array of formatted songs
   */
  static async fetchSongs(limit = 30) {
    console.log('Fetching songs from Jamendo API...');
    try {
      const url = `${JAMENDO_BASE_URL}/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=${limit}&include=musicinfo&imagesize=200`;
      console.log('Request URL:', url);
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Jamendo API response:', data);
      
      if (data.headers && data.headers.status === 'failed') {
        console.warn('Jamendo API failed:', data.headers.error_message);
        throw new Error(data.headers.error_message || 'API request failed');
      }

      if (data.results && data.results.length > 0) {
        console.log('Successfully got', data.results.length, 'tracks');
        return data.results.map(track => this.mapJamendoTrack(track));
      }

      throw new Error('No results from API');
    } catch (error) {
      console.error('Error fetching from Jamendo API:', error);
      console.log('Falling back to local data');
      return this.getFallbackSongs();
    }
  }

  /**
   * Search songs on Jamendo API
   * @param {string} query - Search query
   * @param {number} limit - Number of results
   * @returns {Promise<Array<Object>>} Array of formatted songs
   */
  static async searchSongs(query, limit = 20) {
    try {
      const url = `${JAMENDO_BASE_URL}/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=${limit}&include=musicinfo&imagesize=200&search=${encodeURIComponent(query)}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.headers && data.headers.status === 'failed') {
        console.warn('Jamendo API search failed:', data.headers.error_message);
        throw new Error(data.headers.error_message || 'Search failed');
      }

      if (data.results && data.results.length > 0) {
        return data.results.map(track => this.mapJamendoTrack(track));
      }

      return [];
    } catch (error) {
      console.error('Error searching Jamendo API:', error);
      return this.searchFallbackSongs(query);
    }
  }

  /**
   * Search fallback songs locally
   * @param {string} query - Search query
   * @returns {Array<Object>} Filtered fallback songs
   */
  static searchFallbackSongs(query) {
    const fallback = this.getFallbackSongs();
    const lowerQuery = query.toLowerCase();
    return fallback.filter(song => 
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.toLowerCase().includes(lowerQuery) ||
      song.album.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Get fallback songs from local data
   * @returns {Array<Object>} Fallback song array
   */
  static getFallbackSongs() {
    return [
      {
        id: 1,
        title: "Electric Dreams",
        artist: "Neon Pulse",
        album: "Synth Wave",
        duration: "3:45",
        cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        color: "#1DB954"
      },
      {
        id: 2,
        title: "Midnight City",
        artist: "Urban Echo",
        album: "Night Drive",
        duration: "4:12",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        color: "#1A91FF"
      },
      {
        id: 3,
        title: "Digital Love",
        artist: "Pixel Heart",
        album: "Retro Future",
        duration: "5:03",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        color: "#FF6B6B"
      },
      {
        id: 4,
        title: "Cosmic Journey",
        artist: "Stellar Vibe",
        album: "Space Odyssey",
        duration: "3:58",
        cover: "https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        color: "#9B59B6"
      },
      {
        id: 5,
        title: "Neon Lights",
        artist: "City Lights",
        album: "Metropolis",
        duration: "4:21",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        color: "#E91E63"
      },
      {
        id: 6,
        title: "Ocean Waves",
        artist: "Blue Horizon",
        album: "Deep Blue",
        duration: "3:34",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        color: "#00BCD4"
      },
      {
        id: 7,
        title: "Sunset Boulevard",
        artist: "Golden Hour",
        album: "California",
        duration: "4:45",
        cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        color: "#FF9800"
      },
      {
        id: 8,
        title: "Electric Soul",
        artist: "Voltage",
        album: "High Energy",
        duration: "3:52",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        color: "#8BC34A"
      }
    ];
  }
}