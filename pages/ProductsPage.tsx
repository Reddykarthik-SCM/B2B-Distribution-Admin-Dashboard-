import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { Product } from '../types';
import { WAREHOUSES, PRODUCT_CATEGORIES } from '../constants';

const ProductsPage: React.FC = () => {
    const { t } = useLanguage();
    const { products, setProducts } = useMockData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleOpenModal = (product: Product | null = null) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleSaveProduct = (productData: Product) => {
        if (editingProduct) {
            setProducts(products.map(p => p.id === productData.id ? productData : p));
        } else {
            setProducts([...products, { ...productData, id: `prod_${Date.now()}` }]);
        }
        handleCloseModal();
    };
    
    const handleDeleteProduct = (productId: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== productId));
        }
    }

    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <Card>
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                <input
                    type="text"
                    placeholder={t('searchProducts')}
                    className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                    onClick={() => handleOpenModal()}
                    className="w-full md:w-auto bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition duration-200"
                >
                    {t('addProduct')}
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Image</th>
                            <th scope="col" className="px-6 py-3">{t('productName')}</th>
                            <th scope="col" className="px-6 py-3">{t('category')}</th>
                            <th scope="col" className="px-6 py-3">{t('price')}</th>
                            <th scope="col" className="px-6 py-3">{t('stock')}</th>
                            <th scope="col" className="px-6 py-3">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} className="bg-white border-b">
                                <td className="px-6 py-4">
                                    <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-md"/>
                                </td>
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{product.name}</th>
                                <td className="px-6 py-4">{product.category}</td>
                                <td className="px-6 py-4">₹{product.price.toFixed(2)}</td>
                                <td className="px-6 py-4">{product.stock.agiripalli + product.stock.gannavaram}</td>
                                <td className="px-6 py-4">
                                    <button onClick={() => handleOpenModal(product)} className="font-medium text-primary hover:underline mr-4">{t('edit')}</button>
                                    <button onClick={() => handleDeleteProduct(product.id)} className="font-medium text-red-600 hover:underline">{t('delete')}</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ProductFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveProduct}
                product={editingProduct}
            />
        </Card>
    );
};

interface ProductFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: Product) => void;
    product: Product | null;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ isOpen, onClose, onSave, product }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState<Partial<Product>>({});

    React.useEffect(() => {
        if (product) {
            setFormData(product);
        } else {
            setFormData({
                name: '',
                category: PRODUCT_CATEGORIES[0],
                price: 0,
                imageUrl: 'https://picsum.photos/200',
                stock: { agiripalli: 0, gannavaram: 0 }
            });
        }
    }, [product, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleStockChange = (warehouseId: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            stock: {
                ...prev.stock,
                [warehouseId]: parseInt(value, 10) || 0
            }
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as Product);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={product ? 'Edit Product' : t('addProduct')}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('productName')}</label>
                    <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('category')}</label>
                    <select name="category" value={formData.category || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required>
                        {PRODUCT_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('price')}</label>
                    <input type="number" name="price" value={formData.price || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                </div>
                 {WAREHOUSES.map(wh => (
                    <div key={wh.id}>
                        <label className="block text-sm font-medium text-gray-700">Stock ({wh.name})</label>
                        <input type="number" name={`stock-${wh.id}`} value={formData.stock?.[wh.id] || 0} onChange={(e) => handleStockChange(wh.id, e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                ))}
                <div className="flex justify-end pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg mr-2">Cancel</button>
                    <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg">{product ? 'Save Changes' : 'Add Product'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default ProductsPage;
