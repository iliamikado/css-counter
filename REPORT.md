# CSS Investigation Report

investigate #counter (button)

## Property Mapping 

| Property | Computed value in DevTools | Matching rule(s) in Styles | Generated CSS location | Source-mapped authored location |
| :--- | :--- | :--- | :--- | :--- |
| `padding-left` | `50px` | `.counter { padding: 20px 50px; }` | `dist/main.***.css:1:633` (`padding:20px 50px`) | `src/main.scss:47` |
| `background-color` | `rgb(255, 209, 102)` | `.counter { background: #ffd166; }` | `dist/main.***.css:1:697` (`background:#ffd166`) | `src/main.scss:51` (from `$accent`) |
| `font-size` | `19.2px` | `.counter { font-size: 1.2rem; }` | `dist/main.***.css:1:743` (`font-size:1.2rem`) | `src/main.scss:54` |
| `box-shadow` | normal: `rgba(0, 0, 0, 0.299) 0px 11.9648px 27.9296px 0px`; hover: `rgba(0, 0, 0, 0.204) 0px 8.16688px 20.3338px 0px` | `.counter { box-shadow: ... }` and `.counter:hover { box-shadow: ... }` | normal: `dist/main.***.css:1:783`; hover: `dist/main.***.css:1:872` | normal: `src/main.scss:57`; hover: `src/main.scss:62` |
| `transform` | normal: `none`; hover: `matrix(1.00499, 0, 0, 1.00499, 0, 0)` | `.counter:hover { transform: scale(1.08); }` | `dist/main.***.css:1:850` (`transform:scale(1.08)`) | `src/main.scss:61` |


## Cases of Ambiguity and Mapping Breakdown

1 **Loss of Semantic Variables:**
   The authored source uses SCSS variables (e.g., `$accent`). However, the Computed tab only shows the resulting Hex or RGB value. This hides the semantic relationship between different elements sharing the same theme variable.

2 **Shorthand Expansion:**
   Properties like `padding` or `border` are authored as shorthands but are expanded into individual longhand properties in the Computed view. This creates a "one-to-many" mapping that makes it harder to trace the exact line of code responsible for a specific side (e.g., `padding-left`).

3 **Unit and Color Normalization:**
   Browser DevTools normalize all relative units (like `rem`) to pixels and color formats to `rgb()`. Since the source code contains `1.2rem` and the browser shows `19.2px`, the mapping is indirect and requires manual calculation to verify.

4 **Nesting and Selector Flattening:**
   In SCSS, pseudo-classes and nested elements are defined using the `&` operator within a parent block (e.g., `.counter { &:hover { ... } }`). The final CSS flattens this into separate rules (`.counter` and `.counter:hover`).