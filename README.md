# Aether

A micro-frontend monorepo built with React, TypeScript, Vite Module Federation, Three.js, and Tailwind CSS.

## Architecture Overview

Aether is structured as a `pnpm` workspace containing a host shell, shared core library, and autonomous remote micro-frontend modules:

- **`host` (`@aether/host`)**: Core application shell rendering the layout, navigation router, and micro-frontend containers.
- **`shared` (`@aether/shared`)**: Shared state management (Zustand), common interfaces, design tokens, and global styling variables.
- **`remote-starmap`**: Micro-frontend module providing interactive 3D star maps and spatial telemetry.
- **`remote-nav`**: Navigation and location micro-frontend module.
- **`remote-telemetry`**: System status, metrics, and diagnostics remote module.
- **`remote-comms`**: Subsystem communication micro-frontend module.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Bundler & Federation**: Vite + `@originjs/vite-plugin-federation`
- **Package Manager**: `pnpm` (Workspaces)
- **Styling**: Tailwind CSS + CSS Design Tokens
- **3D / Motion**: Three.js, React Three Fiber, Framer Motion, GSAP
- **State Management**: Zustand

## Prerequisites

- Node.js (>= 18.x)
- `pnpm` (>= 8.x)

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Build Workspace Packages

Build the `@aether/shared` library and all remotes before starting host preview or production server:

```bash
pnpm build
```

### 3. Development Server

Run all micro-frontends and host container concurrently in development mode:

```bash
pnpm dev
```

### 4. Preview Production Build

```bash
pnpm preview
```

## License

[MIT](LICENSE)
