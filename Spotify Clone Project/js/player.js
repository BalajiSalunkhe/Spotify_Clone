import { formatTime, shuffleArray } from './utils.js';
import { Storage } from './storage.js';
import { UI } from './ui.js';
import { Visualizer } from './visualizer.js';

export class Player {
  constructor() {
    this.audio = document.getElementById('audio-element');
    this.songs = [];
    this.queue = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.isShuffle = false;
    this.repeatMode = 0;
    this.visualizer = new Visualizer('visualizer');

    this.initElements();
    this.initEventListeners();
    this.loadSavedState();
  }

  initElements() {
    this.playBtn = document.getElementById('play-btn');
    this.playIcon = document.getElementById('play-icon');
    this.pauseIcon = document.getElementById('pause-icon');
    this.prevBtn = document.getElementById('prev-btn');
    this.nextBtn = document.getElementById('next-btn');
    this.shuffleBtn = document.getElementById('shuffle-btn');
    this.repeatBtn = document.getElementById('repeat-btn');
    this.likeBtn = document.getElementById('like-btn');
    this.volumeBtn = document.getElementById('volume-btn');
    this.queueBtn = document.getElementById('queue-btn');
    this.volumeHigh = document.getElementById('volume-high');
    this.volumeLow = document.getElementById('volume-low');
    this.volumeMute = document.getElementById('volume-mute');

    this.progressBar = document.getElementById('progress-bar');
    this.progressFill = document.getElementById('progress-fill');
    this.progressHandle = document.getElementById('progress-handle');
    this.currentTimeEl = document.getElementById('current-time');
    this.totalTimeEl = document.getElementById('total-time');

    this.volumeBar = document.getElementById('volume-fill').parentElement;
    this.volumeFill = document.getElementById('volume-fill');
    this.volumeHandle = document.getElementById('volume-handle');

    this.playerCover = document.getElementById('player-cover').querySelector('img');
    this.playerTitle = document.getElementById('player-title');
    this.playerArtist = document.getElementById('player-artist');

    this.queueModal = document.getElementById('queue-modal');
    this.queueList = document.getElementById('queue-list');
    this.closeQueueBtn = document.getElementById('close-queue');
  }

  initEventListeners() {
    this.playBtn.addEventListener('click', () => this.togglePlay());
    this.prevBtn.addEventListener('click', () => this.playPrev());
    this.nextBtn.addEventListener('click', () => this.playNext());
    this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
    this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
    this.likeBtn.addEventListener('click', () => this.toggleLike());
    this.volumeBtn.addEventListener('click', () => this.toggleMute());
    this.queueBtn.addEventListener('click', () => this.openQueue());
    this.closeQueueBtn.addEventListener('click', () => this.closeQueue());
    this.queueModal.addEventListener('click', (e) => {
      if (e.target === this.queueModal) this.closeQueue();
    });

    this.progressBar.addEventListener('click', (e) => this.seek(e));
    this.volumeBar.addEventListener('click', (e) => this.setVolumeFromEvent(e));

    let isDraggingProgress = false;
    this.progressBar.addEventListener('mousedown', () => isDraggingProgress = true);
    document.addEventListener('mouseup', () => isDraggingProgress = false);
    document.addEventListener('mousemove', (e) => {
      if (isDraggingProgress) this.seek(e);
    });

    let isDraggingVolume = false;
    this.volumeBar.addEventListener('mousedown', () => isDraggingVolume = true);
    document.addEventListener('mouseup', () => isDraggingVolume = false);
    document.addEventListener('mousemove', (e) => {
      if (isDraggingVolume) this.setVolumeFromEvent(e);
    });

    this.audio.addEventListener('timeupdate', () => this.updateProgress());
    this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
    this.audio.addEventListener('ended', () => this.handleEnded());
    this.audio.addEventListener('play', () => this.onPlay());
    this.audio.addEventListener('pause', () => this.onPause());

    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }

  loadSavedState() {
    const savedVolume = Storage.getVolume();
    this.setVolume(savedVolume);

    const savedTheme = Storage.getTheme();
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
    }
  }

  setSongs(songs) {
    this.songs = songs;
    this.queue = [...songs];
  }

  playSong(song) {
    this.currentIndex = this.queue.findIndex(s => s.id === song.id);
    if (this.currentIndex === -1) {
      this.queue.unshift(song);
      this.currentIndex = 0;
    }

    this.audio.src = song.audio;
    this.audio.play();
    this.updatePlayerUI(song);
    this.updateLikeButton(song.id);
    Storage.addToRecentlyPlayed(song);
  }

  togglePlay() {
    if (!this.queue.length) return;

    if (this.isPlaying) {
      this.audio.pause();
    } else {
      if (!this.audio.src && this.queue.length) {
        this.playSong(this.queue[0]);
      } else {
        this.audio.play();
      }
    }
  }

  onPlay() {
    this.isPlaying = true;
    this.playIcon.classList.add('hidden');
    this.pauseIcon.classList.remove('hidden');
    this.visualizer.start();
  }

  onPause() {
    this.isPlaying = false;
    this.playIcon.classList.remove('hidden');
    this.pauseIcon.classList.add('hidden');
    this.visualizer.stop();
  }

  playPrev() {
    if (this.audio.currentTime > 3) {
      this.audio.currentTime = 0;
      return;
    }

    this.currentIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
    this.playSong(this.queue[this.currentIndex]);
  }

  playNext() {
    if (this.isShuffle) {
      this.currentIndex = Math.floor(Math.random() * this.queue.length);
    } else {
      this.currentIndex = (this.currentIndex + 1) % this.queue.length;
    }
    this.playSong(this.queue[this.currentIndex]);
  }

  toggleShuffle() {
    this.isShuffle = !this.isShuffle;
    this.shuffleBtn.classList.toggle('active', this.isShuffle);
    UI.showToast(this.isShuffle ? 'Shuffle enabled' : 'Shuffle disabled');
  }

  toggleRepeat() {
    this.repeatMode = (this.repeatMode + 1) % 3;
    this.repeatBtn.classList.toggle('active', this.repeatMode > 0);

    let message;
    switch (this.repeatMode) {
      case 0:
        message = 'Repeat off';
        this.repeatBtn.style.color = '';
        break;
      case 1:
        message = 'Repeat all';
        break;
      case 2:
        message = 'Repeat one';
        this.repeatBtn.style.color = 'var(--primary)';
        break;
    }
    UI.showToast(message);
  }

  toggleLike() {
    if (!this.queue.length) return;

    const song = this.queue[this.currentIndex];
    const isFav = Storage.isFavorite(song.id);

    if (isFav) {
      Storage.removeFavorite(song.id);
      UI.showToast('Removed from favorites');
    } else {
      Storage.addFavorite(song.id);
      UI.showToast('Added to favorites');
    }

    this.updateLikeButton(song.id);
  }

  updateLikeButton(songId) {
    const isFav = Storage.isFavorite(songId);
    this.likeBtn.classList.toggle('active', isFav);
  }

  toggleMute() {
    if (this.audio.volume > 0) {
      this.previousVolume = this.audio.volume;
      this.setVolume(0);
    } else {
      this.setVolume(this.previousVolume || 0.7);
    }
  }

  setVolume(volume) {
    volume = Math.max(0, Math.min(1, volume));
    this.audio.volume = volume;
    Storage.setVolume(volume);

    this.volumeFill.style.width = `${volume * 100}%`;

    this.volumeHigh.classList.add('hidden');
    this.volumeLow.classList.add('hidden');
    this.volumeMute.classList.add('hidden');

    if (volume === 0) {
      this.volumeMute.classList.remove('hidden');
    } else if (volume < 0.5) {
      this.volumeLow.classList.remove('hidden');
    } else {
      this.volumeHigh.classList.remove('hidden');
    }
  }

  setVolumeFromEvent(e) {
    const rect = this.volumeBar.getBoundingClientRect();
    const volume = (e.clientX - rect.left) / rect.width;
    this.setVolume(volume);
  }

  seek(e) {
    if (!this.audio.duration) return;
    const rect = this.progressBar.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    this.audio.currentTime = percent * this.audio.duration;
  }

  updateProgress() {
    const percent = (this.audio.currentTime / this.audio.duration) * 100 || 0;
    this.progressFill.style.width = `${percent}%`;
    this.currentTimeEl.textContent = formatTime(this.audio.currentTime);
  }

  updateDuration() {
    this.totalTimeEl.textContent = formatTime(this.audio.duration);
  }

  handleEnded() {
    if (this.repeatMode === 2) {
      this.audio.currentTime = 0;
      this.audio.play();
    } else if (this.repeatMode === 1 || this.currentIndex < this.queue.length - 1) {
      this.playNext();
    }
  }

  updatePlayerUI(song) {
    this.playerCover.src = song.cover;
    this.playerTitle.textContent = song.title;
    this.playerArtist.textContent = song.artist;
  }

  openQueue() {
    UI.renderQueue(this.queueList, this.queue, this.queue[this.currentIndex]?.id);
    this.queueModal.classList.remove('hidden');
  }

  closeQueue() {
    this.queueModal.classList.add('hidden');
  }

  handleKeyboard(e) {
    if (e.target.tagName === 'INPUT') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();
        this.togglePlay();
        break;
      case 'ArrowLeft':
        if (e.ctrlKey || e.metaKey) {
          this.playPrev();
        } else {
          this.audio.currentTime = Math.max(0, this.audio.currentTime - 5);
        }
        break;
      case 'ArrowRight':
        if (e.ctrlKey || e.metaKey) {
          this.playNext();
        } else {
          this.audio.currentTime = Math.min(this.audio.duration, this.audio.currentTime + 5);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.setVolume(Math.min(1, this.audio.volume + 0.1));
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.setVolume(Math.max(0, this.audio.volume - 0.1));
        break;
      case 'KeyM':
        this.toggleMute();
        break;
      case 'KeyS':
        this.toggleShuffle();
        break;
      case 'KeyR':
        this.toggleRepeat();
        break;
    }
  }
}