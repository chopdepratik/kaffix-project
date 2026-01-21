import './Recipe.css'
import { Link } from "react-router-dom";
function Recipe() {
    return (
        <div className="tag-container-route">
            <h1>Category: Culture</h1>
            <Link to="/blog/sustainable-coffee-practices-for-daily-life"><h2>Sustainable Coffee Practices for Daily Life</h2></Link>
            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-DQ27F4J.jpg" alt="" srcset="" />
            <p>Sustainable Coffee Practices for Daily Life mahstudios August 9, 2025 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent consequat, eros ut congue bibendum, purus nibh tincidunt sapien, eget convallis enim elit at turpis. Donec varius sapien vitae ante vestibulum ultricies. Etiam tristique vestibulum felis, nec varius urna dapibus sit amet. Vestibulum lacinia, libero in […]</p>
            <Link to="/blog/coffee-trends-that-you-need-to-know"><h2>Coffee Trends That You Need to Know</h2></Link>
            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-P9GBEWC-1024x658.jpg" alt="" srcset="" />
            <p>Coffee Trends That You Need to Know mahstudios August 9, 2025 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent consequat, eros ut congue bibendum, purus nibh tincidunt sapien, eget convallis enim elit at turpis. Donec varius sapien vitae ante vestibulum ultricies. Etiam tristique vestibulum felis, nec varius urna dapibus sit amet. Vestibulum lacinia, libero […]</p>

        </div>
    )
}
export default Recipe