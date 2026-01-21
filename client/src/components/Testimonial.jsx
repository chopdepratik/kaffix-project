import TestimonialCard from "./TestimonialCard"
import "./Testimonial.css"

function Testimonial({ details }) {
    const testimonials = [
        {
            message:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
            name: "Natalia Finn",
            role: "Customers",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
            message:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
            name: "Grace Turner",
            role: "Customers",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
            message:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
            name: "John Doe",
            role: "Customers",
            image: "https://randomuser.me/api/portraits/men/65.jpg",
        },
    ]

    return (
        <section className="testimonial-section">
            <div className="testimonial-overlay"></div>

            <div className="testimonial-content">
                <span className="testimonial-subtitle">TESTIMONIALS</span>
                <h2 className="testimonial-title">
                    Here’s what keeps them coming back.
                </h2>
                {
                    details?.length > 0 ?
                        <div className="testimonial-cards">
                            {details?.map((item, index) => (
                                <TestimonialCard key={index} data={item} />
                            ))}
                        </div> :
                        <div className="testimonial-cards">
                            {testimonials?.map((item, index) => (
                                <TestimonialCard key={index} data={item} />
                            ))}

                        </div>
                }

            </div>
        </section>
    )
}

export default Testimonial
