import React from 'react';
import CommonHero from '../components/CommonHero';
import FAQ from '../components/FAQ';
import { Mail, Phone, Facebook, Twitter, Instagram, LocationEdit } from 'lucide-react';
import './ReservationPage.css';

const ReservationPage = () => {
    return (
        <div className="reservation-page">
            <CommonHero title="Reservation" />

            <section className="reservation-section">
                {/* Left: Form */}
                <div className="reservation-form-container">
                    <form className="reservation-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name <span>*</span></label>
                                <input type="text" className="form-input" placeholder="Enter your first name here" required />
                            </div>
                            <div className="form-group">
                                <label>Last Name <span>*</span></label>
                                <input type="text" className="form-input" placeholder="Enter your last name here" required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Mobile Number <span>*</span></label>
                                <input type="tel" className="form-input" placeholder="+1234567890" required />
                            </div>
                            <div className="form-group">
                                <label>Email Address <span>*</span></label>
                                <input type="email" className="form-input" placeholder="example@mail.com" required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Date <span>*</span></label>
                                <input type="text" className="form-input" placeholder="DD - MM - YYYY" required />
                            </div>
                            <div className="form-group">
                                <label>How Many People <span>*</span></label>
                                <input type="number" className="form-input" placeholder="1" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Message <span>*</span></label>
                            <textarea className="form-textarea" placeholder="Hello there!" required></textarea>
                        </div>

                        <button type="submit" className="res-submit-btn">Submit</button>
                    </form>
                </div>

                {/* Right: Details */}
                <div className="reservation-details-container">
                    <span className="res-label">RESERVATION</span>
                    <h2 className="res-title">Book a Table</h2>

                    <hr className="res-hr" />

                    <div className="res-info-split">
                        <div className="res-info-col">
                            <h4>Open Hours</h4>
                            <p>Mon–Fri: 09.00 – 21.00</p>
                            <p>Sat–Sun: 09.00 – 23.00</p>
                        </div>
                        <div className="res-info-col">
                            <h4>Follow Our Social Media:</h4>
                            <div className="res-social-icons">
                                <button className="res-social-btn"><Facebook size={20} /></button>
                                <button className="res-social-btn"><Twitter size={20} /></button>
                                <button className="res-social-btn"><Instagram size={20} /></button>
                            </div>
                        </div>
                    </div>

                    <div className="res-map-wrapper">
                        <iframe
                            title="Google Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531531615!3d-37.81627977975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2s742%20Willow%20St!5e0!3m2!1sen!2sus!4v1625484803584!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </section>

            <div className="home-faq-wrapper">
                <div className="faq-contact-container">
                    <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-62M2G45-e1754706000254.jpg" alt="" />
                    <div className="faq-contact">
                        <p> <LocationEdit /> 123 Main Street, Anytown, USA</p>
                        <p> <Phone /> Phone: (123) 456-7890</p>
                        <p> <Mail /> Email: info@kaffix.com</p>
                    </div>
                </div>

                <FAQ />
            </div>
        </div>
    );
};

export default ReservationPage;
