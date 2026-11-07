# Feature grid integration

Component: src/components/ui/grid-feature-cards.tsx. Homepage composition: src/components/career-innovations.jsx. Styles: src/components/career-innovations.css. Existing shared styles: src/index.css and src/theme.css.

The project already has shadcn configuration (components.json), Tailwind 4 through the Vite plugin, and the @ alias pointing to src. Its configured UI folder is src/components/ui, exposed as @/components/ui; a second root /components/ui would not match that alias. No shadcn or Tailwind reinstall is needed.

Vite already transpiles this TSX component. The existing project is JavaScript and does not have standalone TypeScript type-checking installed. To add project-wide type checking later: install dev dependencies typescript, @types/react and @types/react-dom with npm install -D; create a tsconfig.json with jsx react-jsx, module ESNext, moduleResolution Bundler, noEmit true, allowJs true, skipLibCheck true, paths mapping @/* to ./src/*, and include src. Then run npx tsc --noEmit. This optional migration was not needed to build the supplied card.

Reuses framer-motion and existing brand icons. Decorative squares are deterministic for prerendering, and React useId makes SVG references unique. Reduced motion disables the entrance while keeping the grid wrapper. No new dependencies were added.
