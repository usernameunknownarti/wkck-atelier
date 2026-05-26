// Mockowane zamówienia widoczne w panelu klienta (#7).
export const orders = [
  {
    id: 'AT-99355',
    productIds: ['cashmere-blend-coat'],
    quantity: 1,
    total: 5250,
    placedAt: '2025-10-24',
    status: 'in_transit',
    statusLabel: 'W transporcie',
  },
  {
    id: 'AT-87114',
    productIds: ['sculptural-leather-loafers', 'edition-heel'],
    quantity: 2,
    total: 3540,
    placedAt: '2025-09-12',
    status: 'delivered',
    statusLabel: 'Doręczone',
  },
  {
    id: 'AT-85450',
    productIds: ['limited-archive-silk-scarf'],
    quantity: 1,
    total: 890,
    placedAt: '2025-08-05',
    status: 'delivered',
    statusLabel: 'Doręczone',
  },
];
