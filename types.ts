export enum OrderStatus {
  Pending = 'Pending',
  Packed = 'Packed',
  Dispatched = 'Dispatched',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  stock: {
    [warehouseId: string]: number;
  };
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  shopkeeperId: string;
  shopName: string;
  village: string;
  mandal: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: 'Cash on Delivery' | 'UPI';
}

export interface User {
  id: string;
  shopName: string;
  ownerName: string;
  phone: string;
  village: string;
  mandal: string;
  registrationDate: string;
}

export interface Warehouse {
    id: string;
    name: string;
}
