# Wycherley International School Website

A modern, professional React website for Wycherley International School - the first school in Sri Lanka to follow the Cambridge Curriculum.

## Features

- 🎨 Modern and professional design with smooth animations
- 📱 Fully responsive across all devices
- 🖼️ Image gallery with lightbox functionality
- 💬 Parent testimonials slider
- 📧 Contact form with validation
- 🎓 Cambridge Pathway showcase
- 🏫 School levels overview
- ⚡ Fast and optimized performance

## Tech Stack

- React 18
- React Router DOM
- Framer Motion (for animations)
- React Icons
- Modern CSS with CSS Variables

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies
\`\`\`bash
npm install
\`\`\`

2. Start the development server
\`\`\`bash
npm start
\`\`\`

The website will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the \`build\` folder.

## Project Structure

\`\`\`
wycherley-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── CambridgePathway.jsx & CambridgePathway.css
│   │   ├── SchoolLevels.jsx & SchoolLevels.css
│   │   ├── Features.jsx & Features.css
│   │   ├── Gallery.jsx & Gallery.css
│   │   ├── Testimonials.jsx & Testimonials.css
│   │   ├── Contact.jsx & Contact.css
│   │   ├── Footer.jsx & Footer.css
│   │   └── index.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
\`\`\`

## Customization

### Colors

Customize the color scheme in \`src/App.css\`:

\`\`\`css
:root {
  --primary-color: #1a4d7c;
  --secondary-color: #d4af37;
  --accent-color: #e74c3c;
}
\`\`\`

### Content

Edit component files in \`src/components/\` to modify content.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2024 Wycherley International School. All rights reserved.
