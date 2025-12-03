import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { DashboardIcon, OrdersIcon, ProductsIcon, WarehouseIcon, UsersIcon, ReportsIcon, NotificationsIcon, LogoutIcon, CloseIcon } from '../icons';

interface SidebarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const { t } = useLanguage();

    const navItems = [
        { to: '/dashboard', label: t('dashboard'), icon: DashboardIcon },
        { to: '/orders', label: t('orders'), icon: OrdersIcon },
        { to: '/products', label: t('products'), icon: ProductsIcon },
        { to: '/warehouses', label: t('warehouses'), icon: WarehouseIcon },
        { to: '/users', label: t('users'), icon: UsersIcon },
        { to: '/reports', label: t('reports'), icon: ReportsIcon },
        { to: '/notifications', label: t('notifications'), icon: NotificationsIcon },
    ];

    const linkClasses = "flex items-center px-4 py-2.5 text-gray-300 hover:bg-primary-dark hover:text-white rounded-md transition-colors duration-200";
    const activeLinkClasses = "bg-primary text-white";

    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setSidebarOpen(false)}></div>
            <aside className={`fixed md:relative inset-y-0 left-0 bg-dark text-white w-64 space-y-6 py-7 px-2 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out z-30 flex flex-col`}>
                <div className="px-4 flex justify-between items-center">
                    <h2 className="text-2xl font-extrabold text-white flex items-center">
                        <span className="text-secondary">📦</span>
                        <span className="ml-2">Distro</span><span className="text-secondary">Hub</span>
                    </h2>
                    <button onClick={() => setSidebarOpen(false)} className="md:hidden text-white">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1">
                    {navItems.map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon className="w-5 h-5 mr-3" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div>
                     <a href="#" onClick={() => window.location.reload()} className={`${linkClasses} mt-auto`}>
                        <LogoutIcon className="w-5 h-5 mr-3" />
                        {t('logout')}
                    </a>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
