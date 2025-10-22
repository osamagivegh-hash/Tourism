# Riyadh Season - Luxury Tourism Website

A beautiful, responsive React + Tailwind CSS website for Riyadh Season luxury tourism experiences.

## Features

- 🏨 **Luxury Hotels**: Premium accommodations with exclusive offers
- 🍽️ **Fine Dining**: World-class restaurants and VIP chef experiences  
- 🎭 **Entertainment**: Concerts, theater shows, and family events
- 🗺️ **Interactive Map**: Discover venues and attractions
- 📱 **Responsive Design**: Optimized for all devices
- 🌟 **Arabic RTL Support**: Full right-to-left language support

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
vercel

# For production deployment
vercel --prod
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect it's a Vite project
4. Deploy with one click

### Option 3: Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Vercel will auto-configure the build settings
5. Click "Deploy"

## Build Configuration

The project is pre-configured for Vercel with:

- ✅ `vercel.json` - Deployment configuration
- ✅ `.vercelignore` - Files to exclude from deployment
- ✅ Optimized Vite build settings
- ✅ Proper asset caching headers
- ✅ SPA routing support

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind CSS imports
├── public/
│   └── vite.svg         # Favicon
├── vercel.json          # Vercel deployment config
├── .vercelignore        # Vercel ignore file
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS config
├── postcss.config.js    # PostCSS configuration
└── package.json         # Dependencies and scripts
```

## Environment Variables

No environment variables required for basic deployment.

## Performance Optimizations

- 🚀 **Code Splitting**: Automatic vendor chunk separation
- 📦 **Tree Shaking**: Unused code elimination
- 🖼️ **Image Optimization**: Optimized Unsplash images
- 💾 **Asset Caching**: Long-term caching for static assets
- ⚡ **Fast Loading**: Optimized bundle sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Riyadh Season. All rights reserved.
