
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await API.get(`/blogs/${id}`);

                setFormData({
                    title: response.data.title,
                    content: response.data.content
                });
            } catch (err) {
                setError("Unable to load blog details.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await API.put(`/blogs/${id}`, formData);

            alert("Blog updated successfully!");
            navigate(`/blogs/${id}`);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to update blog."
            );
        }
    };

    if (loading) {
        return <p className="message">Loading blog...</p>;
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <Link to="/" className="auth-logo">
                    BLOGSPACE.
                </Link>

                <p className="auth-label">UPDATE YOUR STORY</p>
                <h1>Edit Blog</h1>

                <p className="auth-subtitle">
                    Make changes to your published blog.
                </p>

                {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Blog Title</label>

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter blog title"
                        required
                    />

                    <label>Blog Content</label>

                    <textarea
                        name="content"
                        rows="8"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Write your content..."
                        required
                    />

                    <button type="submit">
                        Save Changes →
                    </button>
                </form>

                <p className="auth-switch">
                    <Link to={`/blogs/${id}`}>← Back to Blog</Link>
                </p>
            </div>
        </div>
    );
}

export default EditBlog;
