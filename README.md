# CSS Counter Project (Rspack Edition)

This project is a simple counter application built with TypeScript and SCSS, using Rspack as the build tool.

## 1. Setup and Run Instructions

To run the project locally:

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The application will be available at `http://localhost:8080`.

### Build for production

```bash
npm run build
```

This generates optimized assets in the `dist/` folder.

## 2. CSS Transformation Pipeline

The authored SCSS code goes through multiple stages before reaching the browser:

1. Sass compilation (`sass-loader`)  
   The original `.scss` files (variables, nesting, mixins) are compiled into standard CSS. Initial source mapping is created at this stage.
2. CSS processing (`css-loader`)  
   The compiled CSS is interpreted as a JavaScript module, and `@import` / `url()` references are resolved.
3. Extraction (`CssExtractRspackPlugin`)  
   Instead of runtime style injection, CSS is extracted into a standalone physical file.
4. Source map linking  
   Rspack `devtool: 'source-map'` links all transformation stages and produces `.map` files, so DevTools can map styles back to original SCSS lines.

## 3. Production Assets Location

After running:

```bash
npm run build
```

Generated files are placed in `dist/`:

- `dist/main.[contenthash].css` - Minified, browser-ready stylesheet
- `dist/main.[contenthash].css.map` - CSS source map for debugging
- `dist/main.[contenthash].js` - Compiled TypeScript logic
- `dist/main.[contenthash].js.map` - JavaScript source map

To verify source maps, run `npx serve dist`.
