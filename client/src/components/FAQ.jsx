import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
    {
        question: "What types of coffee do you serve?",
        answer: "We serve a variety of coffees, including espresso-based drinks, cold brews, and hand-brewed specialty coffee."
    },
    {
        question: "Can I order online for pickup or delivery?",
        answer: "Yes, we offer online ordering through our website and major delivery platforms for your convenience."
    },
    {
        question: "Do you have seasonal or limited-edition drinks?",
        answer: "Absolutely! We update our menu every season to include fresh, limited-time flavors and specialty roasts."
    },
    {
        question: "Are there any loyalty programs or member discounts?",
        answer: "Yes, join our rewards program to earn points on every purchase and receive exclusive member discounts."
    },
    {
        question: "Do you serve food or pastries along with coffee?",
        answer: "Yes, we have food or freshly pastries, and light snacks that pair perfectly with our offers."
    },
    {
        question: "Is Wi-Fi available in the café?",
        answer: "Yes, we provide free high-speed Wi-Fi for all our customers, making it a perfect spot for remote work."
    }
];

const FAQ = ({ fromContact }) => {
    // Set first item open by default as seen in image_6c339c.png
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <header className={`faq-header  ${fromContact ? 'header-center' : ''}`}>
                <span>FAQS</span>
                <h2>Frequently Ask Question</h2>
            </header>

            <div className="faq-container">
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                    >
                        <div className="faq-question" onClick={() => toggleFAQ(index)}>
                            <span>{item.question}</span>
                            {/* Arrow down by default, CSS rotates it up when .active is present */}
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