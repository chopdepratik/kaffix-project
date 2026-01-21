import { LocationEdit, Mail, Phone } from "lucide-react"
import CommonHero from "../components/CommonHero"
import JoinOurClub from "../components/JoinOurClub"
import OurTeam from "../components/OurTeam"
import FAQ from "../components/FAQ"

function Team() {
    const details = [
        {
            name: "John Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-MWCHWPX-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "John Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-MWCHWPX-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "Jane Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-PKWYH97-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "John Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-EZLWHD7-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "Jane Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-76N6CQC-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "Jane Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-PKWYH97-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "John Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-EZLWHD7-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
        {
            name: "Jane Doe",
            position: "CEO",
            image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-76N6CQC-1.jpg",
            description: "We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience."
        },
    ]
    return (
        <div>
            <CommonHero title={'Team'} />
            <OurTeam details={details} />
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