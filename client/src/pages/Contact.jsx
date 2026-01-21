import React from 'react';
import CommonHero from '../components/CommonHero';
import ContactUs from '../components/ContactUs';
import FAQ from '../components/FAQ';
import './Contact.css'

const Contact = () => {
    return (
        <div>
            <CommonHero title="Contact" />
            <ContactUs />
            <div className='contact-faq' >
                <FAQ fromContact={true} />
            </div>
        </div>
    );
};

export default Contact;
