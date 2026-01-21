import React from 'react';
import CommonHero from '../components/CommonHero';
import './Gallery.css';

const Gallery = () => {
    const galleryImages = [
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-XZ9A37P-1.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-62M2G45-e1754706000254.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-9TBGUGD.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-YUX39XH.jpeg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-7KFJS9C.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-N67Y4HK-1024x683.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-SY79QUA.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-HEZYA2P-1024x681.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-B2WL7NQ.jpg"
    ];

    return (
        <div className="gallery-page">
            <CommonHero title="Gallery" />

            <section className="gallery-section">
                <div className="gallery-header">
                    <span className="gallery-subtitle">THE GALLERY</span>
                    <h2 className="gallery-title">A collection of our favorite shots</h2>

                </div>

                <div className="gallery-grid">
                    {galleryImages.map((img, index) => (
                        <div key={index} className="gallery-item">
                            <img src={img} alt={`Gallery ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Gallery;
