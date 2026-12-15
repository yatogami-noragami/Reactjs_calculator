# React Calculator — TypeScript

Just a simple calculator, built with React 18 and TypeScript.

Enter two numbers, choose an operation (PLUS, MINUS, MULTIPLY, DIVIDE),
hit **calculate**, and the result shows below. **clear** resets all fields.

<img src="./public/image/readme1.png">

## Tech stack

- React 18 (Create React App, `react-scripts` 5)
- TypeScript 4.9, strict mode — typed props, state, and event handlers
  (4.9 is the newest version `react-scripts` 5 officially supports)
- Bootstrap 5 + react-bootstrap for styling

## TypeScript conversion

Converted from the original JavaScript version in December 2026, keeping the
same UI and behaviour — no new features. What changed:

- `src/*.js` → `src/*.tsx` / `src/*.ts`, with a shared `Operator` union type
  (`'PLUS' | 'MINUS' | 'MULTIPLY' | 'DIVIDE' | 'X' | ''`) and a
  `CalculationResult` type (`number | ''`) in `src/types.ts`
- Typed props interfaces for every component and typed
  `useState` / `Dispatch<SetStateAction<…>>` setters
- Strict `tsconfig.json` and a `typecheck` script (`npm run typecheck`)

## Run it

```bash
npm install
npm start        # dev server at http://localhost:3000
npm run typecheck
npm run build    # production build in build/
npm run deploy   # publish to GitHub Pages
```

Live demo: https://yatogami-noragami.github.io/Reactjs_calculator
