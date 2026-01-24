import CommonHero from '../components/CommonHero';
import Menu from '../components/Menu'
import SpecialDeals from '../components/SpecialDeals'
import Testimonial from '../components/Testimonial'
function Menus() {
    const details = [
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
        }, {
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
        <div>
            <CommonHero title="Menus" />
            <Menu />
            <SpecialDeals />
            <Testimonial componentName="Menus" />
        </div>
    );
}

export default Menus;