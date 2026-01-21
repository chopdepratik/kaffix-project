import React from 'react';
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
    return (
        <section className="contact-us-section">
            <div className="contact-container">
                {/* Left Side: Details */}
                <div className="contact-details">
                    <span className="contact-label">CONTACT</span>
                    <h2 className="contact-headline">Your feedback matters to us</h2>
                    <p className="contact-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                    </p>

                    <div className="contact-info-list">
                        <div className="contact-info-item">
                            <MapPin fill="black" color="white" size={24} /> {/* Filled icon style if needed, or simple stroke */}
                            {/* Image shows solid black marker with white dot maybe? Or just stroke. Let's stick to standard Lucide for now, maybe fill black */}
                            <span>742 Willow Street, US</span>
                        </div>
                        <div className="contact-info-item">
                            <Mail />
                            <span>kaffix@mail.com</span>
                        </div>
                        <div className="contact-info-item">
                            <Phone />
                            <span>+1234567890</span>
                        </div>
                    </div>

                    <div className="social-media-follow">
                        <h5>Follow Our Social Media</h5>
                        <div className="social-icons">
                            <button className="social-icon-btn"><Facebook size={20} /></button>
                            <button className="social-icon-btn"><Twitter size={20} /></button>
                            <button className="social-icon-btn"><Instagram size={20} /></button>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="contact-form-wrapper">
                    <form className="contact-form">
                        <div className="form-group">
                            <label>Name <span>*</span></label>
                            <input type="text" className="form-input" placeholder="John Doe" required />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Phone <span>*</span></label>
                                <input type="tel" className="form-input" placeholder="+123456789" required />
                            </div>
                            <div className="form-group">
                                <label>Email <span>*</span></label>
                                <input type="email" className="form-input" placeholder="example@mail.com" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Message <span>*</span></label>
                            <textarea className="form-textarea" placeholder="Hello!" required></textarea>
                        </div>

                        <button type="submit" className="submit-btn">Submit</button>
                    </form>
                </div>
            </div>

            {/* Google Map Section */}
            <div className="map-section-container">
                <div className="map-wrapper">
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531531615!3d-37.81627977975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2s742%20Willow%20St!5e0!3m2!1sen!2sus!4v1625484803584!5m2!1sen!2sus"
                        width="100%"
                        height="500"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>


                </div>
            </div>
        </section>
    );
};

export default ContactUs;
