import React from 'react';
import { Heart, Check } from 'lucide-react';
import './SpecialMenu.css';

const SpecialMenu = () => {
    return (
        <section className="special-menu-section">
            <div className="special-menu-container">

                {/* ROW 1 */}
                <div className="row row-1">

                    {/* LEFT 60% */}
                    <div className="left">
                        <div className="sm-info-card">
                            <h3>Dalgona Coffee</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                            <span className="price">$2.00</span>
                            <button>
                                <Heart size={16} /> Add To Favorite
                            </button>
                        </div>

                        <div className="sm-image-card">
                            <img
                                src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-RZEX5L8-4.jpg"
                                alt="coffee"
                            />
                        </div>
                    </div>

                    {/* RIGHT 40% */}
                    <div className="right">
                        <div className="stats-card">

                            {[
                                { name: 'Sweetness', value: 80 },
                                { name: 'Creaminess', value: 80 },
                                { name: 'Bitterness', value: 20 },
                                { name: 'Acidity', value: 60 },
                            ].map((item, i) => (
                                <div className="stat" key={i}>
                                    <span>{item.name}</span>
                                    <div className="bar">
                                        <div className="fill" style={{ width: `${item.value}%` }}>
                                            {item.value}%
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>

                {/* ROW 2 */}
                <div className="row row-2">

                    {/* 80% */}
                    <div className="desc-card">
                        <h3>Description</h3>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
                            consequat, eros ut congue bibendum, purus nibh tincidunt sapien.
                        </p>
                    </div>

                    {/* 20% */}
                    <div className="ing-card">
                        <h3>What's Inside?</h3>
                        <ul>
                            <li><Check size={16} /> Espresso</li>
                            <li><Check size={16} /> Fresh Milk</li>
                            <li><Check size={16} /> Caramel Syrup</li>
                            <li><Check size={16} /> Fine Sugar</li>
                        </ul>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default SpecialMenu;
