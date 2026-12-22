import { STORE_CONFIG } from '../config/store';
import type { Product } from '../data/catalog';

let pixelInitialized = false;

export function initMetaPixel(): void {
  const pixelId = STORE_CONFIG.metaPixelId;
  if (!pixelId || pixelInitialized || typeof window === 'undefined') {
    return;
  }

  pixelInitialized = true;

  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      const fn = n as unknown as {
        callMethod?: (...a: unknown[]) => void;
        queue: unknown[][];
      };
      if (fn.callMethod) {
        fn.callMethod(...args);
      } else {
        fn.queue.push(args);
      }
    } as unknown as NonNullable<Window['fbq']> & {
      push: unknown;
      loaded: boolean;
      version: string;
      queue: unknown[][];
    };

    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;
    window._fbq = n;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const first = document.getElementsByTagName('script')[0];
    first?.parentNode?.insertBefore(script, first);
  }

  window.fbq('init', pixelId);
}

function fireEvent(eventName: string, payload?: Record<string, unknown>): void {
  if (!STORE_CONFIG.metaPixelId || typeof window === 'undefined' || !window.fbq) {
    return;
  }
  if (payload) {
    window.fbq('track', eventName, payload);
  } else {
    window.fbq('track', eventName);
  }
}

export function trackPageView(): void {
  fireEvent('PageView');
}

export function trackViewContent(product: Product): void {
  fireEvent('ViewContent', {
    content_name: product.title,
    content_ids: [product.slug],
    content_type: 'product',
    value: product.price,
    currency: 'USD',
  });
}

export function trackAddToCart(product: Product): void {
  fireEvent('AddToCart', {
    content_name: product.title,
    content_ids: [product.slug],
    content_type: 'product',
    value: product.price,
    currency: 'USD',
  });
}

export function trackInitiateCheckout(items: Product[]): void {
  const value = items.reduce((sum, item) => sum + item.price, 0);
  fireEvent('InitiateCheckout', {
    content_ids: items.map((i) => i.slug),
    content_type: 'product',
    num_items: items.length,
    value,
    currency: 'USD',
  });
}
