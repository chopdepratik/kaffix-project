import React, { useState, useEffect } from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import './Hero.css';

const StatCounter = ({ end, suffix, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [end, duration]);

    return <span>{count}{suffix}</span>;
};

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-P9GBEWC.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-9CHFZRY-2.jpg",
        "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-C3S5PM7.jpg"
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(timer);
    }, [slides.length]);



    return (
        <section className="kaffix-hero">
            {/* Background Slider */}
            <div className="hero-slider">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${slide})` }}
                    ></div>
                ))}
                <div className="hero-overlay"></div>
            </div>

            {/* Main Content Area */}
            <div className="hero-container">
                <div className="hero-content">
                    <span className="hero-overline">Welcome to Kaffix</span>
                    <h1 className="hero-title">Where Every Sip Truly Matters</h1>
                    <p className="hero-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                    </p>
                    <div className="hero-btns">
                        <button className="btn-primary">Learn More</button>
                        <button className="btn-secondary">Our Menu</button>
                        {/* <a href="/about" className="btn-primary">Learn More</a>
                        <a href="/menus" className="btn-secondary">Our Menu</a> */}
                    </div>
                </div>

                {/* Side Stat Cards */}
                <div className="hero-stats">
                    <div className="stat-card">
                        <span className="stat-number">
                            <StatCounter end={15} suffix="K+" />
                        </span>
                        <span className="stat-label">Cups Served</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">
                            <StatCounter end={10} suffix="Y" />
                        </span>
                        <span className="stat-label">Experience</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">
                            <StatCounter end={100} suffix="%" />
                        </span>
                        <span className="stat-label">Locally Ingredients</span>
                    </div>
                </div>
            </div>

            {/* Bottom Info Bar */}
            <div className="hero-bottom-bar">
                <div className="bottom-container">
                    <div className="happy-customers">
                        <div className="avatar-group">
                            <img src="https://i.pravatar.cc/150?u=1" alt="user" className="avatar" />
                            <img src="https://i.pravatar.cc/150?u=2" alt="user" className="avatar" />
                            <img src="https://i.pravatar.cc/150?u=3" alt="user" className="avatar" />
                            <img src="https://i.pravatar.cc/150?u=4" alt="user" className="avatar" />
                        </div>
                        <div className="customer-text">
                            10K+
                            <span>Happy Customers</span>
                        </div>
                    </div>

                    <div className="open-hours">
                        <h5>Open Hours</h5>
                        <p>Mon-Fri: 09.00 - 21.00</p>
                        <p>Sat-Sun: 09.00 - 23.00</p>
                    </div>

                    <div className="social-links">
                        <span>Follow our social media:</span>
                        <div className="social-icon-wrap">


                            <div className="social-icon"><Facebook size={20} /></div>
                            <div className="social-icon"><Twitter size={20} /></div>
                            <div className="social-icon"><Instagram size={20} /></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
