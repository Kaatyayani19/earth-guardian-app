# Earth Guardian App

A modern, responsive web application built to help people become guardians of the Earth by encouraging eco-friendly awareness and action.

**Live demo:** [earth-guardian-app.vercel.app](https://earth-guardian-app.vercel.app)

## Features

- Clean, responsive interface that works on desktop and mobile
- Multi-page navigation with client-side routing
- Interactive charts and data visualizations
- Accessible UI components with light and dark theme support
- Form handling with input validation
- Toast notifications for instant user feedback

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [React 18](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Build Tool | [Vite](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) with [Radix UI](https://www.radix-ui.com/) |
| Routing | [React Router](https://reactrouter.com/) |
| Data Fetching | [TanStack Query](https://tanstack.com/query) |
| Forms & Validation | [React Hook Form](https://react-hook-form.com/) and [Zod](https://zod.dev/) |
| Charts | [Recharts](https://recharts.org/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Testing | [Vitest](https://vitest.dev/) and React Testing Library |
| Deployment | [Vercel](https://vercel.com/) |

## Project Structure

```
earth-guardian-app/
├── public/              # Static assets
├── src/                 # Application source code
├── index.html           # HTML entry point
├── components.json      # shadcn/ui configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── vite.config.ts       # Vite configuration
├── vitest.config.ts     # Test configuration
├── eslint.config.js     # Linting rules
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or higher
- npm (comes with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kaatyayani19/earth-guardian-app.git
   cd earth-guardian-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimized production build |
| `npm run build:dev` | Creates a development-mode build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the test suite once |
| `npm run test:watch` | Runs tests in watch mode |

## Deployment

This project is deployed on [Vercel](https://vercel.com/). To deploy your own copy:

1. Push the project to your GitHub account.
2. Import the repository in Vercel.
3. Use these settings (Vercel usually detects them automatically):
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**.

## Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

## Author

**Kaatyayani**
GitHub: [@Kaatyayani19](https://github.com/Kaatyayani19)

## License

This project is for educational purposes.
