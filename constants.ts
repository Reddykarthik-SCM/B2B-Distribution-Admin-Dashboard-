import { Warehouse } from './types';

export const WAREHOUSES: Warehouse[] = [
    { id: 'agiripalli', name: 'Agiripalli' },
    { id: 'gannavaram', name: 'Gannavaram' }
];

export const VILLAGES = [
  "Agiripalli", "Gannavaram", "Kesarapalle", "Veerapanenigudem", "Buddhavaram",
  "Mustabada", "Ajit Singh Nagar", "Telaprolu", "Chiravada", "Surampalli",
  "Pedavutapalli", "Atkuru", "Gollanapalli", "Vemanda", "Kankipadu"
];

export const MANDALS = ["Agiripalli", "Gannavaram", "Vijayawada Rural"];

export const PRODUCT_CATEGORIES = [
  "Groceries", "Beverages", "Snacks", "Personal Care", "Cleaning Supplies"
];

export const ORDER_STATUS_OPTIONS = ['Pending', 'Packed', 'Dispatched', 'Delivered', 'Cancelled'];
