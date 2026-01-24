import React, { useEffect, useState } from 'react';
import './Menu.css';
import { STRAPI_URL, getImageUrl } from '../api';


const MenuItem = ({ item }) => {
    const imageUrl = getImageUrl(item.image?.url);

    return (
        <div className="menu-item">
            <img src={imageUrl} alt={item.name} className="menu-image" />

            <div className="menu-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
            </div>

            <div className="menu-price">${item.price}</div>
        </div>
    );
};

export { MenuItem };

const Menu = () => {
    const [menuData, setMenuData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const res = await fetch(
                    `${STRAPI_URL}/api/menu-datas?populate=image`
                );
                const data = await res.json();
                setMenuData(data.data);
            } catch (err) {
                console.error('Error fetching menu:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    if (loading) return <p className="menu-loading">Loading menu...</p>;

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
