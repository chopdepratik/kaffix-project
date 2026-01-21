import React from 'react';
import { Play, Package, Armchair, Coffee, Users } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    return (
        <section className="why-choose-us">
            <div className="wcu-container">
                <div className="wcu-header">
                    <span className="wcu-overline">WHY CHOOSE US</span>
                    <h2 className="wcu-title">Designed to Serve You Better</h2>
                    <p className="wcu-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                    </p>
                </div>

                <div className="wcu-grid">
                    {/* Row 1 */}
                    <div className="wcu-row-top">
                        <div className="wcu-card">
                            <div className="wcu-icon-wrap">
                                <img
                                    src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/004-coffee-beans.png"
                                    alt="Coffee Beans"
                                    className="wcu-card-icon"
                                />
                            </div>
                            <h3>Quality Ingredients</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.</p>
                        </div>
                        <div className="wcu-video-wrapper">
                            <img
                                src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-P9GBEWC.jpg"
                                alt="Video Thumbnail"
                                className="wcu-video-img"
                            />
                            <div className="play-button">
                                <Play size={24} fill="currentColor" />
                            </div>
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="wcu-row-bottom">
                        <div className="wcu-card">
                            <div className="wcu-icon-wrap">
                                <img
                                    src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/004-coffee-beans.png"
                                    alt="Coffee Beans"
                                    className="wcu-card-icon"
                                />
                            </div>
                            <h3>Cozy Ambience</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.</p>
                        </div>
                        <div className="wcu-card">
                            <div className="wcu-icon-wrap">
                                <img
                                    src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/004-coffee-beans.png"
                                    alt="Coffee Beans"
                                    className="wcu-card-icon"
                                />
                            </div>
                            <h3>Artisan Brewing</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.</p>
                        </div>
                        <div className="wcu-card">
                            <div className="wcu-icon-wrap">
                                <img
                                    src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/004-coffee-beans.png"
                                    alt="Coffee Beans"
                                    className="wcu-card-icon"
                                />
                            </div>
                            <h3>Friendly Service</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
