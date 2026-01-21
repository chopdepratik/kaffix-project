import React from 'react';
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="kaffix-footer">
            <div className="footer-container">
                <div className="footer-top">
                    {/* Column 1: Logo & Desc */}
                    <div className="footer-col footer-brand">
                        <div className="footer-logo">
                            <img
                                src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/Group-2.png"
                                alt="Kaffix"
                                className="footer-logo-img"
                                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }}
                            />

                        </div>
                        <p className="footer-desc">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </p>
                    </div>

                    {/* Column 2: Open Hour */}
                    <div className="footer-col footer-hours">
                        <h4 className="footer-title">Open Hour</h4>
                        <ul className="footer-list">
                            <li>Mon-Fri: 09.00 - 21.00</li>
                            <li>Sat-Sun: 09.00 - 23.00</li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Us */}
                    <div className="footer-col footer-contact">
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="footer-list">
                            <li>
                                <MapPin size={18} className="footer-icon" />
                                <span>742 Willow Street, US</span>
                            </li>
                            <li>
                                <Mail size={18} className="footer-icon" />
                                <span>kaffix@mail.com</span>
                            </li>
                            <li>
                                <Phone size={18} className="footer-icon" />
                                <span>+1234567890</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="footer-col footer-newsletter">
                        <h4 className="footer-title newsletter-title">Subsribe Our Newsletter</h4>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email here" className="newsletter-input" />
                            <button type="submit" className="newsletter-btn">Subsribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-bottom">
                    <div className="footer-social-text">Follow Our Social Media</div>
                    <div className="footer-social-icons">
                        <a href="#" className="social-link"><Facebook size={18} /></a>
                        <a href="#" className="social-link"><Twitter size={18} /></a> {/* Using X icon often uses Twitter component or custom SVG, staying safe with standard icons */}
                        <a href="#" className="social-link"><Instagram size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
