import React, { useState, useEffect } from 'react';
import './FAQ.css';
import { STRAPI_URL } from '../api';

const FAQ = ({ fromContact }) => {
    const [faqData, setFaqData] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFAQs = async () => {
            try {
                const res = await fetch(`${STRAPI_URL}/api/faqs`);
                const data = await res.json();
                setFaqData(data.data);
            } catch (error) {
                console.error('Error fetching FAQs:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFAQs();
    }, []);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    if (loading) {
        return <p className="faq-loading">Loading FAQs...</p>;
    }

    return (
        <section className="faq-section">
            <header className={`faq-header ${fromContact ? 'header-center' : ''}`}>
                <span>FAQS</span>
                <h2>Frequently Asked Questions</h2>
            </header>

            <div className="faq-container">
                {faqData.map((item, index) => (
                    <div
                        key={item.id}
                        className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                    >
                        <div
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            <span>{item.question}</span>
                            <span className="faq-icon">↓</span>
                        </div>

                        <div className="faq-answer">
                            <p>{item.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
