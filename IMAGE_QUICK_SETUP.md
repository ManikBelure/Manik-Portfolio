# 🎯 Profile Image Setup - Quick Reference

## 📁 Folder Structure

```
c:\Portfilo\
│
└── src\
    └── assets\
        └── images\  ← PUT YOUR IMAGE HERE
            └── profile.jpg  ← Name it this
```

## 📸 How to Add Your Image

### Step-by-Step

1. **Prepare Your Image**
   - Get a photo (JPG, PNG, or WebP)
   - Preferably square (500×500px or similar)
   - Size should be under 300KB

2. **Open File Explorer**
   - Go to: `c:\Portfilo\src\assets\images\`

3. **Copy Your Image**
   - Paste your image into this folder
   - Rename to: `profile.jpg`

4. **Refresh Browser**
   - Go to: http://localhost:5174/
   - Your image appears in the hero section!

---

## 🖼️ Visual Guide

### Before Adding Image

```html
<div class="hero-content">
  <!-- Image placeholder here -->
  <h1>Hi, I'm Manik B</h1>
  ...
</div>
```

### After Adding Image

```html
<div class="hero-content">
  <img src="/src/assets/images/profile.jpg" class="hero-image" />
  <h1>Hi, I'm Manik B</h1>
  ...
</div>
```

---

## ✨ Image Styling (Already Applied)

Your image will automatically:

- Display as a **circle** (150×150px)
- Have a **white border**
- Show **shadow effect**
- Be **centered** above your name

```css
.hero-image {
  width: 150px;
  height: 150px;
  border-radius: 50%; /* Makes it circular */
  object-fit: cover; /* Maintains aspect ratio */
  border: 4px solid white;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}
```

---

## 🔄 File Path Mapping

| What       | Where          | Path                                 |
| ---------- | -------------- | ------------------------------------ |
| HTML file  | Root           | `c:\Portfilo\index.html`             |
| CSS file   | src            | `c:\Portfilo\src\style.css`          |
| JS file    | src            | `c:\Portfilo\src\main.js`            |
| **Images** | **src/assets** | **`c:\Portfilo\src\assets\images\`** |

---

## 📝 Current HTML

```html
<div class="hero-content">
  <img src="/src/assets/images/profile.jpg" alt="Manik B" class="hero-image" />
  <h1 class="hero-title">Hi, I'm <span class="highlight">Manik B</span></h1>
  <p class="hero-subtitle">Software Engineer | Java | React.js | Spring Boot</p>
  ...
</div>
```

---

## ❓ Image Name Variations

If you have a different filename, update the HTML:

### JPG Image

```html
<img src="/src/assets/images/profile.jpg" alt="Manik B" class="hero-image" />
```

### PNG Image

```html
<img src="/src/assets/images/profile.png" alt="Manik B" class="hero-image" />
```

### WebP Image

```html
<img src="/src/assets/images/profile.webp" alt="Manik B" class="hero-image" />
```

---

## 🚀 After Adding Image

### Development

```bash
npm run dev
# Opens http://localhost:5174/
# See your image in hero section
```

### Production

```bash
npm run build
# Creates optimized dist/ folder
# Image is compressed automatically
```

### Deploy

```bash
npm deploy
# Or drag dist/ to Netlify
```

---

## ✅ Checklist

- [ ] Image prepared (square, under 300KB)
- [ ] Image copied to `src/assets/images/`
- [ ] Image renamed to `profile.jpg`
- [ ] Dev server running (`npm run dev`)
- [ ] Image appears in browser
- [ ] Looks good on mobile too
- [ ] Ready to deploy!

---

## 🆘 Common Issues

### Image Not Showing

```
✅ Check: File exists at c:\Portfilo\src\assets\images\profile.jpg
✅ Check: Filename matches HTML path exactly
✅ Check: Dev server running (npm run dev)
✅ Solution: Hard refresh browser (Ctrl+Shift+R)
```

### Image is Stretched

```
✅ Use square format (e.g., 500×500px)
✅ CSS handles resizing to 150×150px circle
```

### File Size Too Large

```
✅ Use online compressor: https://tinypng.com
✅ Target: 80-150KB for best performance
```

---

## 📞 Quick Links

- **Dev Server**: http://localhost:5174/
- **Image Compressor**: https://tinypng.com
- **Image Converter**: https://cloudconvert.com
- **VS Code**: Open `c:\Portfilo\` folder
- **File Explorer**: `c:\Portfilo\src\assets\images\`

---

## 🎉 Ready!

That's it! Your portfolio has a dedicated image folder and the HTML is ready for your profile picture.

**Just drop your image in the `images` folder and you're done! 📸**
