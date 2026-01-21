import React, { useState } from 'react';
import CommonHero from '../components/CommonHero';
import FAQ from '../components/FAQ';
import JoinOurClub from '../components/JoinOurClub';
import { LocationEdit, Phone, Mail, ChevronDown } from 'lucide-react';
import '../pages/Home.css';
import './FAQsPage.css';

const FAQsPage = () => {
    const extraFaqs = [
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

    const leftFaqs = extraFaqs.slice(0, 3);
    const rightFaqs = extraFaqs.slice(3, 6);

    const [activeLeftIndex, setActiveLeftIndex] = useState(null);
    const [activeRightIndex, setActiveRightIndex] = useState(null);

    return (
        <div className="faqs-page">
            <CommonHero title="FAQs" />

            <div className="home-faq-wrapper">
                <div className="faq-contact-container">
                    <img
                        src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-62M2G45-e1754706000254.jpg"
                        alt="Contact Us"
                    />
                    <div className="faq-contact">
                        <p> <LocationEdit /> 123 Main Street, Anytown, USA</p>
                        <p> <Phone /> Phone: (123) 456-7890</p>
                        <p> <Mail /> Email: info@kaffix.com</p>
                    </div>
                </div>
                <FAQ />
            </div>
            <div className="faq-FAQsPage-container">
                <h2>Your Question Answered</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                <div className="faq-FAQsPage-container-content">
                    <div className="faq-FAQsPage-container-content-left">
                        {leftFaqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${activeLeftIndex === index ? 'active' : ''}`}
                            >
                                <div className="faq-question" onClick={() => setActiveLeftIndex(activeLeftIndex === index ? null : index)}>
                                    <span>{faq.question}</span>
                                    <span className="faq-icon">↓</span>
                                </div>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="faq-FAQsPage-container-content-right">
                        {rightFaqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${activeRightIndex === index ? 'active' : ''}`}
                            >
                                <div className="faq-question" onClick={() => setActiveRightIndex(activeRightIndex === index ? null : index)}>
                                    <span>{faq.question}</span>
                                    <span className="faq-icon">↓</span>
                                </div>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>



            <JoinOurClub />
        </div>
    )
}
export default FAQsPage;