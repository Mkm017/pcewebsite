# Poornima College of Engineering — Website

Public website for PCE, built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4**.

## Getting Started

Run all commands from the project root folder (`pce-website`):

```bash
cd pce-website
```

### 1. First-time setup

```bash
npm install
```

Downloads and installs all project dependencies listed in `package.json` into the `node_modules` folder. You only need to run this the first time you set up the project, or whenever `package.json` changes.

### 2. Run in development mode

```bash
npm run dev
```

Starts the local Next.js development server with hot-reloading (changes you save appear immediately in the browser). Open [http://localhost:3000](http://localhost:3000) to view the site.

### 3. Build and run for production

```bash
npm run build
npm run start
```

- **`npm run build`**: Compiles TypeScript, bundles assets, and generates an optimized production build in the `.next` folder.
- **`npm run start`**: Starts the production server using the build created by `npm run build` (must be run after `npm run build`).

### 4. Lint

```bash
npm run lint
```

Runs ESLint across the codebase to catch code quality issues, unused variables, syntax mistakes, and Next.js/React best-practice warnings before you commit or deploy.
