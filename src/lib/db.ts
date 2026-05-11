import Dexie, { type Table } from 'dexie';

export interface Order {
  id?: number;
  customerName: string;
  whatsappNumber: string;
  serviceType: string;
  quantity: number;
  instructions?: string;
  file?: File | Blob;
  fileName?: string;
  status: 'Pending' | 'Completed' | 'Cancelled';
  createdAt: number;
}

export interface Setting {
  key: string;
  value: any;
}

export class OrderDatabase extends Dexie {
  orders!: Table<Order>;
  settings!: Table<Setting>;

  constructor() {
    super('AprboDigitalStudioDB');
    this.version(1).stores({
      orders: '++id, customerName, whatsappNumber, serviceType, status, createdAt',
      settings: 'key'
    });
  }
}

export const db = new OrderDatabase();
