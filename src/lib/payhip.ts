export function isPlaceholderKey(key?: string): boolean {
  if (!key) return true;
  const trimmed = key.trim();
  return trimmed.length === 0 || trimmed.startsWith('REPLACE_WITH_');
}

export function getSingleCheckoutUrl(key: string): string {
  return `https://payhip.com/b/${encodeURIComponent(key)}`;
}

export function getMultiCartCheckoutUrl(keys: string[]): string {
  const params = keys
    .map((key) => `cart_links[]=${encodeURIComponent(key)}`)
    .join('&');
  return `https://payhip.com/buy?${params}`;
}

/**
 * Triggers Payhip's on-site checkout overlay for a live single-product key.
 * Falls back cleanly to clicking an injected `.payhip-buy-button` link or
 * opening the direct Payhip product URL if the embed script has not initialized.
 */
export function openPayhipCheckoutForSingleKey(key: string): void {
  if (typeof window === 'undefined' || isPlaceholderKey(key)) {
    return;
  }

  try {
    if (window.Payhip?.Checkout?.open) {
      window.Payhip.Checkout.open({ product: key });
      return;
    }

    const tempLink = document.createElement('a');
    tempLink.href = getSingleCheckoutUrl(key);
    tempLink.className = 'payhip-buy-button';
    tempLink.setAttribute('data-theme', 'none');
    tempLink.setAttribute('data-product', key);
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    window.setTimeout(() => tempLink.remove(), 500);
  } catch {
    window.open(getSingleCheckoutUrl(key), '_blank', 'noopener,noreferrer');
  }
}
