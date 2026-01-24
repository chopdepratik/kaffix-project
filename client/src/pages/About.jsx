import React from 'react';
import { Check, Quote } from 'lucide-react';
import './About.css';
import WhyChooseUs from '../components/WhyChooseUs';
import { useNavigate } from 'react-router-dom';

const About = () => {
    const navigate = useNavigate()
    return (
        <>
            <section className="kaffix-about">
                <div className="about-container">
                    {/* Image Side (Left on Desktop, Bottom on Mobile) */}
                    <div className="about-image-wrapper">
                        <img
                            src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-ACT4KSN.jpg"
                            alt="Crafted with Purpose"
                            className="about-image"
                        />
                    </div>

                    {/* Content Side (Right on Desktop, Top on Mobile) */}
                    <div className="about-content">
                        <span className="about-overline">ABOUT US</span>
                        <h2 className="about-title">Crafted with Purpose</h2>
                        <p className="about-desc">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                        </p>

                        <div className="about-features">
                            <div className="feature-item">
                                <span className="feature-icon"><Check size={14} strokeWidth={4} /></span>
                                <span>Crafted with love, from bean to brew.</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><Check size={14} strokeWidth={4} /></span>
                                <span>Balancing tradition and innovation.</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><Check size={14} strokeWidth={4} /></span>
                                <span>Your perfect spot to relax or work.</span>
                            </div>
                        </div>

                        <button className="btn-primary about-btn" onClick={() => navigate("/about")}>Learn More</button>

                        <div className="about-quote-box">
                            <div className="quote-text">
                                “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo”
                            </div>
                            <div className="quote-author">
                                <img
                                    src="	https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-AJAYNV6.jpg"
                                    alt="Rowan Lee"
                                    className="author-avatar"
                                />
                                {/* Note: Using a placeholder for avatar if exact one isn't available, but standard template kit usually has it.
                                    Using the one from the image reference if possible or generic.
                                    The user provided image shows specific avatar. I'll use a placeholder or try to find it.
                                    Actually, I'll use a generic one or the one from previous request's avatar list temporarily.
                                */}
                                <div className="author-info">
                                    <h5>Rowan Lee</h5>
                                    <span>CEO Kaffix</span>
                                </div>
                            </div>
                            <div className="quote-decoration"></div>
                            {/* Vertical line is part of styling */}
                        </div>
                    </div>
                </div>
            </section>

            {/* New Section integrated here as requested "add that in about page" */}
            <WhyChooseUs />
        </>
    );
};

export default About;
