import { Quote } from "lucide-react"
import "./TestimonialCard.css"

function TestimonialCard({ data }) {
    return (
        <div className="testimonial-card">
            <p className="testimonial-text">
                {data.message}
            </p>

            <div className="testimonial-footer">
                <div className="testimonial-user">
                    <img src={data.image} alt={data.name} />
                    <div>
                        <h4>{data.name}</h4>
                        <span>{data.role}</span>
                    </div>
                </div>

                <div className="testimonial-quote">
                    <Quote size={40} />
                </div>
            </div>
        </div>
    )
}

export default TestimonialCard
