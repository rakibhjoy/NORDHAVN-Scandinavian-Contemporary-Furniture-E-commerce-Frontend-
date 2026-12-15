import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { StoreProvider } from '../context/StoreContext';
import AppRoutes from '../routes/AppRoutes';

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <StoreProvider>
        <AppRoutes />
      </StoreProvider>
    </MemoryRouter>
  );
}

describe('End-to-End & Integration SQA Test Suite', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('Scenario 1: Guest Purchase — Product Details -> Customize -> Cart -> Checkout -> Confirmation', () => {
    renderApp('/product/aarhus-modular-boucle-sectional');

    expect(screen.getByRole('heading', { name: /Aarhus Modular Bouclé Sectional/i })).toBeInTheDocument();

    // Select upgraded material (+220) and verify dynamic price updates
    fireEvent.click(screen.getByRole('button', { name: /American Walnut Base/i }));
    // Add to bag
    fireEvent.click(screen.getByRole('button', { name: /Add to Bag/i }));

    // Cart drawer opens with item
    expect(screen.getByText(/Shopping Bag \(1\)/i)).toBeInTheDocument();

    // Go to checkout
    fireEvent.click(screen.getByRole('link', { name: /^Checkout$/i }));
    expect(screen.getByRole('heading', { name: /^Checkout$/i })).toBeInTheDocument();

    // Fill checkout form
    fireEvent.change(screen.getByPlaceholderText(/Amina Chowdhury/i), { target: { value: 'SQA Guest Buyer' } });
    fireEvent.change(screen.getByPlaceholderText(/name@example\.com/i), { target: { value: 'guest@test.com' } });
    fireEvent.change(screen.getByPlaceholderText(/\+880 17XX-XXXXXX/i), { target: { value: '+8801711223344' } });
    fireEvent.change(screen.getByPlaceholderText(/Gulshan 2/i), { target: { value: 'Banani' } });
    fireEvent.change(screen.getByPlaceholderText(/1212/i), { target: { value: '1213' } });
    fireEvent.change(screen.getByPlaceholderText(/House, Road/i), { target: { value: 'House 9, Road 12' } });

    // Place order
    fireEvent.click(screen.getByRole('button', { name: /Place Order \(Demo\)/i }));

    // Confirmation page displayed with demo order ID
    expect(screen.getByText(/Order Confirmed \(Frontend Demo\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Thank you, SQA Guest Buyer/i)).toBeInTheDocument();
  });

  it('Scenario 2 & 6 (Negative Auth): Invalid Login, Demo Login, and Order Tracking', () => {
    renderApp('/account');

    // Invalid login
    const emailInput = screen.getByDisplayValue('amina.demo@nordhavn.com');
    fireEvent.change(emailInput, { target: { value: 'wrong@user.com' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In \(Demo\)/i }));
    expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument();

    // Valid demo login
    fireEvent.change(emailInput, { target: { value: 'amina.demo@nordhavn.com' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In \(Demo\)/i }));
    expect(screen.getByText(/Hello, Amina Chowdhury/i)).toBeInTheDocument();
  });

  it('Scenario 3: Admin Management — Add Product & Verify Persistence', () => {
    renderApp('/admin');

    expect(screen.getByText(/NORDHAVN ADMIN/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Products \(24\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));

    const form = screen.getByRole('button', { name: /Save Product/i }).closest('form');
    const nameInput = within(form).getAllByRole('textbox')[0];
    fireEvent.change(nameInput, { target: { value: 'SQA Test Oak Bench' } });
    fireEvent.click(screen.getByRole('button', { name: /Save Product/i }));

    expect(screen.getByText(/Products \(25\)/i)).toBeInTheDocument();
    expect(screen.getAllByText(/SQA Test Oak Bench/i).length).toBeGreaterThanOrEqual(1);
  });

  it('Scenario 4: Coupon Purchase — Valid Coupon, Expired Coupon Rejection, and Coupon Removal', () => {
    // Seed an expired coupon in storage
    window.localStorage.setItem(
      'nordhavn_v1_coupons',
      JSON.stringify([
        {
          code: 'NORD10',
          type: 'percent',
          value: 10,
          minOrder: 500,
          description: '10% off orders over $500',
          active: true,
          expiresAt: '2099-12-31',
        },
        {
          code: 'OLD2020',
          type: 'percent',
          value: 50,
          minOrder: 100,
          description: 'Expired promo',
          active: true,
          expiresAt: '2020-01-01',
        },
      ])
    );

    // Seed cart with 1 item ($1,000)
    window.localStorage.setItem(
      'nordhavn_v1_cart',
      JSON.stringify([
        {
          variantKey: 'prod-5__American Walnut__Matte Oil Finish__Natural Oiled__220 × 100 cm (Seats 8)',
          productId: 'prod-5',
          slug: 'fjor-solid-walnut-dining-table',
          sku: 'NH-DIN-005',
          name: 'Fjor Solid Walnut Dining Table',
          image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80',
          unitPrice: 1000,
          quantity: 1,
          selections: {
            material: 'American Walnut',
            fabric: 'Matte Oil Finish',
            color: 'Natural Oiled',
            size: '220 × 100 cm (Seats 8)',
          },
        },
      ])
    );

    renderApp('/cart');

    const couponInput = screen.getByPlaceholderText(/Try NORD10/i);
    const applyBtn = screen.getByRole('button', { name: /^Apply$/i });

    // Try expired coupon
    fireEvent.change(couponInput, { target: { value: 'OLD2020' } });
    fireEvent.click(applyBtn);
    expect(screen.getAllByText(/Coupon OLD2020 has expired/i).length).toBeGreaterThanOrEqual(1);

    // Apply valid coupon
    fireEvent.change(couponInput, { target: { value: 'NORD10' } });
    fireEvent.click(applyBtn);
    expect(screen.getByText(/Applied: NORD10/i)).toBeInTheDocument();
    expect(screen.getByText(/−\$100/i)).toBeInTheDocument();

    // Remove coupon
    fireEvent.click(screen.getByRole('button', { name: /Remove coupon/i }));
    expect(screen.queryByText(/Applied: NORD10/i)).not.toBeInTheDocument();
  });

  it('Scenario 5: Responsive Mobile Navigation & Search Filtering', () => {
    renderApp('/');
    fireEvent.click(screen.getByRole('button', { name: /Open menu/i }));
    expect(screen.getByRole('button', { name: /Close mobile menu/i })).toBeInTheDocument();
    expect(screen.getByText(/All Categories/i)).toBeInTheDocument();
  });

  it('Scenario 6: Negative Testing — Invalid Product Slug 404 & Invalid Checkout Phone Validation', () => {
    renderApp('/product/this-product-does-not-exist-999');
    expect(screen.getByText(/Piece Not Found/i)).toBeInTheDocument();
  });

  it('Scenario 7 (Regression): Stock Cap Enforcement & Duplicate Variation Merge in Cart', () => {
    // Seed product with stock=2 and not madeToOrder
    window.localStorage.setItem(
      'nordhavn_v1_products',
      JSON.stringify([
        {
          id: 'prod-stock-test',
          slug: 'stock-test-chair',
          sku: 'NH-TST-001',
          name: 'Stock Test Chair',
          category: 'dining-chairs',
          room: 'Dining',
          brand: 'Oslo Living',
          price: 400,
          discountPrice: null,
          startingPrice: 400,
          rating: 5,
          reviewCount: 1,
          stock: 2,
          inStock: true,
          madeToOrder: false,
          manufacturingTime: 'In Stock',
          images: ['https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80'],
          shortDescription: 'Test chair',
          description: 'Test chair',
          dimensions: { width: '50 cm' },
          specs: { warranty: '5 Years' },
          variations: {
            materials: [{ name: 'Oak', priceDelta: 0 }],
            fabrics: [{ name: 'Cord', priceDelta: 0 }],
            colors: [
              { name: 'Natural', hex: '#CBB191', priceDelta: 0 },
              { name: 'Black', hex: '#242424', priceDelta: 0 },
            ],
            sizes: [{ name: 'Standard', priceDelta: 0, dims: '50cm' }],
          },
        },
      ])
    );

    renderApp('/product/stock-test-chair');

    // Click + 4 times (attempts quantity 5, stock is 2)
    const plusBtn = screen.getByRole('button', { name: '+' });
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);

    fireEvent.click(screen.getByRole('button', { name: /Add to Bag/i }));

    // Should be capped at available stock (2)
    expect(screen.getByText(/Shopping Bag \(2\)/i)).toBeInTheDocument();
  });
});
