import React, { useState } from 'react';
import { ChevronDown, MoveRight, Menu, X, ChevronUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeAccordion, setActiveAccordion] = useState(null);
    const location = useLocation();

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const toggleAccordion = (index) => {
        setActiveAccordion(activeAccordion === index ? null : index);
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        {
            name: 'Menus',
            path: '#',
            isDropdown: true,
            subLinks: [
                { name: 'Menus', path: '/menus' },
                { name: 'Menu Detail', path: '/menu-detail' }
            ]
        },
        {
            name: 'Pages',
            path: '#',
            isDropdown: true,
            subLinks: [
                { name: 'Reservation', path: '/reservation' },
                { name: 'Team', path: '/team' },
                { name: 'Blog', path: '/blog' },
                { name: 'Single Post', path: '/blog/sustainable-coffee-practices-for-daily-life' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'FAQs', path: '/faqs' },
                { name: '404 Error', path: '/404' }
            ]
        },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header className="kaffix-header">
            {/* Top Bar */}
            <div className="header-top-bar">
                <p>
                    Join our coffee club & enjoy your first cup free! <strong>Order Now</strong>
                </p>
            </div>

            {/* Main Navigation Bar */}
            <nav className="header-main-nav">
                <div className="container">
                    {/* Logo */}
                    <div className="header-logo">
                        <Link to="/archives">
                            <img
                                src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/Group-2.png"
                                alt="Kaffix Logo"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <ul className="nav-links desktop-only">
                        {navLinks.map((link, idx) => (
                            <li key={idx} className={link.isDropdown ? 'dropdown' : ''}>
                                {/* Use Link for internal paths, 'a' for # if dropdown trigger without page */}
                                {link.isDropdown ? (
                                    <a href={link.path} className={isActive(link.path) ? 'active' : ''}>
                                        {link.name} <ChevronDown size={14} />
                                    </a>
                                ) : (
                                    <Link to={link.path} className={isActive(link.path) ? 'active' : ''}>
                                        {link.name}
                                    </Link>
                                )}

                                {link.isDropdown && (
                                    <ul className="dropdown-menu">
                                        {link.subLinks.map((sub, sIdx) => (
                                            <li key={sIdx}><Link to={sub.path}>{sub.name}</Link></li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* Action Section */}
                    <div className="header-actions">
                        <button className="btn-reservation desktop-only">
                            <MoveRight size={18} />
                            <span>Reservation</span>
                        </button>
                        <button className="mobile-menu-btn" onClick={toggleSidebar}>
                            <Menu size={28} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay */}
            <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>

            {/* Mobile Sidebar */}
            <div className={`mobile-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <button className="close-btn" onClick={toggleSidebar}>
                        <X size={28} />
                    </button>
                </div>

                <ul className="sidebar-nav">
                    {navLinks.map((link, idx) => (
                        <li key={idx} className="sidebar-item">
                            <div className="sidebar-link-wrap">
                                {link.isDropdown ? (
                                    <a href={link.path} className={link.isDropdown && activeAccordion === idx ? 'active-link' : ''}>
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link to={link.path} onClick={toggleSidebar} className={isActive(link.path) ? 'active-link' : ''}>
                                        {link.name}
                                    </Link>
                                )}

                                {link.isDropdown && (
                                    <button className="accordion-btn" onClick={() => toggleAccordion(idx)}>
                                        {activeAccordion === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </button>
                                )}
                            </div>

                            {link.isDropdown && (
                                <ul className={`sidebar-submenu ${activeAccordion === idx ? 'expanded' : ''}`}>
                                    {link.subLinks.map((sub, sIdx) => (
                                        <li key={sIdx}><Link to={sub.path} onClick={toggleSidebar}>{sub.name}</Link></li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
};

export default Header;
