/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_META_PIXEL_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  Payhip?: {
    Checkout?: {
      open: (options: { product: string }) => void;
    };
  };
  fbq?: (...args: unknown[]) => void;
  _fbq?: unknown;
}
