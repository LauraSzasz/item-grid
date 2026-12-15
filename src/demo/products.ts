export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

export const products: Product[] = [
  { id: 'p1', name: 'Desk lamp', price: 42, category: 'Lighting' },
  { id: 'p2', name: 'Notebook', price: 8.5, category: 'Stationery' },
  { id: 'p3', name: 'Ceramic mug', price: 15, category: 'Kitchen' },
  { id: 'p4', name: 'Tote bag', price: 22, category: 'Accessories' },
  { id: 'p5', name: 'Wall clock', price: 36, category: 'Decor' },
  { id: 'p6', name: 'Plant pot', price: 11, category: 'Garden' },
  { id: 'p7', name: 'Linen napkins', price: 19, category: 'Kitchen' },
  { id: 'p8', name: 'Olive board', price: 28, category: 'Kitchen' },
];