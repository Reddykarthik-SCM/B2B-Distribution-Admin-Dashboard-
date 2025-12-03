import { useState, useEffect } from 'react';
import { Product, Order, User, OrderStatus } from '../types';
import { VILLAGES, MANDALS, PRODUCT_CATEGORIES, WAREHOUSES } from '../constants';

const generateMockProducts = (): Product[] => {
  const products: Product[] = [];
  let id = 1;
  PRODUCT_CATEGORIES.forEach(category => {
    for (let i = 1; i <= 5; i++) {
      products.push({
        id: `prod_${id}`,
        name: `${category} Item ${i}`,
        category: category,
        price: parseFloat((Math.random() * 100 + 10).toFixed(2)),
        imageUrl: `https://picsum.photos/seed/${id}/200/200`,
        stock: {
          [WAREHOUSES[0].id]: Math.floor(Math.random() * 100),
          [WAREHOUSES[1].id]: Math.floor(Math.random() * 100),
        }
      });
      id++;
    }
  });
  return products;
};

const generateMockUsers = (): User[] => {
  return Array.from({ length: 15 }, (_, i) => ({
    id: `user_${i + 1}`,
    shopName: `Shop ${i + 1}`,
    ownerName: `Owner ${i + 1}`,
    phone: `987654321${i}`,
    village: VILLAGES[i % VILLAGES.length],
    mandal: MANDALS[i % MANDALS.length],
    registrationDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  }));
};

const generateMockOrders = (users: User[], products: Product[]): Order[] => {
  return Array.from({ length: 50 }, (_, i) => {
    const user = users[Math.floor(Math.random() * users.length)];
    const numItems = Math.floor(Math.random() * 5) + 1;
    const items = Array.from({ length: numItems }, () => {
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 5) + 1;
        return {
            productId: product.id,
            productName: product.name,
            quantity: quantity,
            price: product.price,
        }
    });
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const statuses = Object.values(OrderStatus);
    return {
        id: `order_${1001 + i}`,
        shopkeeperId: user.id,
        shopName: user.shopName,
        village: user.village,
        mandal: user.mandal,
        items: items,
        totalAmount: parseFloat(totalAmount.toFixed(2)),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        paymentMethod: Math.random() > 0.5 ? 'Cash on Delivery' : 'UPI',
    };
  });
};


export const useMockData = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const mockProducts = generateMockProducts();
        const mockUsers = generateMockUsers();
        const mockOrders = generateMockOrders(mockUsers, mockProducts);

        setProducts(mockProducts);
        setUsers(mockUsers);
        setOrders(mockOrders);
    }, []);

    return { products, setProducts, orders, setOrders, users, setUsers };
};
