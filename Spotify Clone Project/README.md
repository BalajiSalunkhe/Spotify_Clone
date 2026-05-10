# 🎵 Melodia - Spotify Clone

A **resume-worthy**, modern music streaming web app inspired by Spotify. Built entirely with **HTML5, CSS3, and Vanilla JavaScript** — no frameworks required!

---

## ✨ Features

### 🎶 Core Music Player
- **Play/Pause** - Control playback with smooth transitions
- **Next/Previous** - Navigate through your queue
- **Shuffle & Repeat** - Multiple playback modes (Off/All/One)
- **Progress Bar** - Seek to any position in the track
- **Volume Control** - Adjustable volume with mute toggle
- **Time Display** - Real-time current and total duration

### 📱 Modern UI/UX
- **Dark/Light Mode** - Beautiful theme switch with smooth animations
- **Responsive Design** - Mobile-first, works perfectly on all devices
- **Audio Visualizer** - Canvas-powered animated visualizer
- **Queue Management** - View and manage your playback queue
- **Favorites System** - Like songs and persist with LocalStorage
- **Recently Played** - Automatically tracks your listening history

### 🔍 Search & Navigation
- **Live Search** - Debounced search with instant filtering
- **Sidebar Navigation** - Home, Search, and Library sections
- **Music Cards** - Beautiful animated cards with hover effects
- **Quick Picks** - Fast access to popular tracks

### ⌨️ Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Play/Pause |
| `←` / `→` | Seek ±5 seconds |
| `Ctrl/Cmd + ←` / `→` | Previous/Next track |
| `↑` / `↓` | Volume ±10% |
| `M` | Mute/Unmute |
| `S` | Toggle Shuffle |
| `R` | Toggle Repeat |

### 🚀 Advanced Features
- **PWA Support** - Installable as a desktop/mobile app
- **Offline Support** - Service Worker for caching
- **LocalStorage Persistence** - Favorites, theme, volume, history
- **Smooth Animations** - Micro-interactions and transitions
- **Custom Scrollbar** - Beautiful, styled scrollbars
- **SEO Optimized** - Meta tags and social sharing cards

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Modern styling (Variables, Flexbox, Grid) |
| **Vanilla JavaScript** | ES6+ modules, Classes, Async/Await |
| **Canvas API** | Audio visualizer |
| **LocalStorage** | Data persistence |
| **Service Workers** | PWA and offline support |
| **Fetch API** | Data loading |
| **Intersection Observer** | (Ready for lazy loading) |

---

## 📁 Project Structure

```
melodia/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── service-worker.js       # Offline support
├── README.md               # This file
│
├── assets/                 # Static assets
│   ├── images/
│   ├── icons/
│   ├── audio/
│   └── fonts/
│
├── css/                    # Stylesheets
│   ├── style.css          # CSS variables & base styles
│   ├── components.css     # UI components
│   ├── animations.css     # Animations & utilities
│   └── responsive.css     # Media queries
│
├── js/                     # JavaScript modules
│   ├── app.js             # Main app entry point
│   ├── player.js          # Music player core
│   ├── ui.js              # UI rendering & components
│   ├── storage.js         # LocalStorage wrapper
│   ├── api.js             # Data fetching
│   ├── visualizer.js      # Canvas visualizer
│   └── utils.js           # Utility functions
│
└── data/
    └── songs.json         # Mock song data
```

---

## 🚀 Getting Started

### Prerequisites
You need a local web server to run this project (ES modules require HTTP/HTTPS).

### Option 1: VS Code Live Server (Recommended)
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
2. Right-click `index.html` → **Open with Live Server**
3. The app opens at `http://127.0.0.1:5500`

### Option 2: Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Node.js http-server
```bash
# Install once
npm install -g http-server

# Run in project folder
http-server -p 8000 -c-1

# Then open: http://localhost:8000
```

---

## 🎯 Key Implementation Details

### Modular Architecture
Each feature is separated into dedicated ES6 modules for clean, maintainable code:
- `app.js` - Orchestrates everything
- `player.js` - Music playback logic
- `ui.js` - Component rendering
- `storage.js` - Persistence layer

### Clean Code Principles
- **Single Responsibility** - Each module does one thing
- **Error Handling** - Try/catch blocks everywhere
- **Comments & JSDoc** - Well-documented code
- **Semantic HTML** - Accessible and SEO-friendly

### Performance Optimizations
- **Debounced Search** - Reduces unnecessary computations
- **Lazy Loading Ready** - Intersection Observer pattern
- **Efficient DOM Updates** - Batch rendering
- **CSS Animations** - Hardware-accelerated transforms

---

## 📱 Deployment

### Deploy to GitHub Pages
1. Create a GitHub repository
2. Push your code
3. Go to **Settings → Pages**
4. Under "Source", select your main branch
5. Your app will be live at: `https://your-username.github.io/melodia/`

### Deploy to Netlify (Drag & Drop)
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag your entire project folder
3. Done! Your app is live in seconds

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project folder
3. Follow the prompts

---

## 🎨 Customization

### Adding Your Own Songs
Edit `data/songs.json` with your own tracks:
```json
{
  "id": 1,
  "title": "Your Song",
  "artist": "Artist Name",
  "album": "Album Name",
  "duration": "3:45",
  "cover": "URL to cover image",
  "audio": "URL to audio file",
  "color": "#1DB954"
}
```

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --primary: #1DB954;    /* Spotify green */
  --accent: #1A91FF;      /* Accent blue */
  /* ... */
}
```

---

## 🤝 Contributing

Feel free to fork this project and make it your own! This is a great starting point for building more advanced features.

---

## 📄 License

MIT License - feel free to use this for your portfolio!

---

## 🌟 Why This Stands Out on a Resume

This project demonstrates:
- **Modern Frontend Skills** - No frameworks, pure JS/CSS/HTML
- **Clean Architecture** - Modular, maintainable code
- **Production-Ready UX** - Smooth animations, error handling, empty states
- **Advanced Concepts** - PWA, Service Workers, Canvas API
- **Performance & SEO** - Optimized for real-world use

Perfect for showing employers you can build complete, polished applications from scratch!

---

Made with ❤️ and vanilla JavaScript
