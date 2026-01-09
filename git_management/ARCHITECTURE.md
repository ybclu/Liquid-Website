# Architecture Documentation

## Design System

### Color Palette

The Liquid design system uses a carefully curated color palette inspired by Apple's design language:

- **Shark** (`#1D1D1F`): Primary text color, used for headings and body text
- **White** (`#FFFFFF`): Primary background color for main sections
- **Athens Gray** (`#F5F5F7`): Secondary background color for alternating sections
- **Science Blue** (`#0066CC`): High-priority CTA buttons and accent elements

### Typography

- **Font Stack**: System fonts with SF Pro preferred
  - `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif`
- **Heading Scale**: 
  - H1: `text-6xl sm:text-7xl lg:text-8xl` (Hero)
  - H2: `text-5xl sm:text-6xl` (Section headings)
  - H3: `text-2xl` (Card titles)
- **Letter Spacing**: `-0.02em` for headings (tighter spacing)
- **Font Weight**: Bold (`font-bold`) for all headings

### Spacing System

- **Extreme White Space**: Generous padding and margins throughout
  - Section padding: `py-32` (128px vertical)
  - Container padding: `px-6 sm:px-8 lg:px-12`
  - Card spacing: `gap-8 lg:gap-12`
- **Navigation Height**: `h-20` (80px)

### Glass Morphism (Liquid Glass Effect)

The signature "Liquid Glass" effect is achieved through:

- **Background**: `rgba(255, 255, 255, 0.7)` for light glass
- **Backdrop Filter**: `blur(20px)` with `-webkit-backdrop-filter` for browser compatibility
- **Border**: Subtle borders with `border-shark/10` opacity
- **Hover States**: Increased border opacity on hover

**CSS Utility Classes**:
- `.glass`: Light glass effect (white background with blur)
- `.glass-dark`: Dark glass effect (for future dark mode support)

## Component Structure

### Navigation Component (`components/Navigation.tsx`)

**Props**: None (self-contained)

**Features**:
- Sticky positioning with `fixed top-0`
- Glass morphism effect
- Responsive mobile menu with hamburger icon
- Smooth transitions on hover states
- Accessible with ARIA labels

**State Management**:
- `isOpen`: Boolean state for mobile menu toggle

### Button Component (`components/Button.tsx`)

**Props**:
- `variant`: `'primary' | 'secondary'` (default: `'primary'`)
- `children`: ReactNode (button content)
- All standard HTML button attributes

**Variants**:
- **Primary**: Science Blue background, white text, used for main CTAs
- **Secondary**: Glass effect with border, used for secondary actions

**Styling**:
- Rounded full (`rounded-full`)
- Large padding (`px-8 py-4`)
- Focus states with ring utilities

### Card Component (`components/Card.tsx`)

**Props**:
- `title`: string (card heading)
- `description`: string (card body text)
- `icon`: ReactNode (optional icon element)
- `className`: string (optional additional classes)

**Features**:
- Glass morphism effect
- Hover state with border transition
- Icon support (optional)
- Responsive padding (`p-10`)

## Page Structure

### Landing Page (`app/page.tsx`)

**Sections**:

1. **Hero Section**
   - Massive bold typography
   - Centered layout with max-width constraint
   - Two CTA buttons (primary and secondary)
   - White background

2. **Features Section**
   - Grid layout: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
   - Athens Gray background for contrast
   - Six feature cards with icons

## Responsive Breakpoints

Using Tailwind's default breakpoints:
- `sm`: 640px (small tablets)
- `md`: 768px (tablets)
- `lg`: 1024px (desktops)

## File Structure

```
/Users/ybclu/Liquid Website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main landing page
│   │   └── globals.css         # Global styles and utilities
│   └── components/
│       ├── Navigation.tsx      # Sticky glass navigation
│       ├── Button.tsx          # Reusable button component
│       └── Card.tsx            # Feature card component
├── git_management/
│   ├── BUG_TRACKER.md      # Bug tracking system
│   └── ARCHITECTURE.md     # This file
├── tailwind.config.js      # Tailwind configuration with custom colors
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Performance Considerations

- Next.js Image component should be used for any images (not yet implemented)
- Code splitting handled automatically by Next.js App Router
- CSS utilities minimize bundle size
- System fonts reduce font loading time

## Future Enhancements

- Dark mode support with `.glass-dark` utility
- Additional sections (Pricing, Testimonials, Contact)
- Animation library integration (Framer Motion)
- Image optimization with Next.js Image component
- Analytics integration
- A/B testing framework

