import React from 'react';
import CommonHero from '../components/CommonHero';
import About from './About'; // Importing the About section component
import OurTeam from '../components/OurTeam';
import Testimonial from '../components/Testimonial';

const AboutPage = () => {
    return (
        <div>
            <CommonHero title="About Us" />
            <About />
            <OurTeam />
            <Testimonial />
        </div>
    );
};

export default AboutPage;
