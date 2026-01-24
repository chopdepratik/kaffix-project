import { LocationEdit, Mail, Phone } from "lucide-react"
import CommonHero from "../components/CommonHero"
import JoinOurClub from "../components/JoinOurClub"
import OurTeam from "../components/OurTeam"
import FAQ from "../components/FAQ"
import { useEffect } from "react"

function Team() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div>
            <CommonHero title={'Team'} />
            <OurTeam type="team" />
            <JoinOurClub />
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
    )
}

export default Team;