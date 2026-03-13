# Tirage Au Sort - Integration Guide

This document describes the clean integration of the Range Rover Sondage application into the Next.js project.

## Project Structure

```
client/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Topbar.js        # Navigation header with language switcher
│   │   ├── LangButtons.js   # Language toggle buttons
│   │   ├── GuestRegistrationForm.js  # Guest entry form
│   │   ├── WinnerOverlay.js # Winner announcement overlay with particles
│   │   ├── DisplayPage.js   # Audience-facing winner display
│   │   ├── AdminStats.js    # Admin dashboard statistics
│   │   ├── AdminTools.js    # Admin control tools (search, password, bypass)
│   │   ├── AdminDraw.js     # Winner selection wheel controls
│   │   └── EntriesTable.js  # Table view of all entries
│   ├── hooks/               # Custom React hooks
│   │   ├── useLanguage.js   # Language management hook
│   │   └── useAppState.js   # Application state management hook
│   ├── lib/                 # Utility functions and core logic
│   │   ├── app-state.js     # localStorage-based state management
│   │   └── i18n.js          # Internationalization (EN/FR)
│   ├── pages/               # Next.js page routes
│   │   ├── index.js         # Guest registration page
│   │   ├── display.js       # Audience display screen
│   │   ├── admin.js         # Admin control panel
│   │   ├── _app.js          # App wrapper
│   │   └── _document.js     # HTML document wrapper
│   └── styles/
│       ├── globals.css      # Global styles and imports
│       └── theme.css        # Luxury theme styling (Range Rover branded)
```

## Key Features

### 1. **State Management** (`src/lib/app-state.js`)
- Centralized localStorage management
- Device hash tracking (prevents duplicate registrations)
- Entry management
- Admin password storage
- Winner tracking
- Draw state management

### 2. **Internationalization** (`src/lib/i18n.js`)
- English and French language support
- Easy string management with the `t()` function
- Persistent language preference in localStorage

### 3. **Custom Hooks**

#### `useLanguage()`
```javascript
const { lang, changeLang, mounted } = useLanguage();
```
- Manages language state
- Handles client-side mounting to prevent hydration issues

#### `useAppState()`
```javascript
const {
  mounted,
  entries,
  deviceHash,
  hasDeviceRegistered,
  addNewEntry,
  winner,
  resetWinner,
  // ... other methods
} = useAppState();
```
- Provides complete application state
- Handles all entry and winner management

### 4. **Pages**

#### `/` (Guest Registration)
- Beautiful, mobile-responsive registration form
- Device fingerprinting to prevent duplicate entries
- Real-time feedback messages
- Luxury brand styling

#### `/display` (Audience Screen)
- Live participant count and capacity indicator
- Current winner display
- Footer with event branding
- Optimized for projection/large screens

#### `/admin` (Admin Panel)
- Password-protected control center
- Real-time statistics
- Search functionality for entries
- Manual password management
- Device bypass controls for testing
- CSV/JSON export functionality
- Interactive winner selection wheel
- Full entry history table

## Styling

The theme uses a luxury, dark aesthetic with:
- **Gold color scheme** (#c4a97a, #ecd19a) for luxury branding
- **Custom fonts**: Cormorant Garamond (display), Montserrat (body)
- **Subtle texture effects** with CSS filters
- **Modern glass-morphism** effects
- **Smooth animations** and transitions
- **Responsive design** for all screen sizes

Theme variables are defined in `src/styles/theme.css`:
```css
:root {
  --bg-1: #0b0a09;
  --panel: rgba(19, 16, 13, 0.86);
  --gold: #c4a97a;
  --gold-strong: #ecd19a;
  /* ... more variables */
}
```

## Data Flow

### Guest Registration Flow
```
User enters name
  → Device hash is calculated
  → Check if device already registered
  → If not: Create entry, add to localStorage
  → Display success message
  → Later: Show on admin stats and display screen
```

### Winner Selection Flow
```
Admin clicks "Start Wheel"
  → Random entry selected from pool
  → Winner stored in localStorage
  → Display screen updates in real-time (polling)
  → Audience sees winner with celebration overlay
  → Admin can reset for next draw
```

## Default Credentials

- **Admin Password**: `admin2026`
- **Max Capacity**: 150 entries
- **Event Name**: Range Rover SV Private Preview 2026

## API Endpoints

The application is fully client-side. No backend API calls are required. All data is stored in browser localStorage.

## Internationalization Usage

Add translations in `src/lib/i18n.js`:

```javascript
const I18N = {
  en: {
    your_key: "English text",
  },
  fr: {
    your_key: "Texte français",
  }
};
```

Use with the hook:
```javascript
const { t } = useTranslation();
<button>{t('your_key')}</button>
```

## Component Patterns

### Using the Theme
```css
/* All styling uses CSS custom properties */
color: var(--text);
background: var(--panel);
border: 1px solid var(--line-soft);
```

### Loading States
Always check the `mounted` state to prevent hydration mismatches:
```javascript
const { mounted, entries } = useAppState();
if (!mounted) return null; // Avoid hydration issues
```

## Best Practices Applied

1. **Code Splitting**: Components are modular and focused
2. **Custom Hooks**: Reusable logic abstracted into hooks
3. **Server-Side Safety**: localStorage checks for typeof window
4. **CSS Organization**: Theme CSS kept separate, easily customizable
5. **i18n**: Centralized translations for easy maintenance
6. **Component Reusability**: Common patterns (buttons, forms, panels) extracted
7. **State Management**: Single source of truth with app-state.js
8. **Accessibility**: Semantic HTML, proper labels, focus management

## Customization

### Change Colors
Edit `src/styles/theme.css` CSS variables:
```css
:root {
  --gold: #your-color;
  --danger: #ff0000;
  /* etc */
}
```

### Add New Page
1. Create component in `src/components/`
2. Create route in `src/pages/`
3. Import and use hooks/components
4. Add translations in `src/lib/i18n.js`

### Modify Entry Fields
Update in `src/lib/app-state.js`:
```javascript
export function addEntry(entry) {
  const entry = {
    id: Date.now(),
    name,
    deviceHash,
    timestamp: new Date().toISOString(),
    customField: "value", // Add here
    status: 'registered'
  };
  // ...
}
```

## Performance Considerations

- **localStorage**: Limited to ~5-10MB per domain
- **Real-time updates**: Display page polls every 1 second
- **Device hashing**: Computed once per session
- **CSS-in-JS**: Minimal, using CSS custom properties instead

## Browser Compatibility

- Modern browsers with ES6+ support
- localStorage required for full functionality
- CSS Grid and Flexbox required
- CSS custom properties (CSS variables) required

## Future Enhancements

- Backend API integration for persistent storage
- WebSocket for real-time updates instead of polling
- Analytics dashboard
- QR code generation for registration
- Multiple draw formats
- Winner history/leaderboard
- Video/image uploads for winners
