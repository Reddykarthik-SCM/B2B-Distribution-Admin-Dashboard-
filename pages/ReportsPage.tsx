import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Card from '../components/ui/Card';
import { useMockData } from '../hooks/useMockData';
import { Order, OrderStatus } from '../types';

const ReportsPage: React.FC = () => {
    const { t } = useLanguage();
    const { orders } = useMockData();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredOrders = orders.filter(order => {
        if (order.status !== OrderStatus.Delivered) return false;
        const orderDate = new Date(order.date);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && orderDate < start) return false;
        if (end && orderDate > end) return false;
        return true;
    });
    
    const totalSales = filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    return (
        <Card title={t('salesReports')}>
            <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full md:w-auto px-4 py-2 border rounded-lg" />
                <span className="text-gray-500">to</span>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full md:w-auto px-4 py-2 border rounded-lg" />
                <div className="flex-grow"></div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">{t('exportCSV')}</button>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">{t('exportPDF')}</button>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4 text-center">
                <h4 className="text-lg font-semibold text-blue-800">Total Sales in Period</h4>
                <p className="text-3xl font-bold text-blue-900">₹{totalSales.toFixed(2)}</p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('orderId')}</th>
                            <th scope="col" className="px-6 py-3">{t('date')}</th>
                            <th scope="col" className="px-6 py-3">{t('shopkeeper')}</th>
                            <th scope="col" className="px-6 py-3">{t('amount')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map((order: Order) => (
                            <tr key={order.id} className="bg-white border-b">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900">{order.id}</th>
                                <td className="px-6 py-4">{order.date}</td>
                                <td className="px-6 py-4">{order.shopName}, {order.village}</td>
                                <td className="px-6 py-4">₹{order.totalAmount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ReportsPage;
