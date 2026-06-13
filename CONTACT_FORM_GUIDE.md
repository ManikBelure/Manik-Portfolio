# 📧 Contact Form Setup Guide

## ✅ Contact Form Added!

Your portfolio now has a beautiful contact form modal that appears when visitors click "Get In Touch".

### Features Included:
✅ Modern modal popup  
✅ Form with Name, Email, Subject, Message  
✅ Smooth animations  
✅ Mobile responsive  
✅ Email notification system  
✅ Fallback to mailto: link  

---

## 🎯 How It Works

### User Experience:
1. Click "Get In Touch" button
2. Modal form appears
3. Enter name, email, subject, message
4. Click "Send Message"
5. You get an email notification!

### Technical Flow:
```
Form Submit 
    ↓
Try FormSpree API
    ↓
Success → Show confirmation
Fail → Fallback to mailto:
```

---

## 📨 Enable Email Notifications

### Option 1: FormSubmit.co (Recommended - Easiest)

**Step 1:** No setup needed! Just use it:
```
Default email: manikvbelure@gmail.com
```

**Step 2:** First form submission will send a verification email
- Check your email inbox
- Click the confirmation link
- Done! Emails now come to you

**That's it!** FormSubmit is free and requires no configuration.

---

### Option 2: Formspree (Alternative)

**Step 1:** Visit https://formspree.io

**Step 2:** Sign up (free)

**Step 3:** Create a new form:
- Form name: "Contact"
- Email: manikvbelure@gmail.com
- Copy the form endpoint

**Step 4:** Update `src/main.js` line 101:
```javascript
const response = await fetch("YOUR_FORMSPREE_ENDPOINT", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({...})
});
```

**Step 5:** Replace `YOUR_FORMSPREE_ENDPOINT` with your endpoint

---

### Option 3: EmailJS (No Backend)

**Step 1:** Visit https://www.emailjs.com

**Step 2:** Create account (free tier available)

**Step 3:** Get your:
- Service ID
- Template ID
- Public Key

**Step 4:** Update `src/main.js`:
```javascript
// Add at top
import emailjs from '@emailjs/browser';

emailjs.init('YOUR_PUBLIC_KEY');

// In form submit
const templateParams = {
  to_email: 'manikvbelure@gmail.com',
  from_name: name,
  from_email: email,
  subject: subject,
  message: message
};

emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
```

---

## 📝 Form Fields

### Current Fields:
- **Name** - Visitor's name (required)
- **Email** - Visitor's email (required)
- **Subject** - Email subject (required)
- **Message** - Detailed message (required)

### To Add More Fields:

1. **Edit `index.html`:**
```html
<div class="form-group">
  <label for="phone">Phone</label>
  <input type="tel" id="phone" name="phone" placeholder="+1 (555) 123-4567" />
</div>
```

2. **Edit `src/main.js`:**
```javascript
const phone = document.getElementById("phone").value;
// Add to request body
body: JSON.stringify({
  name, email, subject, message, phone
})
```

---

## 🎨 Form Styling

### Modal Appearance:
- Background: White with shadow
- Width: 600px (max)
- Animation: Fade in + slide up
- Responsive: 95% width on mobile

### Form Elements:
- Labels: Semi-bold, professional
- Inputs: Blue border on focus
- Textarea: 5 rows default
- Button: Blue primary color, hover effect

### To Customize Colors:

Edit `src/style.css` - look for:
```css
.modal-header h2 {
  color: var(--text-color);
}

.form-group input:focus {
  border-color: var(--primary-color);
}

.form-submit {
  background-color: var(--primary-color);
}
```

Change `var(--primary-color)` to your desired color.

---

## 🔧 Customization

### Change Email Address:

**In `src/main.js` (line 93):**
```javascript
// Change from:
const mailtoLink = `mailto:manikvbelure@gmail.com?subject=...`;

// To:
const mailtoLink = `mailto:your-email@example.com?subject=...`;
```

### Change Form Title:

**In `index.html` (line ~415):**
```html
<h2>Get In Touch</h2>
<!-- Change to: -->
<h2>Contact Me</h2>
```

### Change Submit Button Text:

**In `index.html` (line ~438):**
```html
<button type="submit">Send Message</button>
<!-- Change to: -->
<button type="submit">Get In Touch</button>
```

---

## 📱 Mobile Experience

The form is fully responsive:
- Modal width: 95% on small screens
- Full height scrollable on small devices
- Touch-friendly buttons
- Readable font sizes

### Test on Mobile:
```bash
npm run dev
# Open http://localhost:5174/ on phone
# Click "Get In Touch"
# Test form submission
```

---

## ✨ User Experience Features

### Auto Features:
✅ **Escape Key** - Press ESC to close modal  
✅ **Click Outside** - Click outside modal to close  
✅ **X Button** - Click X to close  
✅ **Form Validation** - Required fields checked  
✅ **Success Message** - Confirmation after sending  
✅ **Scroll Lock** - Body doesn't scroll when modal open  

### Animations:
- Modal fade in (0.3s)
- Form slide up (0.3s)
- Button hover effects
- Close button rotate on hover

---

## 🐛 Troubleshooting

### Form Not Opening
```
✅ Check: Button has id="openContactForm"
✅ Check: JavaScript loaded (check browser console)
✅ Fix: Hard refresh (Ctrl+Shift+R)
```

### Emails Not Received
```
✅ Check: Email address in mailtoLink is correct
✅ Check: Spam folder
✅ Fix: Set up FormSubmit verification (first submission)
```

### Form Looks Broken
```
✅ Check: CSS imported in main.js
✅ Check: No browser console errors
✅ Fix: Clear browser cache and hard refresh
```

### Modal Not Closing
```
✅ Check: No JavaScript errors in console
✅ Click X button or press ESC
✅ Fix: Reload page
```

---

## 📊 Form Data Flow

```
User fills form
    ↓
Clicks "Send Message"
    ↓
JavaScript validates
    ↓
Sends to FormSubmit API
    ↓
Success → Alert + Close modal
    ↓
Fail → Fallback to mailto:
    ↓
Your email gets notification
```

---

## 🚀 Deployment

### Before Deploying:
- ✅ Test form locally
- ✅ Verify email address
- ✅ Set up email service (FormSubmit recommended)
- ✅ Test on mobile
- ✅ Test form submission

### After Deploying to Netlify:
```bash
npm run build
npm deploy
# Test form on live site
```

---

## 📞 Support

- **FormSubmit Issues**: https://formsubmit.co
- **Formspree Issues**: https://formspree.io/docs
- **EmailJS Issues**: https://www.emailjs.com/docs

---

## 🎯 Next Steps

1. ✅ Form is ready to use
2. ✅ Fallback to mailto: works automatically
3. ⏳ (Optional) Set up FormSubmit verification
4. ⏳ Test locally: `npm run dev`
5. ⏳ Deploy: `npm run build && npm deploy`

---

**Your contact form is live! Users can now reach you directly! 🎉**
