# Quick Reference Guide

## Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `pages/index.js` | Guest registration page |
| `/display` | `pages/display.js` | Live audience display screen |
| `/admin` | `pages/admin.js` | Admin control panel |

## Common Tasks

### Display a Translation String
```javascript
import { useTranslation } from '@/hooks/useLanguage';

export default function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('event_name')}</h1>;
}
```

### Work with App State
```javascript
import { useAppState } from '@/hooks/useAppState';

export default function MyComponent() {
  const appState = useAppState();
  
  if (!appState.mounted) return null; // Hydration fix
  
  return (
    <div>
      <p>Entries: {appState.entries.length}</p>
      <p>Winner: {appState.winner?.name}</p>
      <button onClick={() => appState.addNewEntry('John')}>
        Register
      </button>
    </div>
  );
}
```

### Add a New Translation
1. Open `src/lib/i18n.js`
2. Add to both `en` and `fr` objects:
```javascript
const I18N = {
  en: {
    my_key: "English text",
  },
  fr: {
    my_key: "Texte français",
  }
};
```
3. Use with `t('my_key')`

### Read/Write Data with App State
```javascript
// Import from lib/app-state.js
import {
  readEntries,
  writeEntries,
  addEntry,
  getWinner,
  setWinner,
  getPassword,
  setPassword
} from '@/lib/app-state';

// Example
const entries = readEntries();
const winner = getWinner();
setWinner({ name: 'John', id: 123 });
```

### Create a New Component
```javascript
'use client';

import { useTranslation } from '@/hooks/useLanguage';

export default function MyComponent({ prop1, prop2 }) {
  const { t } = useTranslation();
  
  return (
    <div className="panel">
      <h3>{t('your_key')}</h3>
      <p>Content here</p>
    </div>
  );
}
```

## Available CSS Classes

### Layout
- `.page` - Main page wrapper with max-width
- `.topbar` - Navigation bar
- `.panel` - Styled container with border and glass effect
- `.partner-branding` - Footer branding section

### Forms
- `.entry-box` - Form container
- `.field` - Form field wrapper
- `.field input` - Text input styling
- `.message` - Alert messages
- `.message.ok` - Success message (green)
- `.message.warn` - Warning message (orange)
- `.message.danger` - Error message (red)

### Admin
- `.admin-shell` - Main admin container
- `.admin-header` - Header with title and actions
- `.admin-body` - Main content area
- `.stats` - Statistics grid
- `.stat` - Individual stat box
- `.progress-wrap` - Progress bar container
- `.progress-bar` - Animated progress bar
- `.tools` - Tools grid (search, password, bypass)
- `.tool-box` - Individual tool container
- `.table-wrap` - Table container
- `.draw-stage` - Winner selection area
- `.roulette` - Wheel display

### Display
- `.display-page` - Audience screen wrapper
- `.display-shell` - Main display container
- `.big-roulette` - Large wheel display
- `.big-winner` - Large winner name display
- `.overlay` - Overlay container
- `.overlay.show` - Visible overlay
- `.overlay-card` - Overlay content card

### Buttons
- `.btn` - Primary button
- `.btn.danger` - Danger button (red)
- `.nav-btn` - Navigation button
- `.lang-btn` - Language button
- `.lang-btn.active` - Active language button

### Text & Colors
- Use `var(--gold)`, `var(--gold-strong)` for gold text
- Use `var(--muted)` for secondary text
- Use `var(--danger)`, `var(--ok)`, `var(--warn)` for colored text
- Use `--font-display` for headings, `--font-body` for body text

## Common Patterns

### Prevent Hydration Mismatch
```javascript
const appState = useAppState();
if (!appState.mounted) return null;
```

### Toggle Active State
```javascript
<button className={`lang-btn ${lang === 'en' ? 'active' : ''}`}>
  EN
</button>
```

### Conditional Classes
```javascript
<div className={`overlay ${isVisible ? 'show' : ''}`}>
  Content
</div>
```

### localStorage Direct Access (in lib files only)
```javascript
// In src/lib/ files only
if (typeof window === 'undefined') return fallback;
localStorage.getItem('key');
```

## Component Structure

All components follow this pattern:
```javascript
'use client';  // Mark as client component

import { useState, useEffect } from 'react';
import { useTranslation } from '@/hooks/useLanguage';
import { useAppState } from '@/hooks/useAppState';

export default function ComponentName({ props }) {
  const { t } = useTranslation();
  const appState = useAppState();
  
  const [state, setState] = useState('initial');

  useEffect(() => {
    // Setup on mount
  }, []);

  return (
    <div className="panel">
      {/* JSX */}
    </div>
  );
}
```

## Debugging

### Check if Data is Persisted
Open browser DevTools → Application → Local Storage
Look for keys starting with `rr_`:
- `rr_entries_v1` - All registrations
- `rr_winner_v1` - Current winner
- `rr_admin_password_v1` - Admin password
- `rr_blocked_attempts_v1` - Blocked device count

### Simulate Device Refresh
Hard refresh with `Ctrl+Shift+R` (or Cmd+Shift+R on Mac)

### Clear All Data
```javascript
// In browser console
Object.keys(localStorage).forEach(k => {
  if (k.startsWith('rr_')) localStorage.removeItem(k);
});
location.reload();
```

## Environment Variables

Currently none required. All configuration is in code:
- `src/lib/app-state.js` - Constants like MAX_INVITES, DEFAULT_PASSWORD
- `src/lib/i18n.js` - Language strings and EVENT_NAME

To add environment variables:
1. Create `.env.local` file
2. Add `NEXT_PUBLIC_VARIABLE=value` (must start with NEXT_PUBLIC_ for client access)
3. Access with `process.env.NEXT_PUBLIC_VARIABLE`

## Performance Tips

1. Use `.mounted` check to avoid hydration issues
2. Memoize callbacks with `useCallback` if passed to children
3. Use `useEffect` dependencies wisely
4. Avoid new objects in render (define outside or use useMemo)
5. Keep components focused - split if getting >100 lines
