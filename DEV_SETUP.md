# Development Setup Guide

## Environment Configuration

Your portfolio now uses environment files for development and production configuration.

### Files Created

- **`.env`** - Base environment variables (shared)
- **`.env.local`** - Local development overrides
- **`.env.production`** - Production environment variables
- **`vite.config.js`** - Vite dev server configuration

### Environment Variables

```env
# .env file (base configuration)
VITE_PORT=5173                    # Dev server port
VITE_HOST=localhost               # Dev server host
VITE_API_URL=http://localhost:3000 # API endpoint
VITE_CONTACT_EMAIL=manikvbelure@gmail.com
VITE_CONTACT_PHONE=+91 9972332902
VITE_GITHUB_URL=https://github.com/ManikBelure
VITE_LINKEDIN_URL=https://linkedin.com/in/manik-b-7471583b8
```

## Running Development Server

### Start Dev Server

```bash
npm run dev
```

**Output:**

```
VITE v5.4.21  ready in 1391 ms

  ➜  Local:   http://localhost:5173/
```

Then open your browser to `http://localhost:5173/`

### Features

✅ **Hot Module Reloading** - Changes reflect instantly  
✅ **Auto-open** - Browser opens automatically  
✅ **Fast Refresh** - Lightning-fast dev experience  
✅ **Dev Tools** - Full source maps for debugging

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build locally
npm deploy       # Deploy to Netlify
```

## Customizing Configuration

### Change Dev Port

Edit `.env.local`:

```env
VITE_PORT=3000  # Change from 5173 to 3000
```

### Change Dev Host

Edit `.env.local`:

```env
VITE_HOST=0.0.0.0  # Accept connections from all hosts
```

## File Structure

```
c:\Portfilo\
├── index.html          # Main HTML
├── styles.css          # Styles
├── script.js           # JavaScript
├── .env                # Base environment config
├── .env.local          # Local dev overrides
├── .env.production     # Production config
├── vite.config.js      # Vite configuration
├── package.json        # Dependencies and scripts
├── package-lock.json   # Locked dependencies
├── node_modules/       # Installed packages
├── dist/               # Build output (generated)
└── README.md           # Documentation
```

## Building for Production

```bash
npm run build
```

Creates optimized production files in `dist/` folder.

## Troubleshooting

### Issue: Port Already in Use

**Solution**: Change port in `.env.local`:

```env
VITE_PORT=5174
```

### Issue: Cannot connect to dev server

**Solution**: Check firewall settings or use:

```bash
npm run dev -- --host 0.0.0.0
```

### Issue: Dependencies not installed

**Solution**:

```bash
npm install
```

### Issue: Clear cache and reinstall

```bash
del node_modules
del package-lock.json
npm install
```

## Using Environment Variables in Code

In your JavaScript files, access env variables:

```javascript
console.log(import.meta.env.VITE_PORT);
console.log(import.meta.env.VITE_API_URL);
console.log(import.meta.env.VITE_CONTACT_EMAIL);
```

## Security Notes

- **`.env.local`** - Git ignored (local only)
- **`.env.production`** - Use real production secrets
- **Never commit `.env.local`** to repository
- Production secrets should be set in Netlify dashboard

## Next Steps

1. ✅ Dev server is running
2. Make edits to `index.html`, `styles.css`, or `script.js`
3. Changes appear instantly (hot reload)
4. When ready: `npm run build`
5. Deploy: `npm deploy` or drag `dist/` to Netlify

---

**Happy Developing! 🚀**
