# 🚀 Quick Deployment Guide - Netlify

## Step 1: Prepare Your Files ✅

Your portfolio folder contains:

- `index.html` - Main website
- `styles.css` - Styling
- `script.js` - Interactivity
- `netlify.toml` - Netlify config (optional but recommended)
- `README.md` - Documentation

## Step 2: Deploy in 3 Ways

### 🎯 METHOD 1: Netlify Drop (EASIEST - 30 seconds)

1. Open: https://app.netlify.com/drop
2. Drag & drop your entire portfolio folder
3. Wait for upload to complete
4. Your site is LIVE! 🎉
5. Netlify generates a URL like: `https://xxxxx.netlify.app`

**Pros**: Instant, no account needed for drag & drop
**Cons**: Manual redeploy each time you update

---

### ⭐ METHOD 2: GitHub + Netlify (RECOMMENDED)

#### Step 1: Push to GitHub

```bash
cd c:\Portfilo

git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

#### Step 2: Connect to Netlify

1. Go to: https://app.netlify.com
2. Click "New site from Git"
3. Choose GitHub
4. Select your portfolio repository
5. Click "Deploy site" ✅
6. Done! Auto-deploys on every git push

---

### 🛠️ METHOD 3: Netlify CLI

```bash
# Install Netlify CLI (one-time)
npm install -g netlify-cli

# Navigate to portfolio folder
cd c:\Portfilo

# Deploy
netlify deploy --prod
```

Follow the prompts to authorize and deploy.

---

## Step 3: Custom Domain (Optional)

1. Go to your Netlify dashboard
2. Select your site
3. Go to **Domain Settings**
4. Add your custom domain
5. Follow DNS setup instructions

**Popular domain registrars**: GoDaddy, Namecheap, Route53

---

## Step 4: Share Your Portfolio

After deployment, you have a live URL! Share it:

- LinkedIn profile
- GitHub profile
- Resume/CV
- Email signature
- Social media

---

## Making Updates

### Method 1 (Drag & Drop)

- Edit files locally
- Drag & drop folder again to Netlify

### Method 2 (GitHub)

- Edit files
- `git add .`
- `git commit -m "message"`
- `git push`
- Automatic deployment! ✨

### Method 3 (CLI)

- Edit files
- `netlify deploy --prod`

---

## Quick Customization

### Edit Your Info

Open `index.html` and change:

- Name: `Manik B` → `Your Name`
- Email: `manikvbelure@gmail.com` → Your email
- Phone: `+91 9972332902` → Your phone
- Links: Update GitHub, LinkedIn URLs

### Change Colors

Edit `styles.css` `:root` section:

```css
--primary-color: #0052cc; /* Change this */
--secondary-color: #6c63ff; /* And this */
```

---

## Verification Checklist

Before sharing your portfolio:

- [ ] All links work (click every link)
- [ ] Mobile responsive (test on phone)
- [ ] Contact info is correct
- [ ] Projects display properly
- [ ] No broken images

---

## Troubleshooting

| Issue              | Solution                           |
| ------------------ | ---------------------------------- |
| Styles not loading | Hard refresh: `Ctrl+Shift+R`       |
| Mobile menu broken | Check browser console (F12)        |
| Links not working  | Check href paths in HTML           |
| Slow load time     | Enable caching in Netlify settings |

---

## Support

- **Netlify Docs**: https://docs.netlify.com
- **Contact Netlify Support**: https://netlify.com/support

---

## 🎉 You're All Set!

Your portfolio is ready to impress employers!

**Happy deploying! 🚀**
