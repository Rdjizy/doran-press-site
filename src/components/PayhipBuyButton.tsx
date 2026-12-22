import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/catalog';
import { trackInitiateCheckout } from '../lib/analytics';
import { getSingleCheckoutUrl, isPlaceholderKey } from '../lib/payhip';

interface PayhipBuyButtonProps {
  product: Product;
  children: React.ReactNode;
  className?: string;
  onBeforeTrigger?: () => void;
}

export const PayhipBuyButton: React.FC<PayhipBuyButtonProps> = ({
  product,
  children,
  className = '',
  onBeforeTrigger,
}) => {
  const { openDemoCheckout } = useCart();
  const key = product.payhipKey || '';
  const isPlaceholder = isPlaceholderKey(key);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    trackInitiateCheckout([product]);
    onBeforeTrigger?.();

    if (isPlaceholder) {
      e.preventDefault();
      openDemoCheckout([product], 'single');
    }
  };

  if (isPlaceholder) {
    return (
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ y: -2 }}
        whileTap={{ y: 1, scale: 0.985 }}
        transition={{ duration: 0.16 }}
        className={`group ${className}`}
        data-product-slug={product.slug}
        data-checkout-mode="demo"
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.a
      href={getSingleCheckoutUrl(key)}
      whileHover={{ y: -2 }}
      whileTap={{ y: 1, scale: 0.985 }}
      transition={{ duration: 0.16 }}
      className={`payhip-buy-button group ${className}`}
      data-theme="none"
      data-product={key}
      onClick={handleClick}
    >
      {children}
    </motion.a>
  );
};
