import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import { Order, OrderStatus } from '../types';
import { VILLAGES, ORDER_STATUS_OPTIONS } from '../constants';
import Modal from '../components/ui/Modal';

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

const OrdersPage: React.FC = () => {
    const { t } = useLanguage();
    const { orders, setOrders } = useMockData();
    const [villageFilter, setVillageFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const filteredOrders = orders.filter(order => {
        const villageMatch = villageFilter ? order.village === villageFilter : true;
        const statusMatch = statusFilter ? order.status === statusFilter : true;
        return villageMatch && statusMatch;
    });
    
    const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    };

    return (
        <Card title={t('allOrders')}>
            <div className="flex flex-col md:flex-row gap-4 mb-4">
                <select 
                    value={villageFilter}
                    onChange={e => setVillageFilter(e.target.value)}
                    className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    <option value="">{t('filterByVillage')}</option>
                    {VILLAGES.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    <option value="">{t('filterByStatus')}</option>
                    {ORDER_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('orderId')}</th>
                            <th scope="col" className="px-6 py-3">{t('date')}</th>
                            <th scope="col" className="px-6 py-3">{t('shopkeeper')}</th>
                            <th scope="col" className="px-6 py-3">{t('amount')}</th>
                            <th scope="col" className="px-6 py-3">{t('payment')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                            <th scope="col" className="px-6 py-3">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => (
                            <tr key={order.id} className="bg-white border-b">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{order.id}</th>
                                <td className="px-6 py-4">{order.date}</td>
                                <td className="px-6 py-4">{order.shopName}, {order.village}</td>
                                <td className="px-6 py-4">₹{order.totalAmount.toFixed(2)}</td>
                                <td className="px-6 py-4">{order.paymentMethod}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button onClick={() => setSelectedOrder(order)} className="font-medium text-primary hover:underline">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedOrder && (
                 <Modal isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} title={`Order Details: ${selectedOrder.id}`}>
                    <div>
                        <p><strong>{t('shopName')}:</strong> {selectedOrder.shopName}</p>
                        <p><strong>{t('village')}:</strong> {selectedOrder.village}</p>
                        <p><strong>{t('date')}:</strong> {selectedOrder.date}</p>
                        <p><strong>{t('amount')}:</strong> ₹{selectedOrder.totalAmount.toFixed(2)}</p>
                        <h4 className="font-bold mt-4 mb-2">Items:</h4>
                        <ul>
                            {selectedOrder.items.map(item => (
                                <li key={item.productId}>{item.productName} x {item.quantity}</li>
                            ))}
                        </ul>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700">{t('updateStatus')}</label>
                            <select
                                value={selectedOrder.status}
                                onChange={(e) => {
                                    handleStatusChange(selectedOrder.id, e.target.value as OrderStatus);
                                    setSelectedOrder({...selectedOrder, status: e.target.value as OrderStatus})
                                }}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            >
                                {Object.values(OrderStatus).map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>
                         <div className="flex justify-end pt-4">
                            <button type="button" onClick={() => setSelectedOrder(null)} className="bg-primary text-white px-4 py-2 rounded-lg">Close</button>
                        </div>
                    </div>
                </Modal>
            )}
        </Card>
    );
};

export default OrdersPage;
