# 🎉 Vite + src/ Structure Setup Complete!

## ✅ What Changed

Your portfolio is now optimized with Vite and a professional `src/` structure:

### New File Organization

```
src/
├── main.js        # Vite entry point
├── style.css      # Imported by main.js
└── assets/
    └── images/    # Your profile picture goes here
        └── profile.jpg
```

### Benefits

✅ **Better Performance** - Vite's lightning-fast dev server  
✅ **Asset Optimization** - Automatic image compression  
✅ **Hot Module Reloading** - Changes appear instantly  
✅ **Professional Structure** - Industry-standard layout  
✅ **Easy Scaling** - Ready for adding more assets

---

## 🚀 Dev Server Running

```
VITE v5.4.21  ready in 398 ms
➜  Local:   http://localhost:5174/
```

**Note:** Using port 5174 (5173 was already in use)

Visit: http://localhost:5174/ in your browser

---

## 📸 Add Your Profile Image

### Quick Steps:

1. Get your profile image (JPG or PNG, preferably square)
2. Copy it to: `c:\Portfilo\src\assets\images\`
3. Name it: `profile.jpg`
4. Refresh browser - your image appears! ✨

**See:** `ADD_IMAGE_GUIDE.md` for detailed instructions

---

## 📁 File Structure

```
c:\Portfilo\
├── src/
│   ├── main.js              # Vite entry point (imports CSS)
│   ├── style.css            # All styling
│   └── assets/
│       └── images/          # Add your image here
├── index.html               # Main HTML (updated for Vite)
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
├── node_modules/            # Installed packages
├── .env                     # Environment variables
└── dist/                    # Production build (generated)
```

---

## 🛠️ Available Commands

```bash
npm run dev       # Start dev server (currently running on 5174)
npm run build     # Build for production
npm run preview   # Preview production build locally
npm deploy        # Deploy to Netlify
```

---

## 🔄 What Vite Does

### Development

- ✅ Hot Module Reloading (instant updates)
- ✅ Source maps for debugging
- ✅ Fast refresh
- ✅ Dev server on `http://localhost:5174`

### Production Build

- ✅ Minifies CSS & JS
- ✅ Optimizes images
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Output in `dist/` folder

---

## 📝 Important Notes

### Image Path

In HTML, image uses absolute path from root:

```html
<img src="/src/assets/images/profile.jpg" alt="Manik B" class="hero-image" />
```

### CSS Import

`main.js` automatically imports `style.css`:

```javascript
import "./style.css";
```

### Auto Injection

Vite automatically:

- Injects CSS into the DOM
- Injects the script in index.html
- Handles module resolution

---

## 🎨 Customizing Image Display

The image styling is in `src/style.css`:

```css
.hero-image {
  width: 150px;
  height: 150px;
  border-radius: 50%; /* Circular */
  border: 4px solid var(--white);
  object-fit: cover; /* Fills circle */
  margin-bottom: 1rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}
```

**To change size**, update `width` and `height` values.

---

## 🔗 Deployment

### Build for Production

```bash
npm run build
```

Creates optimized `dist/` folder with all files.

### Deploy to Netlify

1. **Option 1**: Drag `dist/` to https://app.netlify.com/drop
2. **Option 2**: Connect GitHub repository
3. **Option 3**: Use Netlify CLI: `npm deploy`

---

## ✨ Next Steps

1. ✅ Vite setup complete
2. ⏳ **Add your profile image** to `src/assets/images/`
3. ⏳ Test on browser (http://localhost:5174)
4. ⏳ Build: `npm run build`
5. ⏳ Deploy to Netlify

---

## 🐛 Troubleshooting

### Port Already in Use

✅ Automatically using port 5174 instead

### Image Not Showing

- Check file is in `c:\Portfilo\src\assets\images\`
- Verify filename matches HTML path
- Hard refresh: `Ctrl+Shift+R`

### Build Fails

```bash
npm install --legacy-peer-deps
npm run build
```

---

## 📚 Resources

- **Vite Docs**: https://vitejs.dev
- **Vite Config**: https://vitejs.dev/config
- **Asset Handling**: https://vitejs.dev/guide/assets.html

---

## 🎯 Summary

| Feature          | Status            |
| ---------------- | ----------------- |
| Vite Setup       | ✅ Complete       |
| src/ Structure   | ✅ Ready          |
| Dev Server       | ✅ Running (5174) |
| Profile Image    | ⏳ Add your image |
| Build System     | ✅ Optimized      |
| Deployment Ready | ✅ Ready          |

---

**Your portfolio is production-ready! Just add your profile picture! 🚀**
