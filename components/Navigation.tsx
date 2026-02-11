import React, { useState } from 'react';

interface NavigationItem {
    title: string;
    path: string;
    submenu?: NavigationItem[];
}

const navigationItems: NavigationItem[] = [
    { title: 'Ana Sayfa', path: '/' },
    { title: 'Yapay Zeka Araçları', path: '/tools' },
    { title: 'Hakkında', path: '/about' },
    { title: 'Blog', path: '/blog' },
    { title: 'İletişim', path: '/contact', submenu: [
        { title: 'Email', path: '/contact/email' },
        { title: 'Telefon', path: '/contact/phone' }
    ] }
];

const Navigation: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="navigation">
            <div className="hamburger" onClick={toggleMenu}>&#9776;</div>
            <ul className={`nav-links ${isOpen ? 'open' : ''}`}> 
                {navigationItems.map((item) => (
                    <li key={item.title} className="nav-item">
                        <a href={item.path}>{item.title}</a>
                        {item.submenu && (
                            <ul className="dropdown">
                                {item.submenu.map((subitem) => (
                                    <li key={subitem.title} className="sub-item">
                                        <a href={subitem.path}>{subitem.title}</a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;
