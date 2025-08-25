/// <reference types="vite/client" />
interface ImportMeta {
    globEager: (path: string) => Record<string, { default: string }>;
  }