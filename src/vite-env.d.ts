/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the MY-BI API server; defaults to "/api" (Vite dev proxy). */
  readonly VITE_API_BASE?: string;
}
