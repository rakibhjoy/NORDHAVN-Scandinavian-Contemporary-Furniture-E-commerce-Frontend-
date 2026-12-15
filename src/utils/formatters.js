export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function generateOrderId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `NH-2026-${random}`;
}

export function calculateCustomizedPrice(product, selections = {}) {
  const base = product.discountPrice || product.price;
  let delta = 0;

  if (selections.material && product.variations?.materials) {
    const found = product.variations.materials.find((m) => m.name === selections.material);
    if (found) delta += found.priceDelta || 0;
  }
  if (selections.fabric && product.variations?.fabrics) {
    const found = product.variations.fabrics.find((f) => f.name === selections.fabric);
    if (found) delta += found.priceDelta || 0;
  }
  if (selections.size && product.variations?.sizes) {
    const found = product.variations.sizes.find((s) => s.name === selections.size);
    if (found) delta += found.priceDelta || 0;
  }
  if (selections.color && product.variations?.colors) {
    const found = product.variations.colors.find((c) => c.name === selections.color);
    if (found) delta += found.priceDelta || 0;
  }

  return Math.max(0, base + delta);
}

export function getDiscountPercent(price, discountPrice) {
  if (!discountPrice || discountPrice >= price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
}

export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80';

