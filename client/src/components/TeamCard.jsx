import './TeamCard.css'
import { FacebookIcon, InstagramIcon, TwitterIcon } from 'lucide-react'
function TeamCard({ details }) {
    return (
        <div className='team-card'>
            <img src={details.image} alt={details.name} />
            <h3>{details.name}</h3>
            <hr />
            <div className='card-footer'>
                <p>{details.position}</p>
                <div className="social-links-team">
                    <a href="#"><FacebookIcon /></a>
                    <a href="#"><InstagramIcon /></a>
                    <a href="#"><TwitterIcon /></a>
                </div>
            </div>
        </div>
    )
}

export default TeamCard