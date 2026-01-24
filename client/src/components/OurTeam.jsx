import { ArrowRightIcon } from "lucide-react"
import { useEffect, useState } from "react"
import TeamCard from "./TeamCard"
import "./OurTeam.css"
import { STRAPI_URL } from "../api"
import { useNavigate } from "react-router-dom"


function OurTeam({ type }) {
    const [team, setTeam] = useState([])
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchTeam = async () => {
            try {
                const res = await fetch(
                    `${STRAPI_URL}/api/our-teams?populate=image`
                )
                const data = await res.json()
                setTeam(data.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchTeam()
    }, [])

    if (loading) return <p>Loading team...</p>

    // 🔥 LOGIC HERE
    const teamToRender =
        type === "team" ? team : team.slice(0, 4)

    return (
        <section className='our-team-container'>
            <div className='team-header'>
                <span className='subtitle'>TEAM</span>
                <h2 className='main-title'>
                    Crafting every cup with passion and love.
                </h2>
                <p className='description'>
                    We are a team of passionate coffee lovers dedicated to providing you with the best coffee experience.
                </p>

                {type !== "team" && (
                    <button className='view-team-btn' onClick={() => navigate("/team")}>
                        More Team <ArrowRightIcon />
                    </button>
                )}
            </div>

            <div className="team-cards">
                {teamToRender.map((member) => (
                    <TeamCard key={member.id} member={member} />
                ))}
            </div>
        </section>
    )
}

export default OurTeam
