import { describe, it, expect, beforeEach } from 'vitest';
import {
  formatPrice,
  formatDate,
  generateOrderId,
  calculateCustomizedPrice,
  getDiscountPercent,
} from '../utils/formatters';
import { storage } from '../services/storage';
import { productsData } from '../data/products';

describe('Unit & Boundary Tests — Pricing & Formatting Utilities', () => {
  it('formats standard, zero, negative, and NaN prices cleanly', () => {
    expect(formatPrice(2790)).toBe('$2,790');
    expect(formatPrice(0)).toBe('$0');
    expect(formatPrice('invalid')).toBe('$0');
    expect(formatPrice(null)).toBe('$0');
    expect(formatPrice(1499.6)).toBe('$1,500');
  });

  it('computes discount percentages accurately and guards boundary values', () => {
    expect(getDiscountPercent(3190, 2790)).toBe(13);
    expect(getDiscountPercent(1000, 1000)).toBe(0);
    expect(getDiscountPercent(1000, 1200)).toBe(0);
    expect(getDiscountPercent(1000, null)).toBe(0);
    expect(getDiscountPercent(0, 0)).toBe(0);
  });

  it('calculates dynamic customized prices across material, fabric, color, and size deltas', () => {
    const sofa = productsData[0]; // discountPrice 2790
    const defaultPrice = calculateCustomizedPrice(sofa, {
      material: 'White Oak Base',
      fabric: 'Oatmeal Bouclé',
      color: 'Warm Sand',
      size: '3-Seater Chaise (275cm)',
    });
    expect(defaultPrice).toBe(2790);

    const upgradedPrice = calculateCustomizedPrice(sofa, {
      material: 'American Walnut Base', // +220
      fabric: 'Full-Grain Aniline Leather', // +680
      color: 'Forest Moss', // +60
      size: '4-Seater Grand L-Shape (320cm)', // +550
    });
    expect(upgradedPrice).toBe(2790 + 220 + 680 + 60 + 550);

    const smallerSize = calculateCustomizedPrice(sofa, {
      material: 'White Oak Base',
      fabric: 'Oatmeal Bouclé',
      color: 'Warm Sand',
      size: '3-Seater (230cm)', // -300
    });
    expect(smallerSize).toBe(2490);
  });

  it('never returns a negative customized price even with extreme negative delta', () => {
    const mockProduct = {
      price: 100,
      discountPrice: 50,
      variations: { sizes: [{ name: 'Tiny', priceDelta: -500 }] },
    };
    expect(calculateCustomizedPrice(mockProduct, { size: 'Tiny' })).toBe(0);
  });

  it('generates valid Nordhavn order IDs and formats dates', () => {
    const id = generateOrderId();
    expect(id).toMatch(/^NH-2026-\d{4}$/);
    expect(formatDate('2026-12-02T10:15:00Z')).toContain('2026');
    expect(formatDate('')).toBe('');
  });
});

describe('LocalStorage Resilience & Corrupted Data Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('reads and writes JSON safely', () => {
    storage.set('test_key', { a: 1 });
    expect(storage.get('test_key', {})).toEqual({ a: 1 });
  });

  it('recovers gracefully from corrupted JSON in LocalStorage', () => {
    window.localStorage.setItem('nordhavn_v1_corrupt', '{not-valid-json');
    expect(storage.get('corrupt', ['fallback'])).toEqual(['fallback']);
  });

  it('validates array shape with storage.getArray when stored value is non-array JSON', () => {
    window.localStorage.setItem('nordhavn_v1_cart', JSON.stringify({ wrong: 'shape' }));
    expect(storage.getArray('cart', [])).toEqual([]);
  });
});

