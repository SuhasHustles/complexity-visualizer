# Interactive Asymptotic Complexity Visualizer

Compare Big-O growth rates and theoretical operation counts in real time.

> **ADA Project** — built for the *Analysis and Design of Algorithms (ADA)* course.

![Interactive Asymptotic Complexity Visualizer](docs/01-search-problem-linear-vs-binary.png)

## About

This web app helps you *see* how different time complexities behave as the input size grows. Move the input-size slider and watch the curves and operation counts update instantly, then compare real algorithm code side by side.

## Features

- **Input size slider (N):** adjust N from 1 up to 1,000 and see every chart update live.
- **Low Scale mode:** a toggle to zoom into small values of N.
- **Complexity curves:** switch on or off any of `O(1)`, `O(log n)`, `O(n)`, `O(n log n)` and `O(n^2)`.
- **Growth Rate Comparison chart:** an interactive line chart with a marker at the current N.
- **Theoretical Operations Counter:** shows the operation count for each enabled complexity at the chosen N, and how big the gap is between the fastest and slowest.
- **Preset scenarios:** ready-made comparisons for three classic problems:
  - Search Problem (Linear vs Binary)
  - Sorting Problem (Merge Sort vs Bubble Sort)
  - Matrix Traversal (Single Pass vs Nested Pass)
- **Scenario Code Comparison:** shows the code for each approach side by side (for example `linear_search` vs `binary_search`).

## Screenshots

### Search Problem (Linear vs Binary)
![Search Problem](docs/01-search-problem-linear-vs-binary.png)

### Sorting Problem (Merge Sort vs Bubble Sort)
![Sorting Problem](docs/02-sorting-problem-merge-sort-vs-bubble-sort.png)

### Matrix Traversal (Single Pass vs Nested Pass)
![Matrix Traversal](docs/03-matrix-traversal-single-pass-vs-nested-pass.png)

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Recharts](https://recharts.org/) for the charts
- [Lucide React](https://lucide.dev/) for the icons

## Getting started

**Prerequisite:** [Node.js](https://nodejs.org/) 20.19 or newer (LTS recommended).

```bash
# 1. Clone the repository
git clone https://github.com/SuhasHustles/complexity-visualizer.git
cd complexity-visualizer

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the link shown in the terminal (usually `http://localhost:5173`).

### Other scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build         |
| `npm run lint`    | Check the code with ESLint           |

## Project structure

```
complexity-visualizer/
├── public/          # Static assets (favicon, icons)
├── src/
│   ├── App.jsx      # Main visualizer UI
│   ├── main.jsx     # App entry point
│   └── index.css    # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Author

**Suhas M N** — ADA course project
GitHub: [@SuhasHustles](https://github.com/SuhasHustles)