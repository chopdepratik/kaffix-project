import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CommonHero from '../components/CommonHero';
import { Calendar, User, Facebook, Youtube, Twitter } from 'lucide-react';
import './BlogDetail.css';

const API_URL = "http://localhost:1337";

const BlogDetail = () => {
    const { slug } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await fetch(`${API_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=image`);
                const json = await res.json();

                if (json.data && json.data.length > 0) {
                    const item = json.data[0];
                    const formatted = {
                        id: item.id,
                        title: item.title,
                        content: item.content,
                        author: item.author,
                        tags: item.tags || "LIFESTYLE", // Fallback if tags don't exist in response
                        date: new Date(item.publishedAt || item.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        }),
                        image: item.image?.url
                            ? `${API_URL}${item.image.url}`
                            : "https://via.placeholder.com/800x500",
                    };
                    setBlog(formatted);
                }
                setLoading(false);
            } catch (err) {
                console.error("Error fetching blog detail:", err);
                setLoading(false);
            }
        };

        fetchBlog();
    }, [slug]);

    if (loading) return <div className="loading">Loading article...</div>;
    if (!blog) return <div className="error">Article not found.</div>;

    const dummyContent = (
        <div className="blog-dummy-content">
            <div className="blog-content-images">
                <div className="content-img-wrapper">
                    <img src={blog.image} alt="Original Blog" />
                </div>
                <div className="content-img-wrapper secondary-text">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vel tortor nec nisi porta mattis at ac urna. Maecenas nec porta metus, at cursus purus. Quisque suscipit leo id porta luctus. Quisque tempor quam nec elit fringilla, ut hendrerit purus semper. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Maecenas vitae urna rhoncus dui pretium mollis. Aenean molestie libero sit amet magna sodales egestas. Donec efficitur elit vitae lacus suscipit, nec semper ipsum egestas. Aliquam id lectus dignissim, suscipit nisl non, egestas nibh.
                    </p>
                </div>
            </div>

            <h2 className="master-title">Master art of coffee making from your own kitchen.</h2>

            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vel tortor nec nisi porta mattis at ac urna. Maecenas nec porta metus, at cursus purus. Quisque suscipit leo id porta luctus. Quisque tempor quam nec elit fringilla, ut hendrerit purus semper.
            </p>
        </div>
    );

    return (
        <div className="blog-detail-page">
            <CommonHero title={blog.title} author={blog.author} date={blog.date} />

            <article className="blog-detail-container">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent consequat, eros ut congue bibendum, purus nibh tincidunt sapien, eget convallis enim elit at turpis. Donec varius sapien vitae ante vestibulum ultricies. Etiam tristique vestibulum felis, nec varius urna dapibus sit amet. Vestibulum lacinia, libero in posuere venenatis, justo urna luctus sapien, ut luctus est velit at orci. Aenean venenatis, purus vitae vulputate convallis, orci elit convallis purus, ac pulvinar magna nibh eu leo.
                </p>

                <p>
                    Vestibulum lacinia, libero in posuere venenatis, justo urna luctus sapien, ut luctus est velit at orci. Aenean venenatis, purus vitae vulputate convallis, orci elit convallis purus, ac pulvinar magna nibh eu leo. Aliquam posuere, lacus at venenatis efficitur, lacus risus egestas leo, in fermentum tortor lectus ac justo.
                </p>

                <div className="blog-detail-featured-image">
                    <img src={blog.image} alt={blog.title} />
                </div>

                <div className="blog-detail-body">
                    {blog.content ? (
                        <div className="blog-body-content">
                            <p>{blog.content}</p>
                            {dummyContent}
                        </div>
                    ) : dummyContent}
                </div>

                <footer className="blog-footer">
                    <div className="blog-tags">
                        <span className="tags-label">POST TAGS :</span>
                        <span className="tags-list">{blog.tags.split(',').map((tag, index) => (
                            <>
                                <a key={index} href={`/catagory/${tag.trim()}`}>{tag}</a>
                                {" "}
                            </>
                        ))}</span>
                    </div>
                    <div className="footer-social-icons">
                        <a href="#" className="social-link"><Facebook size={18} /></a>
                        <a href="#" className="social-link">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                        <a href="#" className="social-link"><Youtube size={18} /></a>
                    </div>
                </footer>
            </article>
        </div>
    );
};

export default BlogDetail;
