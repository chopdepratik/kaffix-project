import TestimonialCard from "./TestimonialCard"
import "./Testimonial.css"
import { useEffect, useState } from "react"
import { STRAPI_URL, getImageUrl } from "../api"

function Testimonial({ componentName }) {
    // const testimonials = [
    //     {
    //         message:
    //             "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
    //         name: "Natalia Finn",
    //         role: "Customers",
    //         image: "https://randomuser.me/api/portraits/women/44.jpg",
    //     },
    //     {
    //         message:
    //             "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
    //         name: "Grace Turner",
    //         role: "Customers",
    //         image: "https://randomuser.me/api/portraits/men/32.jpg",
    //     },
    //     {
    //         message:
    //             "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec arcu sem.",
    //         name: "John Doe",
    //         role: "Customers",
    //         image: "https://randomuser.me/api/portraits/men/65.jpg",
    //     },
    // ]
    const [testimonials, setTestimonials] = useState([])
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const res = await fetch(`${STRAPI_URL}/api/testimonials?populate=image`)
                const data = await res.json()
                const mappedData = data.data.map(item => ({
                    id: item.id,
                    name: item.name,
                    role: item.role,
                    message: item.message,
                    image: getImageUrl(item.image?.url),
                }))
                setTestimonials(componentName === "Menus" ? mappedData : mappedData.slice(0, 3))
            } catch (err) {
                console.error("Failed to fetch testimonials:", err)
            } finally {
                setLoading(false)
            }
        }

        fetchTestimonials()
    }, [])
    return (
        <section className="testimonial-section">
            <div className="testimonial-overlay"></div>

            <div className="testimonial-content">
                <span className="testimonial-subtitle">TESTIMONIALS</span>
                <h2 className="testimonial-title">
                    Here’s what keeps them coming back.
                </h2>

                <div className="testimonial-cards">
                    {testimonials.map((item, index) => (
                        <TestimonialCard key={index} data={item} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonial
