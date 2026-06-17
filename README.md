# VertexSoft - Premium IT Company Website

A cutting-edge, futuristic website for VertexSoft, a premium AI and software solutions company. Built with React, Vite, Tailwind CSS, and Framer Motion.

**Live Demo:** https://sravani-chandhanam.github.io/VertexSoft/

## 🚀 Features

- **Modern Dark Theme** - Sleek, professional dark interface with glassmorphism design
- **Responsive Design** - Perfectly optimized for desktop, tablet, and mobile devices
- **Advanced Animations** - Smooth transitions and interactive elements powered by Framer Motion
- **Multiple Pages** - Complete website with 9 different pages
- **Interactive Components** - Dynamic carousels, accordions, and modals
- **Analytics Dashboard** - Real-time project tracking with Recharts
- **Authentication Pages** - Login and registration with form validation
- **Dark/Light Mode** - Theme toggle functionality
- **Optimized Performance** - Fast loading with Vite

## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **Recharts** - Data visualization charts
- **React Hook Form** - Form management

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Common.jsx    # Basic components (Container, Button, Card, etc.)
│   ├── Navbar.jsx    # Navigation bar
│   ├── Footer.jsx    # Footer component
│   ├── Hero.jsx      # Hero sections
│   ├── Services.jsx  # Services components
│   ├── Projects.jsx  # Projects showcase
│   ├── Testimonials.jsx  # Testimonials carousel
│   ├── Pricing.jsx   # Pricing cards
│   ├── FAQ.jsx       # FAQ accordion
│   └── Newsletter.jsx # Newsletter signup
├── pages/            # Page components
│   ├── Home.jsx      # Homepage
│   ├── About.jsx     # About page
│   ├── Services.jsx  # Services page
│   ├── Projects.jsx  # Projects page
│   ├── Careers.jsx   # Careers page
│   ├── Blog.jsx      # Blog page
│   ├── Contact.jsx   # Contact form
│   ├── Login.jsx     # Login page
│   ├── Register.jsx  # Registration page
│   └── Dashboard.jsx # Analytics dashboard
├── context/          # React context
│   └── ThemeContext.jsx  # Dark/light mode context
├── hooks/            # Custom React hooks
│   └── useAnimation.js   # Animation hooks
├── utils/            # Utility functions
│   ├── animations.js # Animation variants
│   └── data.js      # Sample data
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🎨 Design Features

### Glassmorphism
- Translucent glass-effect cards with backdrop blur
- Modern, premium appearance
- Perfect for dark theme

### Neon Effects
- Glowing text and elements
- Animated gradients
- Color palette: Blue (#00d4ff), Cyan (#00ffff), Purple (#b000ff), Pink (#ff006e)

### Animations
- Page transitions
- Scroll reveal effects
- Hover animations
- Floating particles
- Staggered content animations

### Color Palette
- **Primary Blue**: #00d4ff
- **Cyan**: #00ffff
- **Purple**: #b000ff
- **Pink**: #ff006e
- **Green**: #00ff88
- **Dark BG**: #111827

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd VertexSoft
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 📄 Pages Overview

### Home
- Hero section with CTA buttons
- Stats counter
- Services preview
- Featured projects
- Testimonials carousel
- Pricing cards
- FAQ section
- Newsletter signup

### About
- Company story
- Core values
- Team members
- Statistics

### Services
- Detailed service cards
- AI & Machine Learning
- Web Development
- Mobile App Development
- UI/UX Design
- SaaS Development
- Cloud Solutions
- Automation Systems
- Cybersecurity

### Projects
- Project showcase
- Filtering options
- Case studies
- Project details

### Careers
- Open positions
- Benefits
- Company culture
- Team information

### Blog
- Latest articles
- Categories
- Author information
- Reading time

### Contact
- Contact form
- Office locations
- Contact information
- Response time

### Login/Register
- User authentication
- OAuth options
- Form validation

### Dashboard
- Project analytics
- Statistics
- Charts and graphs
- Recent projects

## 🎯 Components

### Common Components
- `Container` - Max-width wrapper
- `Section` - Padded section with ID
- `SectionTitle` - Title with subtitle
- `Button` - CTA button with variants
- `Card` - Glassmorphic card
- `Grid` - Responsive grid layout
- `Badge` - Colored badges

### Feature Components
- `HeroSection` - Full-width hero
- `ServicesSection` - Service cards grid
- `ProjectsSection` - Project showcase
- `TestimonialsSection` - Testimonials carousel
- `PricingSection` - Pricing cards
- `FAQSection` - Accordion component
- `NewsletterSection` - Email signup

## 🎬 Animations

All animations are powered by Framer Motion with custom variants:
- `fadeInUp` - Fade in with upward motion
- `slideInLeft/Right` - Slide from sides
- `scaleIn` - Scale animation
- `staggerContainer/Item` - Staggered animations
- `floatingAnimation` - Floating effect
- `glowAnimation` - Glow effect

## 🔒 Features

- **Responsive Navbar** - Fixed navbar with mobile menu
- **Smooth Scrolling** - Native scroll behavior
- **Form Validation** - Contact form with validation
- **Dark/Light Mode** - Theme persistence with localStorage
- **Mobile Optimized** - Touch-friendly UI
- **Accessibility** - Semantic HTML and ARIA labels
- **Performance** - Optimized images and code splitting

## 📊 Data Integration

The site includes sample data for:
- Services
- Projects
- Testimonials
- Pricing plans
- FAQ items
- Blog posts
- Career positions

All data is stored in `src/utils/data.js` and can be easily connected to a backend API.

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  neon: {
    blue: '#00d4ff',
    cyan: '#00ffff',
    purple: '#b000ff',
    pink: '#ff006e',
    green: '#00ff88',
  }
}
```

### Typography
Fonts are loaded from Google Fonts:
- **Inter** - Main font family
- **Fira Code** - Monospace font

### Animations
Modify animation variants in `src/utils/animations.js`

## 📦 Dependencies

All dependencies are lightweight and production-ready:
- react@^18.2.0
- framer-motion@^10.16.4
- tailwindcss@^3.3.5
- react-router-dom@^6.17.0
- lucide-react@^0.292.0
- recharts@^2.10.3
- react-hook-form@^7.47.0

## 🌐 Deployment

Build for production:
```bash
npm run build
```

The `dist` folder contains optimized files ready for deployment to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is available for personal and commercial use.

## 👤 Author

Created for VertexSoft - Engineering the Future

---

**Note**: This is a frontend template. For production use, connect this with a backend API for authentication, form submissions, and data management.
