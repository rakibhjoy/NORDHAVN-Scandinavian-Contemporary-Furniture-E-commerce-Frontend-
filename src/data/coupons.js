export const couponsData = [
  {
    code: 'NORD10',
    type: 'percent',
    value: 10,
    minOrder: 500,
    description: '10% off orders over $500',
    active: true,
    expiresAt: '2026-12-31',
  },
  {
    code: 'WELCOME150',
    type: 'fixed',
    value: 150,
    minOrder: 1000,
    description: '$150 off orders over $1,000',
    active: true,
    expiresAt: '2026-12-31',
  },
  {
    code: 'AUTUMN20',
    type: 'percent',
    value: 20,
    minOrder: 2500,
    description: '20% off luxury orders over $2,500',
    active: true,
    expiresAt: '2026-12-31',
  },
  {
    code: 'FREESHIP',
    type: 'fixed',
    value: 95,
    minOrder: 300,
    description: '$95 shipping credit on orders over $300',
    active: true,
    expiresAt: '2026-12-31',
  },
];

export const defaultStoreSettings = {
  standardDeliveryFee: 85,
  expressDeliveryFee: 165,
  whiteGloveDeliveryFee: 245,
  freeDeliveryThreshold: 2000,
  serviceChargeRate: 0.02, // 2% handling & care
  taxRate: 0.075, // 7.5% VAT/Tax
  announcementText: 'Complimentary White-Glove Delivery on orders over $2,000 · Use code NORD10 for 10% off',
};

