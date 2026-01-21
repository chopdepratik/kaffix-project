import { LocationEdit, Mail, Phone } from "lucide-react"
import Blog from "../components/Blog"
import FAQ from "../components/FAQ"
import JoinOurClub from "../components/JoinOurClub"
import Menu from "../components/Menu"
import OurTeam from "../components/OurTeam"
import SpecialDeals from "../components/SpecialDeals"
import Testimonial from "../components/Testimonial"
import About from "./About"
import Hero from "./Hero"
import "./Home.css"

function Home() {
    return (
        <div>
            <Hero />
            <About />
            <Menu />
            <JoinOurClub />
            <SpecialDeals />
            <OurTeam />
            <Testimonial />
            {/* <Contact /> */}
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
            <Blog blogLength={3} />


        </div>
    )
}

export default Home
