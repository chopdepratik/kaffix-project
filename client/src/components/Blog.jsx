import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import "./Blog.css";

const SAMPLE_BLOGS = [
    {
        id: 1,
        title: "The Secrets to Brewing the Perfect Cup",
        author: "John Doe",
        date: "January 15, 2026",
        slug: "the-secrets-to-brewing-the-perfect-cup",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-M3A7VLY.jpg"
    },
    {
        id: 2,
        title: "Exploring Single Origin Beans: A Beginner's Guide",
        author: "Jane Smith",
        date: "January 10, 2026",
        slug: "exploring-single-origin-beans",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-U332LYR-1024x683.jpg"
    },
    {
        id: 3,
        title: "Why Specialty Coffee is Worth the Extra Buck",
        author: "Mike Ross",
        date: "January 5, 2026",
        slug: "why-specialty-coffee-is-worth",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/coffee-cups-with-beans-grinder-and-ground-2024-09-18-19-21-20-utc.jpg"
    },
    {
        id: 4,
        title: "The Rise of Coffee Culture in Urban Spaces",
        author: "Sarah J.",
        date: "December 28, 2025",
        slug: "the-rise-of-coffee-culture",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-DQ27F4J.jpg"
    },
    {
        id: 5,
        title: "How to Store Your Coffee Beans",
        author: "David G.",
        date: "December 20, 2025",
        slug: "how-to-store-your-coffee-beans",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-P9GBEWC-1024x658.jpg"
    },
    {
        id: 6,
        title: "The Ultimate Guide to Latte Art",
        author: "Lily W.",
        date: "December 15, 2025",
        slug: "the-ultimate-guide-to-latte-art",
        image: "https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-M3A7VLY.jpg"
    }
];

function Blog({ blogLength }) {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch(`${API_URL}/api/blogsd?populate=image`);
                if (!res.ok) throw new Error("Failed to fetch");
                const json = await res.json();

                const formatted = json.data.map((item) => ({
                    id: item.id,
                    title: item.title,
                    author: item.author,
                    date: new Date(item.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    }),
                    slug: item.slug,
                    image: item.image?.url
                        ? `${API_URL}${item.image.url}`
                        : "https://via.placeholder.com/400x300",
                }));

                let finalData = formatted;
                if (blogLength === 6 && formatted.length === 3) {
                    finalData = [...formatted, ...formatted];
                }

                setBlogs(finalData.length >= blogLength ? finalData.slice(0, blogLength) : finalData);
                setLoading(false);
            } catch (err) {
                console.warn("API Error, using sample data:", err);
                // Fallback to sample data for demo
                const fallback = blogLength ? SAMPLE_BLOGS.slice(0, blogLength) : SAMPLE_BLOGS.slice(0, 3);
                setBlogs(fallback);
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    if (loading) return <p style={{ textAlign: "center" }}>Loading blogs...</p>;

    return (
        <section className="blog-section">
            <div className="blog-header">
                <span className="subtitle">BLOG POST</span>
                <h2 className="main-title">Latest Articles</h2>
                <p className="description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>
            </div>

            <div className="blog-grid">
                {blogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
            </div>
        </section>
    );
}

export default Blog;
