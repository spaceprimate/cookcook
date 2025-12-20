# COOKCOOK

A React recipe management app with editable ingredients, instructions, and timers.

## Features

- **Recipe Management**: Add multiple recipes with ingredients and instructions
- **Editable Content**: Click edit icon to modify ingredients/instructions, click save to store changes
- **Timer Functionality**: Set a timer in minutes with countdown display and beep alert
- **Persistent Storage**: All recipe data is automatically saved to localStorage
- **Responsive Design**: Built with React Bootstrap for mobile-friendly layout

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Redux Toolkit** for state management
- **React Bootstrap** for UI components
- **localStorage** for data persistence

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build

Create a production build:

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Use

1. **Add a Recipe**: Click the "Add Recipe" button to create a new recipe row
2. **Edit Ingredients**: Click the pencil icon in the Ingredients column, enter text, then click the checkmark to save
3. **Edit Instructions**: Click the pencil icon in the Instructions column, enter text, then click the checkmark to save
4. **Set Timer**: Enter the number of minutes and click "Start" to begin countdown
5. **Timer Alert**: When the timer reaches zero, you'll hear 5 beep sounds

All changes are automatically saved to your browser's localStorage and will persist between sessions.

## Project Structure

```
src/
├── components/          # React components
│   ├── IngredientsColumn.tsx
│   ├── InstructionsColumn.tsx
│   ├── TimerColumn.tsx
│   └── RecipeRow.tsx
├── store/              # Redux store and slices
│   ├── store.ts
│   ├── recipesSlice.ts
│   └── hooks.ts
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## React + TypeScript + Vite Template Details

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
