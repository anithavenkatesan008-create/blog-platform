
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Home.css";

function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await API.get("/blogs");
                setBlogs(response.data);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.reload();
    };

    return (
        <div className="home-page">
            <nav className="navbar">
                <Link to="/" className="logo">BLOGSPACE.</Link>

                <div className="nav-links">
                    <Link to="/">Home</Link>

                    {token ? (
                        <>
                            <Link to="/create-blog" className="nav-button">
                                Write a Blog
                            </Link>
                            <span>Hi, {user?.name || "User"}</span>
                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Sign In</Link>
                            <Link to="/register" className="nav-button">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <section className="hero">
                <div className="hero-content">
                    <p className="hero-label">WELCOME TO BLOGSPACE</p>

                    <h1>
                        Ideas worth
                        <br />
                        <span>sharing.</span>
                    </h1>

                    <p className="hero-description">
                        Discover interesting stories, share your thoughts
                        and connect with a community of writers.
                    </p>

                    {token ? (
                        <Link to="/create-blog" className="hero-button">
                            Start Writing →
                        </Link>
                    ) : (
                        <Link to="/register" className="hero-button">
                            Get Started →
                        </Link>
                    )}
                </div>

                <div className="hero-decoration">
                    <span>✦</span>
                    <p>READ. WRITE. INSPIRE.</p>
                </div>
            </section>

            <section className="blogs-section">
                <div className="section-heading">
                    <div>
                        <p className="section-label">THE COMMUNITY</p>
                        <h2>Latest Stories</h2>
                    </div>
                </div>

                {loading ? (
                    <p className="message">Loading stories...</p>
                ) : blogs.length === 0 ? (
                    <div className="empty-state">
                        <h3>No stories yet!</h3>
                        <p>Be the first person to publish a blog.</p>
                        <Link to="/register">Join Blogspace →</Link>
                    </div>
                ) : (
                    <div className="blog-grid">
                        {blogs.map((blog) => (
                            <article className="blog-card" key={blog._id}>
                                <p className="card-category">LATEST STORY</p>

                                <h3>{blog.title}</h3>

                                <p className="blog-content">
                                    {blog.content.length > 140
                                        ? blog.content.slice(0, 140) + "..."
                                        : blog.content}
                                </p>

                                <div className="blog-footer">
                                    <span>
                                        By {blog.author?.name || "Unknown"}
                                    </span>

                                    <Link to={`/blogs/${blog._id}`}>
                                        Read More →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <footer className="footer">
                <h3>BLOGSPACE.</h3>
                <p>Every story deserves to be heard.</p>
                <p>© 2026 Blogspace. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default Home;
