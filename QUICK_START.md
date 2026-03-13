# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation & Running

### 1. Install Dependencies
```bash
cd client
npm install
# or
yarn install
# or
bun install
```

### 2. Start Development Server
```bash
npm run dev
# or
yarn dev
# or
bun dev
```

Server will start at: **http://localhost:3000**

### 3. Access the Application

#### Guest Page (Registration)
```
http://localhost:3000
```
- Enter your name
- Register for the draw
- See real-time participant count

#### Display Page (Audience Screen)
```
http://localhost:3000/display
```
- Shows current winner
- Real-time participant count
- Optimized for projection

#### Admin Panel (Admin)
```
http://localhost:3000/admin
```
- Default password: `admin2026`
- View all registrations
- Select winner
- Export data
- Manage settings

## Quick Testing

### Test Guest Registration
1. Go to http://localhost:3000
2. Enter a name: "John Smith"
3. Click "Enter"
4. Try again with same browser (should show "Already registered" warning)
5. Check `/display` to see updated count

### Test Admin Panel
1. Go to http://localhost:3000/admin
2. Enter password: `admin2026`
3. Click "Login"
4. Try "Start Winner Wheel"
5. Check `/display` to see winner updated

### Test Language Switching
1. Click "FR" button anywhere
2. All text should change to French
3. Refresh page - language should persist

### Test Data Persistence
1. Open DevTools (F12)
2. Go to Application → Local Storage → http://localhost:3000
3. Look for keys starting with `rr_`
4. Refresh page - data remains

### Test on Mobile
1. Get your machine IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. On another device on the same network:
   ```
   http://<your-ip>:3000
   ```
3. Register from that device
4. See the entry appear in admin panel

## Troubleshooting

### Issue: Styles not loading
**Solution:** 
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Check that `src/styles/theme.css` exists

### Issue: Hydration error/blank page
**Solution:**
- This is normal during development
- Refresh the page
- Check browser console for errors

### Issue: Admin password doesn't work
**Solution:**
- Default password is: `admin2026`
- Clear localStorage: DevTools → Application → Local Storage → Delete all `rr_*` keys
- Refresh page

### Issue: Data not persisting
**Solution:**
- Check if localStorage is enabled in browser
- In DevTools: Application → Storage → check "Local Storage"
- Mobile Safari: Settings → Safari → Clear History and Website Data may clear localStorage
- Private/Incognito mode typically doesn't persist localStorage

### Issue: Multiple entries from same device
**Solution:**
- Check device hash in admin panel under "Test Override"
- Only one entry per device hash allowed
- Clear localStorage to reset device detection

## Build for Production

### Create Production Build
```bash
npm run build
# or
yarn build
```

### Start Production Server
```bash
npm start
# or
yarn start
```

### Deploy
The app can be deployed to:
- Vercel (native Next.js support)
- Netlify
- AWS
- Azure
- Any Node.js hosting

## File Structure Reference

Looking for something?

| Task | Location |
|------|----------|
| Change colors/fonts | `src/styles/theme.css` |
| Add new text | `src/lib/i18n.js` |
| Add new page | Create in `src/pages/` |
| Add new component | Create in `src/components/` |
| Modify state | `src/lib/app-state.js` |
| Hooks/utilities | `src/lib/` or `src/hooks/` |

## Common Commands

```bash
# Development
npm run dev              # Start dev server on :3000

# Production
npm run build            # Create optimized build
npm start                # Run production build

# Code Quality
npm run lint             # Check for linting errors

# Clean
rm -rf .next node_modules  # Full clean
npm install                # Reinstall
```

## Environment Info

Check your setup:
```bash
node --version    # Should be 18+
npm --version     # Should be 8+
npx next --version # Check Next.js
```

## Browser DevTools Tips

### Check if Data is Saved
```javascript
// In browser console:
Object.keys(localStorage).filter(k => k.startsWith('rr_'))
```

### Test Winner Selection Programmatically
```javascript
// Access the app state functions (from lib/app-state.js)
const entries = JSON.parse(localStorage.getItem('rr_entries_v1') || '[]');
const winner = entries[Math.floor(Math.random() * entries.length)];
console.log('Random winner:', winner);
```

### Clear All Data
```javascript
// In browser console (will clear all app data):
Object.keys(localStorage).forEach(k => {
  if (k.startsWith('rr_')) localStorage.removeItem(k);
});
location.reload();
```

### Check App State
```javascript
// View current state in console:
const state = {
  entries: JSON.parse(localStorage.getItem('rr_entries_v1')),
  winner: JSON.parse(localStorage.getItem('rr_winner_v1')),
  lang: localStorage.getItem('rr_lang_v1'),
  password: localStorage.getItem('rr_admin_password_v1')
};
console.table(state);
```

## Features Testing Matrix

| Feature | Guest | Display | Admin | Notes |
|---------|-------|---------|-------|-------|
| Register | ✅ | - | ✅ (see in table) | Device hash prevents duplicates |
| View stats | - | ✅ | ✅ | Real-time count |
| Select winner | - | ✅ (display) | ✅ (control) | Random selection |
| Language toggle | ✅ | ✅ | ✅ | Persists in localStorage |
| Password change | - | - | ✅ | Admin only |
| Export data | - | - | ✅ | CSV/JSON formats |
| Device bypass | - | - | ✅ | Allows re-entry for testing |
| Search entries | - | - | ✅ | By name, hash, date, status |

## Performance Tips

1. **First Load**: ~2-3 seconds on slow connection
2. **Subsequent Loads**: <1 second (cached)
3. **Data Updates**: Real-time on display page
4. **Storage Limit**: ~5-10MB (localStorage quota)
5. **Browser**: Test in Chrome, Firefox, Safari for compatibility

## What's Next?

### Learning Resources
- Read `INTEGRATION_GUIDE.md` for architecture details
- Check `QUICK_REFERENCE.md` for common tasks
- Look at `TRANSFORMATION_SUMMARY.md` for full feature list

### Making Changes
1. Start with simple CSS changes in `theme.css`
2. Try adding a new translation in `i18n.js`
3. Create a new component in `src/components/`
4. Add a new page route in `src/pages/`

### Deploying
When ready to deploy:
1. `npm run build` - Test production build locally
2. Deploy to hosting (Vercel recommended for Next.js)
3. Ensure localStorage is available in production
4. Test all features in production environment

## Support & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **CSS Guide**: See comments in `src/styles/theme.css`
- **Component Guide**: See comments in `src/components/`

## Default Credentials

- **Admin Password**: `admin2026`
- **Event Name**: Range Rover SV Private Preview 2026
- **Max Capacity**: 150 entries
- **Default Language**: English (EN)

---

**Happy building! 🚀**

For issues or questions, check the documentation files in the project root.
