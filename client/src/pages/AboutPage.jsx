import React, { useEffect } from 'react';
import CommonHero from '../components/CommonHero';
import About from './About'; // Importing the About section component
import OurTeam from '../components/OurTeam';
import Testimonial from '../components/Testimonial';

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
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
