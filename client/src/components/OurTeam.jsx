import { ArrowRightIcon } from "lucide-react"
import TeamCard from "./TeamCard"
import './OurTeam.css'

function OurTeam({ details }) {
    const teamMembers = [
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
    ]
    return (
        <section className='our-team-container'>
            <div className='team-header'>
                <span className='subtitle'>TEAM</span>
                <h2 className='main-title'>Crafting every cup with passion and love.</h2>
                <p className='description'>We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience.</p>
                <button className='view-team-btn'>More Team <ArrowRightIcon /></button>
            </div>
            {
                details ? (
                    <div className="team-cards">
                        {details.map((item, index) => (
                            <TeamCard key={index} details={item} />
                        ))}
                    </div>
                ) : (
                    <div className="team-cards">
                        <TeamCard details={teamMembers[0]} />
                        <TeamCard details={teamMembers[1]} />
                        <TeamCard details={teamMembers[2]} />
                        <TeamCard details={teamMembers[3]} />
                    </div>
                )
            }

        </section>
    )
}

export default OurTeam