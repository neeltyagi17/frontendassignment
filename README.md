# Product Management Dashboard

A complete React frontend application for managing products with a modern, responsive UI.

## Features

- **Dual View Modes**: Toggle between Card View (grid) and List View (table)
- **Real-time Search**: Search products by name with 500ms debounce
- **Product Management**: Add, edit, and delete products
- **Form Validation**: Comprehensive validation with clear error messages
- **Pagination**: Client-side pagination with configurable page size (5, 10, 20, 50)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── ProductCard.jsx      # Card view component
│   ├── ProductForm.jsx       # Add/Edit product form
│   ├── ProductList.jsx       # Main list component with view toggle
│   ├── ProductTable.jsx      # Table view component
│   ├── Pagination.jsx        # Pagination controls
│   └── SearchBar.jsx         # Search input with debounce
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                # Global styles with Tailwind
```

## Component Details

### App.jsx
Main application component that manages:
- Product state
- Search filtering
- Pagination logic
- Form modal state

### ProductForm.jsx
Reusable form component for adding and editing products with:
- Required fields: Name, Price, Category
- Optional fields: Stock, Description
- Real-time validation
- Error messages

### ProductList.jsx
Container component that:
- Toggles between Card and Table views
- Renders appropriate view component

### SearchBar.jsx
Search input with:
- 500ms debounce for performance
- Real-time filtering

### Pagination.jsx
Pagination component with:
- Previous/Next buttons
- Page number display with ellipsis
- Smart page number rendering

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

## Features in Detail

### Product Form Fields
- **Name** (required): Product name
- **Price** (required): Numeric value, must be positive
- **Category** (required): Select from predefined categories
- **Stock** (optional): Numeric value, non-negative
- **Description** (optional): Text description

### View Modes
- **Card View**: Grid layout with product cards
- **List View**: Table layout with all product details

### Data Storage
All product data is stored in React state (in-memory only). No backend or API is used.


