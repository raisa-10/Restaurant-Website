# Bella Vista Restaurant Website

A modern, fully responsive restaurant website built with Next.js, TypeScript, Tailwind CSS, and Redux. Features include menu browsing, cart management, favorites, table booking, and user authentication.

## ✨ Features

### Core Functionality
- **Landing Page** - Hero section with top dishes and featured chefs
- **Menu Page** - Browse dishes by category with filtering and sorting
- **Dish Details** - Individual dish pages with full information
- **Shopping Cart** - Add/remove items, quantity management (persists after refresh)
- **Favorites** - Save favorite dishes (persists after refresh)
- **Table Booking** - Complete reservation form with validation
- **Authentication** - Login/Register with form validation

### Technical Features
- **🌗 Dark/Light Mode** - Toggle between themes with smooth transitions
- **📱 Fully Responsive** - Mobile, tablet, and desktop optimized
- **🔄 State Persistence** - Cart, favorites, and auth state survive page refreshes
- **✅ Form Validation** - No empty fields allowed, proper email/phone validation
- **🛡️ Protected Features** - Login required for cart, favorites, and booking
- **🎨 Clean UI** - Proper spacing, typography, and modern design

## 🛠️ Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit + Redux Persist
- **Icons**: Lucide React
- **Theme**: Next Themes
- **Images**: Next.js Image Optimization

## 🚀 Prerequisites

- **Node.js**: Version 20.9.0 or higher
- **npm**: Latest version

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd restauratn-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🗂️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── booking/           # Table reservation page
│   ├── cart/              # Shopping cart page
│   ├── chefs/             # Chefs showcase page
│   ├── dish/[id]/         # Individual dish details
│   ├── favorites/         # User favorites page
│   ├── menu/              # Menu browsing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Landing page
├── components/            # Reusable React components
│   ├── AuthModal.tsx      # Login/Register modal
│   ├── Header.tsx         # Navigation header
│   ├── Providers.tsx      # Redux provider wrapper
│   └── ThemeProvider.tsx  # Theme provider wrapper
├── data/                  # Static data
│   └── dummyData.ts       # Menu items and chef data
└── store/                 # Redux store configuration
    ├── slices/           # Redux slices
    │   ├── authSlice.ts   # Authentication state
    │   ├── cartSlice.ts   # Shopping cart state
    │   └── favoritesSlice.ts # Favorites state
    ├── hooks.ts          # Typed Redux hooks
    └── index.ts          # Store configuration with persistence
```

## 🎯 Key Features Explained

### Authentication System
- Modal-based login/register forms
- Form validation (no empty fields, valid email format)
- User state persists across sessions
- Protected routes show login prompt

### Shopping Cart
- Add/remove items with quantity controls
- Automatic price calculations including tax and delivery
- Cart state persists after page refresh
- Login required to add items

### Favorites System
- Heart icon toggle for favorite dishes
- Dedicated favorites page
- State persistence across sessions
- Login required to save favorites

### Table Booking
- Comprehensive reservation form
- Date/time validation (no past dates)
- Contact information validation
- Confirmation page with booking details

### Responsive Design
- Mobile-first approach
- Adaptive typography (text sizes scale appropriately)
- Touch-friendly interface on mobile
- Optimized layouts for all screen sizes

### Dark/Light Mode
- System preference detection
- Manual toggle in header
- Smooth color transitions
- Persistent theme selection

## 🎨 Design System

### Colors
- **Primary Orange**: `#f97316` (Orange 500)
- **Dark Background**: `#111827` (Gray 900)
- **Light Background**: `#ffffff` (White)
- **Text Dark**: `#374151` (Gray 700)
- **Text Light**: `#9ca3af` (Gray 400)

### Typography
- **Font Family**: Inter (Clean, modern sans-serif)
- **Responsive Scaling**: `text-sm` to `text-6xl` across breakpoints
- **Font Weights**: 400 (normal) to 700 (bold)

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Consistent padding, hover states, disabled states
- **Forms**: Proper validation feedback, accessible labels
- **Navigation**: Sticky header, mobile hamburger menu

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Breakpoints

- **Mobile**: `< 640px`
- **Tablet**: `640px - 1024px`
- **Desktop**: `> 1024px`

All components are fully responsive with appropriate:
- Grid layouts (1 col mobile → 2-4 cols desktop)
- Typography scaling
- Spacing adjustments
- Interactive element sizing

## 🗃️ Data Structure

### Dish Object
```typescript
{
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  preparationTime: number
  ingredients: string[]
  isVegetarian: boolean
  isSpicy: boolean
}
```

### Chef Object
```typescript
{
  id: string
  name: string
  specialty: string
  experience: number
  image: string
  bio: string
  rating: number
}
```

## 🚫 What's NOT Included

- Backend API calls
- Real payment processing
- Email sending functionality
- User registration/login with backend
- Real-time availability checking
- localStorage/sessionStorage (uses Redux Persist instead)

## 🔮 Future Enhancements

- Backend integration with API
- Real user authentication
- Payment gateway integration
- Order tracking system
- Review and rating system
- Multi-language support
- Advanced search and filters

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
