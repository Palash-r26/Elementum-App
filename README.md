# Trams Web Application 🚋

Welcome to the **Trams** web application! This project is a modern, premium, and fully responsive landing page built with a focus on cutting-edge design aesthetics, dynamic micro-animations, and fluid user experiences.

> **Made for Trams - by Palash Rai**

---

## 🌟 Key Features

- **Dynamic Layouts**: Custom wavy avatar clusters, overlapping SVG shapes, and precise grid layouts perfectly translating Figma designs to code.
- **Fully Responsive**: Meticulously crafted to look stunning on both wide desktop screens and compact mobile devices without compromising the underlying design language.
- **Micro-Animations**: Smooth, floating entrance animations and continuous hover states powered by Framer Motion.
- **Modern Styling**: Utilizes raw CSS modules for scoped, conflict-free styling with a robust system of CSS variables for theming.

## 💻 Tech Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) - For lightning-fast HMR and optimized production builds.
- **Animation**: [Framer Motion](https://www.framer.com/motion/) - For complex coordinate-based SVG animations and entry transitions.
- **Styling**: Vanilla CSS Modules with localized scoping (`*.module.css`).

## 🚀 Getting Started

Follow these steps to run the project locally on your machine:

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository (or extract the project files).
2. Open your terminal and navigate to the project directory:
   ```bash
   cd Trams
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the Vite development server by running:

```bash
npm run dev
```

The application will typically start at `http://localhost:5173`. Open this URL in your browser to see the site in action!

## 🛠️ Project Structure

- `src/components/` - Contains all modular UI blocks (`Hero`, `Features`, `Services`, `Testimonials`, `Navbar`, `Footer`).
- `src/assets/` - Contains the raw image files and icons used throughout the site.
- `public/images/` - Contains optimized, statically served high-resolution images.
- `src/App.css` / `src/index.css` - Global resets, font imports, and typography utilities.

## 📱 Responsiveness Note

The application employs a **Desktop-First / Mobile-Adaptive** strategy. On screens smaller than `992px`, complex absolute-positioned SVG blobs and massive avatar clusters gracefully hide or scale down to maintain a clean, readable, and perfectly vertically-scrolling experience for mobile users.

---
*Developed with pixel-perfect precision.*
