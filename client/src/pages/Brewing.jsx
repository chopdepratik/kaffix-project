import { Link } from "react-router-dom";
function Brewing() {
    return (
        <div className="tag-container-route">

            <h1>Category: Brewing</h1>
            <Link to="/blog/discover-the-best-beans-for-your-taste"><h2>Discover the Best Beans for Your Taste</h2></Link>
            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-C3S5PM7.jpg" alt="" srcset="" />
            <p>Sustainable Coffee Practices for Daily Life mahstudios August 9, 2025 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent consequat, eros ut congue bibendum, purus nibh tincidunt sapien, eget convallis enim elit at turpis. Donec varius sapien vitae ante vestibulum ultricies. Etiam tristique vestibulum felis, nec varius urna dapibus sit amet. Vestibulum lacinia, libero in […]</p>
            <Link to="/blog/how-to-brew-perfect-coffee-at-home"><h2>How to Brew Perfect Coffee at Home</h2></Link>
            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-U332LYR-1024x683.jpg" alt="" srcset="" />
            <p>Coffee Trends That You Need to Know mahstudios August 9, 2025 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent consequat, eros ut congue bibendum, purus nibh tincidunt sapien, eget convallis enim elit at turpis. Donec varius sapien vitae ante vestibulum ultricies. Etiam tristique vestibulum felis, nec varius urna dapibus sit amet. Vestibulum lacinia, libero […]</p>

        </div>
    )
}
export default Brewing;