import './TeamCard.css'
import { FacebookIcon, InstagramIcon, TwitterIcon } from 'lucide-react'
import { getImageUrl } from '../api'


function TeamCard({ member }) {
    const imageUrl = getImageUrl(member.image?.url);

    return (
        <div className='team-card'>
            <img src={imageUrl} alt={member.name} />
            <h3>{member.name}</h3>
            <hr />
            <div className='card-footer'>
                <p>{member.position}</p>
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
