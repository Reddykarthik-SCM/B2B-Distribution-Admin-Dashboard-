import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { Product } from '../types';
import { WAREHOUSES } from '../constants';

const WarehousesPage: React.FC = () => {
    const { t } = useLanguage();
    const { products, setProducts } = useMockData();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleStockTransfer = (from: string, to: string, productId: string, quantity: number) => {
        setProducts(prevProducts => {
            return prevProducts.map(p => {
                if (p.id === productId) {
                    const newStock = { ...p.stock };
                    if (newStock[from] >= quantity) {
                        newStock[from] -= quantity;
                        newStock[to] += quantity;
                    } else {
                        alert('Not enough stock to transfer.');
                    }
                    return { ...p, stock: newStock };
                }
                return p;
            });
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <button onClick={() => setIsModalOpen(true)} className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary-dark transition duration-200">
                    {t('transferStock')}
                </button>
            </div>
            {WAREHOUSES.map(warehouse => (
                <Card key={warehouse.id} title={`${t('warehouseInventory')}: ${warehouse.name}`}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                             <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">{t('productName')}</th>
                                    <th scope="col" className="px-6 py-3">{t('category')}</th>
                                    <th scope="col" className="px-6 py-3">{t('stock')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id} className="bg-white border-b">
                                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{product.name}</th>
                                        <td className="px-6 py-4">{product.category}</td>
                                        <td className="px-6 py-4">{product.stock[warehouse.id]}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            ))}
             <StockTransferModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                products={products}
                onTransfer={handleStockTransfer}
            />
        </div>
    );
};


interface StockTransferModalProps {
    isOpen: boolean;
    onClose: () => void;
    products: Product[];
    onTransfer: (from: string, to: string, productId: string, quantity: number) => void;
}

const StockTransferModal: React.FC<StockTransferModalProps> = ({ isOpen, onClose, products, onTransfer }) => {
    const [fromWarehouse, setFromWarehouse] = useState(WAREHOUSES[0].id);
    const [toWarehouse, setToWarehouse] = useState(WAREHOUSES[1].id);
    const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || '');
    const [quantity, setQuantity] = useState(1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (fromWarehouse === toWarehouse) {
            alert("Cannot transfer stock to the same warehouse.");
            return;
        }
        onTransfer(fromWarehouse, toWarehouse, selectedProduct, quantity);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Transfer Stock">
            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700">From Warehouse</label>
                    <select value={fromWarehouse} onChange={e => setFromWarehouse(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
                        {WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">To Warehouse</label>
                    <select value={toWarehouse} onChange={e => setToWarehouse(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
                        {WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Product</label>
                    <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Quantity</label>
                    <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} min="1" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"/>
                </div>
                <div className="flex justify-end pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg mr-2">Cancel</button>
                    <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg">Transfer</button>
                </div>
            </form>
        </Modal>
    );
};

export default WarehousesPage;
