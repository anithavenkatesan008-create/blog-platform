
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function CreateBlog() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    const [error, setError] = useState("");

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
            await API.post("/blogs", formData);
            alert("Blog published successfully!");
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to publish blog."
            );
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <Link to="/" className="auth-logo">BLOGSPACE.</Link>

                <p className="auth-label">SHARE YOUR IDEAS</p>
                <h1>Create a blog</h1>
                <p className="auth-subtitle">
                    Write something interesting and share it with everyone.
                </p>

                {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Blog Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter your blog title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Blog Content</label>
                    <textarea
                        name="content"
                        placeholder="Write your story here..."
                        value={formData.content}
                        onChange={handleChange}
                        required
                        rows="7"
                    />

                    <button type="submit">Publish Blog →</button>
                </form>
            </div>
        </div>
    );
}

export default CreateBlog;
