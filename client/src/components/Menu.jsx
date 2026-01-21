import React from 'react';
import './Menu.css';

const menuData = [
    { id: 1, name: 'Choco Coffee', price: '$3.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-5PXH6BL.png' },
    { id: 2, name: 'Matcha Latte', price: '$3.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-6CKM9ZR.png', highlight: true },
    { id: 3, name: 'Vanilla Latte', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-VY276CN.png' },
    { id: 4, name: 'Cappucino', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-5PXH6BL.png' },
    { id: 5, name: 'Caramel Latte', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-6CKM9ZR.png' },
    { id: 6, name: 'Espresso', price: '$1.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-VY276CN.png' },
];

const MenuItem = ({ item }) => (
    <div className={`menu-item ${item.highlight ? 'highlight' : ''}`}>
        <img src={item.img} alt={item.name} className="menu-image" />
        <div className="menu-info">
            <h3>{item.name}</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        <div className="menu-price">{item.price}</div>
    </div>
);

export { MenuItem };

const Menu = () => {
    return (
        <section className="menu-section">
            <header className="menu-header">
                <span>Menus</span>
                <h2>Made fresh, made for you.</h2>
                <p style={{ color: '#807A79', maxWidth: '800px', margin: '0 auto' }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                    luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>
            </header>

            <div className="menu-grid">
                {menuData.map((item) => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
};

export default Menu;