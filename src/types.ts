export type OrderStatus = 'Pending' | 'Completed' | 'Cancelled';

export interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
  unit: string;
}

export const SERVICES: Service[] = [
  {
    id: 'photocopy',
    name: 'Photocopy',
    price: '৳3',
    description: 'Black & white or color photocopy services.',
    unit: 'copy'
  },
  {
    id: 'photo-print',
    name: 'Photo Print',
    price: '৳40',
    description: 'High-quality photo printing for your memories.',
    unit: '4 copies'
  },
  {
    id: 'online-order',
    name: 'Online Order',
    price: 'Free',
    description: 'Place your order online and pick up later.',
    unit: 'submission'
  }
];
