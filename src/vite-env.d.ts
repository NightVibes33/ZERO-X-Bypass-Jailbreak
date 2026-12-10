/// <reference types="vite/client" />

// Enable TypeScript recognition of Vite asset imports (png / svg / woff2, etc.).
declare module "*.png" {
  const src: string;
  export default src;
}
declare module "*.jpg" {
  const src: string;
  export default src;
}
declare module "*.svg" {
  const src: string;
  export default src;
}
