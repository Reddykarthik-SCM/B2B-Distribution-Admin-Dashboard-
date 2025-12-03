import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';

const UsersPage: React.FC = () => {
    const { t } = useLanguage();
    const { users } = useMockData();

    return (
        <Card title={t('registeredShops')}>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('shopName')}</th>
                            <th scope="col" className="px-6 py-3">{t('ownerName')}</th>
                            <th scope="col" className="px-6 py-3">{t('phone')}</th>
                            <th scope="col" className="px-6 py-3">{t('village')}</th>
                            <th scope="col" className="px-6 py-3">{t('mandal')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="bg-white border-b">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{user.shopName}</th>
                                <td className="px-6 py-4">{user.ownerName}</td>
                                <td className="px-6 py-4">{user.phone}</td>
                                <td className="px-6 py-4">{user.village}</td>
                                <td className="px-6 py-4">{user.mandal}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default UsersPage;
