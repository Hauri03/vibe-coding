# Sweet Scoops for a Cause - NuxtJS App

This is a modern NuxtJS conversion of the original charity ice cream event website. The application maintains all the original functionality while leveraging Vue.js components and modern web development practices.

## Features

- 🍦 **Interactive Ice Cream Ordering** - Modal-based ordering system with form validation
- 💰 **Donation System** - Multiple donation options with custom amounts
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- ✨ **Smooth Animations** - CSS animations and transitions for enhanced UX
- 📧 **Contact Form** - Functional contact form with validation
- 🎨 **Modern Design** - Beautiful gradients, shadows, and typography

## Tech Stack

- **Nuxt 3** - The intuitive Vue framework
- **Vue 3** - Progressive JavaScript framework
- **CSS3** - Modern styling with custom properties and animations
- **Font Awesome** - Icon library
- **Google Fonts** - Fredoka One and Open Sans fonts

## Project Structure

```
charity-ice-cream-nuxt/
├── assets/
│   └── css/
│       └── main.css          # Global styles and CSS variables
├── components/
│   ├── AboutSection.vue      # About our mission section
│   ├── ContactSection.vue    # Contact form and info
│   ├── DonateSection.vue     # Donation options
│   ├── FlavorsSection.vue    # Ice cream flavors grid
│   ├── HeroSection.vue       # Hero banner with stats
│   ├── Notification.vue      # Toast notification system
│   └── OrderModal.vue        # Ice cream ordering modal
├── layouts/
│   └── default.vue           # Header, footer, and main layout
├── pages/
│   └── index.vue             # Main homepage
├── nuxt.config.ts            # Nuxt configuration
└── package.json              # Dependencies and scripts
```

## Key Improvements from Original

### Component Architecture
- **Modular Components**: Each section is now a reusable Vue component
- **Props & Emits**: Proper component communication
- **Composition API**: Modern Vue 3 reactive patterns

### Enhanced Functionality
- **Better Form Validation**: Email validation and required field checks
- **Loading States**: Visual feedback during form submissions
- **Error Handling**: User-friendly error messages
- **Accessibility**: Better keyboard navigation and screen reader support

### Modern Development Practices
- **TypeScript Support**: Type-safe configuration
- **Auto-imports**: Nuxt auto-imports for components and composables
- **SEO Optimization**: Meta tags and structured data
- **Performance**: Optimized bundles and lazy loading

## Installation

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

## Component Details

### HeroSection
- Animated counter statistics
- Parallax scrolling effects
- Call-to-action buttons with smooth scrolling

### FlavorsSection
- Interactive flavor cards
- Hover animations
- Order modal integration

### OrderModal
- Complete order form
- Real-time total calculation
- Form validation and submission

### DonateSection
- Preset donation amounts
- Custom donation input
- Processing animations

### ContactSection
- Contact information display
- Functional contact form
- Email validation

### Notification System
- Toast notifications for user feedback
- Auto-dismiss functionality
- Success and error states

## Customization

### Colors and Theming
The app uses CSS custom properties for easy theming. Modify the variables in `assets/css/main.css`:

```css
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  --accent-color: #45b7d1;
  /* ... more variables */
}
```

### Adding New Sections
1. Create a new component in `components/`
2. Import and use in `pages/index.vue`
3. Add navigation links in `layouts/default.vue`

### Animation Customization
All animations use CSS keyframes and can be modified in the global styles or component-specific styles.

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: Responsive images and lazy loading
- **CSS Optimization**: Purged unused styles
- **Preloading**: Critical resource preloading

## Deployment

The application can be deployed to any static hosting service:

```bash
# Generate static files
npm run generate

# Deploy the .output/public folder
```

Recommended platforms:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.