# Rentera Landing Page

Modern, responsive parallax landing page for Rentera - a platform offering turnkey single-listing websites for villa/apartment rentals with agency calendar integration and identity reporting integration.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with perfect display on all devices
- **Parallax Effects**: Smooth parallax scrolling with react-scroll-parallax
- **Theme System**: Three theme variants (Breeze, Sage, Lavender) with localStorage persistence
- **Modern UI**: Clean, soft design with generous whitespace and rounded corners
- **Micro-animations**: Framer Motion powered smooth animations and transitions
- **Interactive Charts**: Recharts integration for data visualization
- **Form Validation**: Front-end form validation with error states
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation
- **SEO Optimized**: Meta tags, Open Graph, and Twitter cards

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **react-scroll-parallax** for parallax effects
- **Recharts** for data visualization
- **Lucide React** for icons

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rentera
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── NavBar.tsx      # Navigation bar with theme switcher
│   ├── Hero.tsx        # Hero section with parallax
│   ├── FeatureGrid.tsx # Features showcase
│   ├── ParallaxBand.tsx # Parallax separator
│   ├── Integrations.tsx # Integration features
│   ├── ThemesShowcase.tsx # Theme selection
│   ├── Pricing.tsx     # Pricing plans
│   ├── ChartsShowcase.tsx # Data visualization
│   ├── References.tsx  # Testimonials
│   ├── CTAForm.tsx     # Contact form
│   ├── Footer.tsx      # Footer with links
│   └── Icon.tsx        # Icon wrapper component
├── hooks/
│   └── useTheme.ts     # Theme management hook
├── data/
│   └── references.ts   # Testimonial data
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles and Tailwind
```

## 🎨 Theme System

The application includes three theme variants:

- **Breeze**: Blue theme (default)
- **Sage**: Green theme
- **Lavender**: Purple theme

Themes are persisted in localStorage and affect:
- Primary colors
- Gradient backgrounds
- Chart colors
- UI accents

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Sections

1. **Hero**: Main headline with parallax background
2. **Features**: 6 feature cards with icons
3. **Integrations**: 3 integration types
4. **Themes**: Interactive theme showcase
5. **Pricing**: 3 pricing plans with comparison
6. **Charts**: Data visualization examples
7. **References**: Customer testimonials
8. **Contact Form**: Lead generation form

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support, email support@rentera.com or create an issue in the repository.

---

Built with ❤️ for Rentera
