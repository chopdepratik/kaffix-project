import { Link } from "react-router-dom"
import { Calendar, User } from "lucide-react"
import "./Blog.css"

function BlogCard({ blog }) {
    return (
        <div className="blog-card">
            <div className="blog-img-wrapper">
                <img src={blog.image} alt={blog.title} className="blog-img" />
            </div>


            <div className="blog-content">
                <div className="blog-meta">
                    <span>
                        <User size={14} /> {blog.author}
                    </span>
                    <span>
                        <Calendar size={14} /> {blog.date}
                    </span>
                </div>

                <h3 className="blog-title">{blog.title}</h3>

                <Link to={`/blog/${blog.slug}`} className="read-more-btn">Read More</Link>
            </div>
        </div>
    )
}

export default BlogCard
