# Nocturne AI

A modern, high-performance SaaS landing page built with **React**, **TypeScript**, and **Tailwind CSS**. Nocturne AI demonstrates advanced frontend engineering principles through handcrafted UI components, isolated state management, responsive layouts, and dependency-free interactive experiences.

Designed with performance, maintainability, and scalability in mind, the project intentionally avoids third-party UI frameworks and animation libraries while delivering a premium user experience.

---

# Features

## Interactive Dashboard

A fully custom SaaS dashboard built entirely with React and SVG.

* Real-time CPU and memory visualization
* Native SVG line charts without charting libraries
* Animated network topology using SVG motion paths
* Simulated security monitoring interface
* Glassmorphism-inspired design system

---

## State-Isolated Pricing System

A pricing component engineered for optimal rendering performance.

* Multi-currency support
* Monthly and yearly billing toggle
* Powered by `useSyncExternalStore`
* Strict state isolation
* Minimal DOM updates
* Verified using React Profiler to eliminate unnecessary re-renders

---

## Responsive Layout Architecture

Responsive components designed without relying on external UI frameworks.

* Bento grid layout on desktop
* Accordion interface on mobile devices
* Native CSS transitions
* Responsive grid and flexbox layouts
* Consistent user experience across screen sizes

---

## Custom SVG Design System

Every visual element is implemented from scratch.

* Custom SVG icons
* Native SVG charts
* Handcrafted illustrations
* Zero external icon libraries
* No UI component dependencies

---

# Technology Stack

| Category         | Technologies                      |
| ---------------- | --------------------------------- |
| Framework        | React, TypeScript, Vite           |
| Styling          | Tailwind CSS                      |
| Routing          | TanStack Router                   |
| State Management | React Hooks, useSyncExternalStore |
| Graphics         | Custom SVG Components             |

---

# Performance Philosophy

Nocturne AI was developed under a strict set of engineering constraints to demonstrate advanced frontend architecture.

### No External UI Libraries

All components are built from scratch without using:

* Shadcn UI
* Radix UI
* Headless UI
* Material UI
* Chakra UI

### No Runtime Animation Libraries

Animations rely entirely on native browser capabilities.

* CSS Transitions
* CSS Animations
* SVG Animations
* Transform-based interactions

No Framer Motion, GSAP, or Spring libraries are used.

### Semantic HTML

The application follows semantic HTML best practices for accessibility and SEO.

* `<main>`
* `<section>`
* `<header>`
* `<nav>`
* `<footer>`

---

# Getting Started

## Clone the repository

```bash
git clone https://github.com/ANNON17-byte/nocturne-ai.git
cd nocturne-ai
```

## Install dependencies

```bash
npm install
```

## Start the development server

```bash
npm run dev
```

## Create a production build

```bash
npm run build
```

---

# Project Goals

The project focuses on demonstrating:

* Advanced React architecture
* Efficient state management
* Dependency-free UI engineering
* Responsive interface design
* SVG-based data visualization
* High-performance rendering
* Production-ready frontend practices

---

# Deployment

The project is compatible with modern static hosting providers, including:

* Vercel
* Netlify
* Cloudflare Pages
* GitHub Pages

---

# License

This project is available under the MIT License.

---

Built with a focus on performance, frontend engineering excellence, and modern React architecture.
