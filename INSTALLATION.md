# Wycherley International School Website - Installation Guide

## Quick Start

This is a complete React website for Wycherley International School with modern design, animations, and all requested features.

## What's Included

✅ **Complete React Application** with 10+ components
✅ **Professional Design** based on the template you provided
✅ **Responsive Layout** - works on all devices
✅ **Contact Form** with validation
✅ **Image Gallery** with lightbox functionality
✅ **Testimonials Slider** with navigation
✅ **Smooth Animations** throughout the site
✅ **Cambridge Pathway** showcase
✅ **School Levels** sections

## Installation Steps

### Step 1: Install Node.js
If you don't have Node.js installed, download it from https://nodejs.org/
(Recommended: LTS version)

### Step 2: Navigate to Project Folder
Open terminal/command prompt and navigate to the project:
```bash
cd wycherley-website
```

### Step 3: Install Dependencies
```bash
npm install
```

This will install all required packages:
- react & react-dom
- react-router-dom
- framer-motion
- react-icons

### Step 4: Start Development Server
```bash
npm start
```

The website will automatically open in your browser at http://localhost:3000

## Building for Production

To create a production-ready build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that you can deploy to any web server.

## Deployment Options

### Option 1: Deploy to Netlify (Easiest)
1. Create account at https://netlify.com
2. Drag and drop the `build` folder
3. Done! Your site is live

### Option 2: Deploy to Vercel
1. Create account at https://vercel.com
2. Connect your GitHub repository
3. Vercel automatically detects React and deploys

### Option 3: Traditional Web Hosting
1. Run `npm run build`
2. Upload contents of `build` folder to your web host
3. Configure server to serve index.html

## Customization Guide

### Changing Colors
Edit `src/App.css` and modify CSS variables:
```css
:root {
  --primary-color: #1a4d7c;      /* Main blue color */
  --secondary-color: #d4af37;    /* Gold accent color */
  --accent-color: #e74c3c;       /* Red accent */
}
```

### Changing Content

**Hero Section:** Edit `src/components/Hero.jsx`
- Modify the `slides` array to change hero content
- Update images by changing the URLs

**About Section:** Edit `src/components/About.jsx`
- Update text content
- Modify statistics

**Contact Information:** Edit `src/components/Contact.jsx` and `src/components/Footer.jsx`
- Change phone numbers, email, address

**Images:** Replace Unsplash URLs with your own images throughout the components

### Adding New Pages
1. Create new component in `src/components/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Header.jsx`

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
PORT=3001 npm start
```

### Dependencies Installation Issues
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
Make sure you're using Node.js version 14 or higher:
```bash
node --version
```

## File Structure

```
wycherley-website/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # All React components
│   │   ├── Header.jsx/css      # Navigation header
│   │   ├── Hero.jsx/css        # Hero slider section
│   │   ├── About.jsx/css       # About section
│   │   ├── CambridgePathway.jsx/css  # Cambridge pathway
│   │   ├── SchoolLevels.jsx/css      # School levels
│   │   ├── Features.jsx/css    # Features section
│   │   ├── Gallery.jsx/css     # Image gallery
│   │   ├── Testimonials.jsx/css      # Testimonials slider
│   │   ├── Contact.jsx/css     # Contact form
│   │   └── Footer.jsx/css      # Footer
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global styles
│   ├── index.js                # Entry point
│   └── index.css               # Base styles
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## Features Overview

### 1. Header
- Sticky navigation that changes on scroll
- Mobile hamburger menu
- Top bar with contact info and social links
- Dropdown menus

### 2. Hero Section
- Auto-rotating slides (changes every 5 seconds)
- Smooth fade transitions
- Call-to-action buttons
- Scroll indicator

### 3. About Section
- Statistics cards with hover effects
- Image with overlay badge
- Responsive grid layout

### 4. Cambridge Pathway
- 4-stage educational pathway
- Color-coded cards
- Timeline layout

### 5. School Levels
- Elementary, Primary, Junior, Senior sections
- Image hover overlays
- Detailed descriptions

### 6. Features Section
- Key benefits with icons
- Dark theme background
- Hover animations

### 7. Gallery
- Grid layout with 6 images
- Lightbox for full-screen viewing
- Click to expand functionality

### 8. Testimonials
- Slider with 3 parent testimonials
- Previous/Next navigation
- Dot indicators
- Auto-generated avatars

### 9. Contact Form
- Name, email, phone, subject, message fields
- Form validation
- Contact information cards
- Responsive layout

### 10. Footer
- 4-column layout
- Quick links
- Contact information
- Social media links
- Copyright notice

## Browser Compatibility

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images
- CSS animations (no JavaScript libraries for basic animations)
- Code splitting with React.lazy (can be added)
- Production build is minified and optimized

## Support & Contact

For technical support or questions:
- Email: admissions@wis.lk
- Phone: +94 77 773 0730

## License

© 2024 Wycherley International School. All rights reserved.
