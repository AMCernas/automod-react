# AutoMod Pro - Car Modifications Brand Page

A modern, professional car modifications brand page built with React, following SOLID principles and DRY best practices.

## Features

- 🚗 **Hero Section**: Eye-catching landing section with call-to-action
- 🛠️ **Services Showcase**: Display of available modification services
- 🎨 **Project Gallery**: Featured modification projects
- 📞 **Contact Form**: Functional contact form with validation
- 📱 **Responsive Design**: Mobile-first, fully responsive layout
- ⚡ **Modern React**: Built with React 19 and modern hooks

## Architecture

This project follows industry best practices:

### SOLID Principles
- **Single Responsibility**: Each component has one clear purpose
- **Open/Closed**: Components are extensible via props
- **Liskov Substitution**: Components are interchangeable
- **Interface Segregation**: Focused, minimal prop interfaces
- **Dependency Inversion**: Components depend on abstractions (hooks)

### DRY Principles
- Reusable UI components
- Custom hooks for shared logic
- Centralized constants and configuration
- Service layer for data management

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed documentation.

## Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   └── features/        # Feature-specific components
├── hooks/               # Custom React hooks
├── services/            # Data layer
├── utils/               # Utilities and constants
└── App.jsx             # Main application
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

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

## Components

### UI Components

- **Button**: Reusable button with variants (primary, secondary, outline, ghost)
- **Card**: Container component for content cards
- **Container**: Layout wrapper with consistent max-widths
- **Section**: Page section with title and subtitle support

### Feature Components

- **Header**: Sticky navigation header with mobile menu
- **Hero**: Landing section with gradient background
- **Services**: Services grid with modification types
- **Gallery**: Featured projects showcase
- **Contact**: Contact form with validation
- **Footer**: Footer with links and contact info

## Custom Hooks

### useCarModifications

Fetches and manages car modifications data:

```javascript
const { modifications, loading, error } = useCarModifications(category);
```

### useContactForm

Manages contact form state and validation:

```javascript
const {
  formData,
  errors,
  isSubmitting,
  handleChange,
  handleSubmit
} = useContactForm();
```

## Services

### modificationsService

Data fetching service for modifications and projects:

- `getModifications()` - Get all modifications
- `getModificationById(id)` - Get modification by ID
- `getModificationsByCategory(category)` - Get by category
- `getFeaturedProjects()` - Get featured projects

## Styling

- Component-scoped CSS files
- BEM-like naming conventions
- CSS variables for theming
- Responsive design with mobile-first approach

## Configuration

Edit `src/utils/constants.js` to customize:

- Brand name and tagline
- Navigation items
- Contact information
- Social media links

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Author

Built with ❤️ following modern React best practices
