# 🌊 ShoreSquad - Beach Cleanup Made Social

Rally your crew, track weather, and hit the next beach cleanup with our dope map app!

## Project Overview

**ShoreSquad** is a modern web application designed to mobilize young people to clean beaches. It combines interactive maps, real-time weather tracking, and social crew management to make environmental action fun and connected.

### Key Features

- 🗺️ **Interactive Map** - Find and locate beach cleanup events near you
- 🌤️ **Live Weather Data** - Check conditions before planning your cleanup
- 👥 **Crew Management** - Rally your friends and track your team
- 🏆 **Impact Dashboard** - Visualize your environmental contribution
- 📱 **Mobile-First Design** - Optimized for young audiences on smartphones
- ♿ **Accessibility First** - WCAG 2.1 compliant, inclusive for all users
- 🚀 **High Performance** - Fast loading, offline support, instant interactions

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| **Ocean Blue** | `#0066CC` | Primary CTA, trust, water connection |
| **Vibrant Teal** | `#00D4AA` | Youth, eco-action, accents |
| **Sandy Gold** | `#FFB84D` | Energy, warmth, secondary CTAs |
| **Dark Navy** | `#1a2332` | Text, navigation |
| **Clean White** | `#FFFFFF` | Backgrounds, readability |
| **Success Green** | `#2ECC71` | Achievements, cleanup complete |
| **Alert Orange** | `#FF6B35` | Warnings, urgent updates |

### Typography

- **Font Family**: System fonts (Apple/Google/Microsoft stack)
- **Headings**: 700 weight, high contrast
- **Body**: 400 weight, 1.6 line-height for readability
- **Responsive**: Scales beautifully on mobile to desktop

---

## ⚡ JavaScript Features

1. **Geolocation API** - Auto-detect user location for nearby beaches
2. **LocalStorage API** - Persistent crew data and stats across sessions
3. **Async/Await Pattern** - Modern promise handling for weather API
4. **Event Delegation** - Efficient DOM event handling
5. **Intersection Observer** - Lazy loading images and animations
6. **Service Worker Ready** - Offline support and caching strategy
7. **Toast Notifications** - Instant user feedback
8. **Dark Mode Support** - Respects system preferences

---

## 🎯 UX Design Principles

| Principle | Implementation |
|-----------|-----------------|
| **Mobile-First** | Optimized for phones (young audience) |
| **Accessibility** | ARIA labels, semantic HTML, 4.5:1 contrast |
| **Clear Hierarchy** | Visual grouping, scannable content |
| **Social Proof** | Crew size, impact stats, achievements |
| **Fast Feedback** | Toast notifications, loading states |
| **Minimal Friction** | Simple add/remove crew, one-click join |
| **Dark Mode** | Respects `prefers-color-scheme` preference |
| **Performance** | Lazy loading, efficient event handling |

---

## 📁 Project Structure

```
ShoreSquad/
├── index.html              # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css          # Complete design system and responsive styles
├── js/
│   └── app.js              # Interactive features and app logic
├── assets/                 # Images, icons, media (future)
├── .vscode/
│   └── settings.json       # Live Server config and editor settings
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code with Live Server extension (recommended)
- Node.js (optional, for future backend integration)

### Installation

1. **Clone or Download**
   ```bash
   git clone <repository-url>
   cd ShoreSquad
   ```

2. **Open with Live Server**
   - Open `index.html` in VS Code
   - Right-click → "Open with Live Server"
   - Browser opens at `http://localhost:5500`

3. **Or Open Directly**
   ```bash
   # Windows
   start index.html
   
   # macOS
   open index.html
   ```

---

## 💻 Development

### File Descriptions

#### `index.html`
- Semantic HTML5 structure
- ARIA labels for accessibility
- Mobile meta viewport
- Proper SEO meta tags
- Toast notification container

#### `css/styles.css`
- CSS Variables (custom properties) for theming
- Responsive grid and flexbox layouts
- Mobile-first breakpoints (768px, 480px)
- Smooth animations and transitions
- Dark mode media queries
- Print-friendly styles

#### `js/app.js`
- **WeatherManager**: Geolocation & weather API integration
- **CrewManager**: Add/remove crew members with LocalStorage
- **ImpactTracker**: Track cleanups, participants, trash collected
- **NavigationManager**: Mobile menu toggle and navigation
- **ShoreSquadApp**: Main app orchestrator
- Utility functions for storage and notifications

### Browser DevTools Tips

- **Accessibility Audit**: Lighthouse → Accessibility (target: 90+)
- **Performance**: Lighthouse → Performance (target: 85+)
- **Mobile Testing**: Toggle device toolbar (Ctrl+Shift+M)
- **Local Storage**: Application → Local Storage → ShoreSquad

---

## 🔌 API Integration (Future)

### Weather API

Replace the demo weather in `WeatherManager.fetchWeather()`:

```javascript
// Example: OpenWeatherMap API
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
```

### Map Integration

Add Leaflet or Mapbox for interactive maps:

```html
<!-- Add to index.html -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

---

## 📊 Data Storage

### LocalStorage Keys

- **`shoreSquadCrew`** - Array of crew members with metadata
- **`shoreSquadStats`** - Impact stats (cleanups, participants, trash, beaches)

Example crew object:
```javascript
{
  id: 1701345600000,
  name: "Alex",
  joinDate: "12/1/2025",
  cleanups: 3
}
```

---

## ♿ Accessibility Features

- ✅ Semantic HTML5 (`<main>`, `<header>`, `<footer>`, `<section>`)
- ✅ ARIA labels on buttons and form inputs
- ✅ `role` attributes for custom components
- ✅ `aria-live` for toast notifications
- ✅ Focus visible outlines (2px teal border)
- ✅ 4.5:1 minimum contrast ratio
- ✅ Keyboard navigation support
- ✅ Screen reader friendly

---

## 📱 Responsive Breakpoints

- **Mobile**: 480px and below (single column)
- **Tablet**: 481px - 768px (2 columns)
- **Desktop**: 769px+ (3-4 columns, full width)

---

## 🎯 Next Steps

1. **Backend Integration**
   - Set up Node.js/Express server
   - Create database schema for cleanups and crews
   - Add user authentication

2. **Real APIs**
   - Integrate OpenWeatherMap API
   - Add Leaflet/Mapbox for real beach locations
   - Pull cleanup events from backend

3. **Progressive Web App (PWA)**
   - Create Service Worker (`sw.js`)
   - Add manifest.json for installability
   - Implement offline caching strategy

4. **Analytics & Tracking**
   - Add Google Analytics for user behavior
   - Track impact metrics in real-time
   - A/B test CTAs and UI elements

5. **Social Features**
   - User authentication (email/OAuth)
   - Crew invitations and sharing
   - Leaderboards and achievements

---

## 🌱 Contributing

This is a community project! Ways to contribute:

- 🐛 Report bugs and issues
- ✨ Suggest UI/UX improvements
- 🌍 Add translations for international users
- 📊 Help with data visualization
- 🚀 Optimize performance

---

## 📄 License

ShoreSquad is open-source and available under the MIT License.

---

## 🙏 Acknowledgments

Built with ❤️ for ocean conservation and young environmental advocates.

**Let's rally our crews and clean our beaches! 🌊**

---

## 📞 Contact

- **Email**: hello@shoresquad.app
- **Twitter**: [@ShoreSquad](https://twitter.com)
- **Instagram**: [@ShoreSquad](https://instagram.com)

---

**Version**: 1.0.0  
**Last Updated**: December 1, 2025  
**Status**: 🚀 Ready for Development
