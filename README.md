# Modern Portfolio Website

A modern, responsive single-page portfolio website built with React, TypeScript, and Tailwind CSS. Features a clean design, smooth animations, dark/light mode toggle, and is fully responsive across all device sizes.

## ✨ Features

- **Modern Design**: Clean, professional UI with gradient backgrounds and smooth animations
- **Fully Responsive**: Optimized for all Tailwind breakpoints (xs, sm, md, lg, xl, 2xl, 3xl)
- **Dark/Light Mode**: Complete theme switching with system preference detection
- **Smooth Animations**: Custom CSS animations and transitions throughout
- **Interactive Components**: Hover effects, modal dialogs, and micro-interactions
- **SEO Optimized**: Semantic HTML structure and proper meta tags
- **Performance Focused**: Optimized images, lazy loading, and efficient rendering
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4.1.1 with custom utilities
- **Build Tool**: Vite 6.2.0
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI primitives
- **Code Quality**: ESLint, Prettier, Husky hooks
- **Package Manager**: Yarn 4.9.2

## 📱 Responsive Breakpoints

The website is optimized for all major screen sizes:

- **xs**: 475px+ (Mobile phones)
- **sm**: 640px+ (Large mobile phones)
- **md**: 768px+ (Tablets)
- **lg**: 1024px+ (Small laptops)
- **xl**: 1280px+ (Desktops)
- **2xl**: 1536px+ (Large desktops)
- **3xl**: 1920px+ (Ultra-wide displays)

## 🏗️ Project Structure

```
src/
├── components/
│   ├── sections/          # Main page sections
│   │   ├── Hero.tsx       # Landing/Hero section
│   │   ├── About.tsx      # About me section
│   │   ├── Skills.tsx     # Skills & expertise
│   │   ├── Projects.tsx   # Portfolio showcase
│   │   ├── Experience.tsx # Work experience timeline
│   │   ├── Contact.tsx    # Contact form & info
│   │   └── Footer.tsx     # Site footer
│   ├── Navigation.tsx     # Main navigation bar
│   └── ui/               # Reusable UI components
├── data/                 # Sample data and content
├── utils/                # Utility functions
├── types/                # TypeScript type definitions
└── assets/              # Static assets
```

## 🛠️ Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   yarn dev
   ```

4. **Build for production**
   ```bash
   yarn build
   ```

5. **Preview production build**
   ```bash
   yarn preview
   ```

## 📜 Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn build:ts` - TypeScript compilation check
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint
- `yarn lint:fix` - Fix ESLint errors
- `yarn format` - Check code formatting
- `yarn format:write` - Fix code formatting
- `yarn type-check` - Run TypeScript type checking
- `yarn validate` - Run all checks (format, lint, build)

## 🎨 Customization

### Personal Information
Update your personal details in `src/data/portfolio.ts`:

```typescript
export const personalInfo = {
  name: 'Your Name',
  title: 'Your Title',
  description: 'Your description...',
  email: 'your.email@example.com',
  // ... other fields
};
```

### Theme Colors
Customize colors in `src/index.css` by modifying the CSS custom properties in the `:root` and `.dark` selectors.

### Content Sections
Each section component can be customized independently:
- **Hero**: Update greeting, name, and call-to-action
- **About**: Modify personal story and stats
- **Skills**: Add/remove skill categories and technologies
- **Projects**: Showcase your work with project data
- **Experience**: Add your work history and achievements
- **Contact**: Update contact information and form handling

### Styling
The project uses Tailwind CSS with custom utilities. Key files:
- `src/index.css` - Custom styles and animations
- Individual component files - Component-specific styling

## 🌙 Dark Mode

The website includes a complete dark mode implementation:
- System preference detection
- Manual toggle with persistence
- Smooth transitions between themes
- Optimized for both light and dark viewing

## 📱 Mobile Optimization

- Mobile-first responsive design
- Touch-friendly interface elements
- Optimized typography scaling
- Efficient image handling
- Fast loading on mobile networks

## 🔧 Development Notes

### Code Quality
- ESLint configuration for React and TypeScript
- Prettier for consistent code formatting
- Husky pre-commit hooks for quality enforcement
- Comprehensive TypeScript type definitions

### Performance
- Vite for fast development and optimized builds
- Efficient component architecture
- Optimized asset loading
- Tree-shaking and code splitting

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features
- CSS Grid and Flexbox
- CSS custom properties

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or run into issues, please feel free to open an issue on GitHub or contact me directly.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**