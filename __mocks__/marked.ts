// marked is ESM-only, which Jest's CommonJS transform can't load; e2e checks the real HTML.
export const marked = (src: string): string => src;
