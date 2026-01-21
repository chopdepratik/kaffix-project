import React from 'react';
import './CommonHero.css';

const CommonHero = ({ title, author, date }) => {
    // Default background image if not provided as prop - can be updated later to accept prop
    // Using one of the images from Hero.jsx as a placeholder or a specific one for subpages
    const bgImage = "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-XZ9A37P-1.jpg";

    return (
        <section className="common-hero">
            <div
                className="common-hero-bg"
                style={{ backgroundImage: `url(${bgImage})` }}
            ></div>
            <div className="common-hero-overlay"></div>

            <div className="common-hero-content">
                <h1 className="common-hero-title">{title}</h1>

                {author && date ? (
                    <div className="common-hero-meta">
                        {author} <span>{date}</span>
                    </div>
                ) : (
                    <div className="common-hero-breadcrumb">
                        HOME <span>/</span> {title}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CommonHero;