import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: [".next/**", "out/**", "build/**", "coverage/**", "playwright-report/**", "test-results/**", "next-env.d.ts"],
  },
  {
    // shortcut: motion.tsx (copied from the frontend) resets a counter in an effect; warn until the frontend's follow-up ticket fixes it, then remove this block.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
];

export default eslintConfig;
