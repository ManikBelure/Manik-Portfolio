# 📁 Project Structure & Adding Your Image

## Current Folder Structure

```
c:\Portfilo\
├── src/                          # Source files
│   ├── main.js                   # Vite entry point
│   ├── style.css                 # Styles
│   └── assets/                   # Assets folder
│       └── images/               # Images folder
│           └── profile.jpg       # Your profile picture (ADD HERE)
├── index.html                    # Main HTML file
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies
├── .env                          # Environment variables
├── .env.local                    # Local dev overrides
├── netlify.toml                  # Netlify config
└── node_modules/                 # Installed packages
```

## 🖼️ Adding Your Profile Image

### Step 1: Prepare Your Image

- Use a **square image** (e.g., 500×500px)
- Supported formats: JPG, PNG, WebP, GIF
- File size: Ideally under 500KB
- Name your file: `profile.jpg` or `profile.png`

### Step 2: Add Image to Project

1. Navigate to: `c:\Portfilo\src\assets\images\`
2. Copy your image into this folder
3. Rename it to `profile.jpg` (or update the HTML if using a different name)

### Step 3: Update HTML (if different filename)

If your image is named differently, edit `index.html`:

```html
<!-- Line 35, update src path -->
<img
  src="/src/assets/images/your-image-name.jpg"
  alt="Manik B"
  class="hero-image"
/>
```

### Step 4: Test Locally

```bash
npm run dev
```

Your image should appear in the hero section!

---

## 📦 File Organization Explained

### `src/` Folder

Contains all source code:

- **`main.js`** - Vite entry point, imports CSS
- **`style.css`** - All styling
- **`assets/`** - Images, fonts, and other resources

### Root Folder

- **`index.html`** - Main HTML (Vite processes this)
- **`vite.config.js`** - Vite build configuration
- **`package.json`** - Dependencies and scripts

---

## 🎯 Image Guidelines

### For Best Results:

✅ Square dimensions (300×300 to 1000×1000 pixels)  
✅ Clear, professional photo  
✅ Good lighting and clear face  
✅ PNG or JPG format (lossy or lossless)  
✅ Compressed to under 300KB

### Example Image Properties:

- **Width**: 500px
- **Height**: 500px
- **Format**: JPG (85% quality)
- **Size**: ~80-150KB

---

## 🔄 Using Different Image Formats

### JPG (Recommended for Photos)

```html
<img src="/src/assets/images/profile.jpg" alt="Manik B" class="hero-image" />
```

### PNG (Better for transparency)

```html
<img src="/src/assets/images/profile.png" alt="Manik B" class="hero-image" />
```

### WebP (Modern, smaller file size)

```html
<img src="/src/assets/images/profile.webp" alt="Manik B" class="hero-image" />
```

---

## 🚀 Building with Assets

When you build for production:

```bash
npm run build
```

All assets in `src/assets/` are automatically optimized and included in the `dist/` folder.

---

## 📝 Vite Asset Handling

Vite automatically:

- ✅ Processes and caches images
- ✅ Optimizes images for web
- ✅ Generates proper URLs
- ✅ Handles source maps in development
- ✅ Minifies production builds

---

## 🎨 CSS Styling for Image

The image styling is already in `src/style.css`:

```css
.hero-image {
  width: 150px;
  height: 150px;
  border-radius: 50%; /* Makes it circular */
  border: 4px solid var(--white);
  object-fit: cover; /* Crops to circle */
  margin-bottom: 1rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}
```

The image will automatically:

- Display as a circle
- Have a white border
- Show below the page title
- Have a subtle shadow

---

## ✅ Quick Checklist

- [ ] Prepare a square profile image
- [ ] Copy image to `c:\Portfilo\src\assets\images\`
- [ ] Name it `profile.jpg`
- [ ] Run `npm run dev` to test
- [ ] Check that image appears in hero section
- [ ] Test on mobile view
- [ ] Ready to deploy!

---

## 🆘 Troubleshooting

| Issue             | Solution                           |
| ----------------- | ---------------------------------- |
| Image not showing | Check file path and name match     |
| Image stretched   | Use square format (500×500px)      |
| Image blurry      | Increase resolution to 1000×1000px |
| File too large    | Compress using online tools        |
| Wrong format      | Convert to JPG or PNG              |

---

## 🔗 Helpful Tools

- **Image Compressor**: https://tinypng.com
- **Image Converter**: https://cloudconvert.com
- **Resize Image**: https://pixlr.com/editor

---

Your portfolio is ready! Just add your profile picture and you're all set! 🎉
