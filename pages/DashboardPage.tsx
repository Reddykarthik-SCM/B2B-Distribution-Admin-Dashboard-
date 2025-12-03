import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import { Order, OrderStatus } from '../types';
import { OrdersIcon, ReportsIcon, WarehouseIcon, ProductsIcon } from '../components/icons';

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.Delivered: return 'bg-green-100 text-green-800';
        case OrderStatus.Pending: return 'bg-yellow-100 text-yellow-800';
        case OrderStatus.Dispatched: return 'bg-blue-100 text-blue-800';
        case OrderStatus.Packed: return 'bg-indigo-100 text-indigo-800';
        case OrderStatus.Cancelled: return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const DashboardPage: React.FC = () => {
    const { t } = useLanguage();
    const { orders, products } = useMockData();

    const totalOrders = orders.length;
    const pendingDeliveries = orders.filter(o => o.status === OrderStatus.Pending || o.status === OrderStatus.Packed || o.status === OrderStatus.Dispatched).length;
    const lowStockProducts = products.filter(p => p.stock.agiripalli + p.stock.gannavaram < 20).length;
    const dailySales = orders
        .filter(o => new Date(o.date).toDateString() === new Date().toDateString() && o.status === OrderStatus.Delivered)
        .reduce((sum, order) => sum + order.totalAmount, 0);

    const salesData = orders
        .filter(o => o.status === 'Delivered')
        .reduce((acc, order) => {
            const date = new Date(order.date).toLocaleDateString('en-CA');
            if (!acc[date]) {
                acc[date] = 0;
            }
            acc[date] += order.totalAmount;
            return acc;
        }, {} as { [key: string]: number });

    const chartData = Object.entries(salesData)
        .map(([date, sales]) => ({ date, sales }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-30);

    const recentOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card title={t('totalOrders')} value={totalOrders} icon={<OrdersIcon className="w-8 h-8 text-primary"/>} />
                <Card title={t('dailySales')} value={`₹${dailySales.toFixed(2)}`} icon={<ReportsIcon className="w-8 h-8 text-secondary"/>} />
                <Card title={t('pendingDeliveries')} value={pendingDeliveries} icon={<WarehouseIcon className="w-8 h-8 text-primary"/>} />
                <Card title={t('lowStockAlerts')} value={lowStockProducts} icon={<ProductsIcon className="w-8 h-8 text-secondary"/>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card title={t('salesOverview')} className="lg:col-span-3">
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#0D6EFD" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                 <Card title={t('recentOrders')} className="lg:col-span-2">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                             <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-4 py-3">{t('orderId')}</th>
                                    <th scope="col" className="px-4 py-3">{t('shopName')}</th>
                                    <th scope="col" className="px-4 py-3">{t('status')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order: Order) => (
                                    <tr key={order.id} className="border-b">
                                        <td className="px-4 py-3 font-medium text-gray-900">{order.id}</td>
                                        <td className="px-4 py-3">{order.shopName}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default DashboardPage;
