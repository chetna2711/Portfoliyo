# React Animated Portfolio Website

A beautiful, fully responsive one-page portfolio website built with React, featuring smooth scroll animations with AOS (Animate On Scroll).

## Features

✨ **Modern UI Design**

- Clean, professional design suitable for developers and designers
- Smooth gradient backgrounds and animations
- Responsive layout for mobile, tablet, and desktop

🎨 **Smooth Animations**

- AOS (Animate On Scroll) integration for scroll-triggered animations
- Staggered animations for project cards
- Fade-up, fade-right, and zoom-in animations
- Smooth page transitions with scroll behavior

📱 **Fully Responsive**

- Mobile-first design approach
- Optimized for all screen sizes
- Hamburger menu for mobile navigation
- Flexible grid layouts

🎯 **Performance Optimized**

- Fast load times with Vite
- Optimized animations that don't impact performance
- Clean, maintainable code structure

## Project Structure

```
src/
├── App.jsx                 # Main application component with AOS initialization
├── App.css                 # Global styles and animations
├── index.css               # Base styling
├── components/
│   ├── Navbar.jsx          # Fixed navigation bar with smooth scroll
│   ├── Navbar.css
│   ├── Hero.jsx            # Hero section with animated intro
│   ├── Hero.css
│   ├── About.jsx           # About section with stats
│   ├── About.css
│   ├── Skills.jsx          # Skills with progress bars
│   ├── Skills.css
│   ├── Projects.jsx        # Project cards with hover effects
│   ├── Projects.css
│   ├── Contact.jsx         # Contact form and info
│   ├── Contact.css
│   ├── Footer.jsx          # Footer with links
│   └── Footer.css
└── main.jsx               # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Install dependencies:**

```bash
npm install
```

The project already includes AOS. If you need to reinstall it:

```bash
npm install aos
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Sections Overview

### 1. Navbar

- Fixed positioning at the top
- Smooth scroll navigation to each section
- Mobile hamburger menu
- Glass-morphism effect with backdrop blur

### 2. Hero Section

- Animated title with gradient text
- Call-to-action button
- Scroll indicator with animation
- Responsive layout with image placeholder

### 3. About Section

- Fade-up animation on scroll
- Personal bio and description
- Stats cards showing experience, projects, clients

### 4. Skills Section

- Skill cards with progress bars
- Animated progress fill
- Technology tags with zoom-in animation
- Hover effects with smooth transitions

### 5. Projects Section

- Project cards with images and descriptions
- Staggered animations for each card (100ms delay between cards)
- Hover effects with overlay
- Technology tags for each project
- Easy to customize with your own projects

### 6. Contact Section

- Two-column layout (responsive)
- Contact information with icons
- Contact form with validation
- Social media links
- Success message after form submission

### 7. Footer

- Multiple sections with links
- Gradient divider line
- Copyright information
- Quick links and social connections

## Customization

### Adding Your Information

1. **Update Hero Section** - Edit `src/components/Hero.jsx`:
   - Change name and role
   - Update introduction text
   - Modify the emoji avatar or replace with an image

2. **Update About Section** - Edit `src/components/About.jsx`:
   - Replace bio text
   - Update stats numbers

3. **Update Skills Section** - Edit `src/components/Skills.jsx`:
   - Modify `skillsData` array with your skills
   - Change skill levels and icons
   - Update technology tags

4. **Update Projects** - Edit `src/components/Projects.jsx`:
   - Modify `projectsData` array
   - Update project titles, descriptions, and links
   - Change project images/icons

5. **Update Contact** - Edit `src/components/Contact.jsx`:
   - Update email address
   - Change phone number and location
   - Update social media links

### Modifying Colors

Edit CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #6366f1; /* Main brand color */
  --secondary-color: #8b5cf6; /* Secondary gradient color */
  --accent-color: #ec4899; /* Accent color */
  --text-color: #1f2937; /* Primary text color */
  --text-light: #6b7280; /* Secondary text color */
  --bg-color: #ffffff; /* Background color */
  --bg-light: #f9fafb; /* Light background */
  --bg-dark: #1f2937; /* Dark background */
}
```

### Adjusting Animations

**AOS Settings** in `src/App.jsx`:

```javascript
AOS.init({
  duration: 800, // Animation duration in ms
  easing: "ease-in-out-cubic",
  once: false, // Set to true to animate only once
  mirror: false, // Animate again when scrolling up
  offset: 100, // Trigger animation before element is in view
});
```

**Animation Types:**

- `fade-up` - Fade in while moving up
- `fade-right` - Fade in while moving right
- `zoom-in` - Zoom in effect
- Add delays: `data-aos-delay="100"` (in milliseconds)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **AOS** - Scroll animation library
- **CSS3** - Modern styling with variables and gradients
- **HTML5** - Semantic markup

## Performance Tips

1. The animations use `will-change` and `transform` for optimal performance
2. AOS is initialized with `once: false` to allow re-animation on scroll
3. Progress bars animate with CSS `fillProgress` keyframe animation
4. All transitions use hardware-accelerated properties

## File Sizes

- Production build is optimized with Vite
- Minimal JavaScript footprint with React functional components
- CSS is modular and only loads what's needed

## License

Free to use and modify for personal and commercial projects.

## Support

For issues or questions:

1. Check the component files for inline comments
2. Review CSS files for styling variables
3. Ensure all dependencies are installed: `npm install`

## Future Enhancements

Possible additions:

- Dark mode toggle
- Blog section with markdown support
- Client testimonials carousel
- Animated skill chart/graph
- Integration with form service (Formspree, Netlify Forms, etc.)
- Image optimization and lazy loading
- PWA capabilities

---

Enjoy building your portfolio! 🚀
