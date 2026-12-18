
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState("");
    const [error, setError] = useState("");

    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editCommentText, setEditCommentText] = useState("");

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const currentUserId = user?.id || user?._id;

    const isAuthor =
        user &&
        blog?.author?._id === currentUserId;

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const blogResponse = await API.get(`/blogs/${id}`);
                setBlog(blogResponse.data);

                const commentResponse = await API.get(`/comments/${id}`);
                setComments(commentResponse.data);
            } catch (err) {
                setError("Unable to load this blog.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleComment = async (e) => {
        e.preventDefault();

        if (!localStorage.getItem("token")) {
            alert("Please sign in to add a comment.");
            navigate("/login");
            return;
        }

        try {
            await API.post(`/comments/${id}`, {
                content: commentText
            });

            const response = await API.get(`/comments/${id}`);
            setComments(response.data);

            setCommentText("");
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to add comment."
            );
        }
    };

    const handleEditComment = async (commentId) => {
        if (!editCommentText.trim()) {
            alert("Comment cannot be empty.");
            return;
        }

        try {
            await API.put(`/comments/${commentId}`, {
                content: editCommentText
            });

            const response = await API.get(`/comments/${id}`);
            setComments(response.data);

            setEditingCommentId(null);
            setEditCommentText("");

            alert("Comment updated successfully!");
        } catch (err) {
            alert(
                err.response?.data?.message || "Unable to update comment."
            );
        }
    };

    const handleDeleteComment = async (commentId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/comments/${commentId}`);

            setComments((previous) =>
                previous.filter((comment) => comment._id !== commentId)
            );

            alert("Comment deleted successfully!");
        } catch (err) {
            alert(
                err.response?.data?.message || "Unable to delete comment."
            );
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/blogs/${id}`);
            alert("Blog deleted successfully!");
            navigate("/");
        } catch (err) {
            alert(
                err.response?.data?.message || "Unable to delete blog."
            );
        }
    };

    if (loading) {
        return <p className="message">Loading blog...</p>;
    }

    if (!blog) {
        return <p className="message">{error || "Blog not found."}</p>;
    }

    return (
        <div className="auth-page">
            <div className="auth-card" style={{ maxWidth: "750px" }}>
                <Link to="/" className="auth-logo">
                    BLOGSPACE.
                </Link>

                <p className="auth-label">BLOG STORY</p>

                <h1>{blog.title}</h1>

                {isAuthor && (
                    <div style={{
                        display: "flex",
                        gap: "12px",
                        margin: "20px 0"
                    }}>
                        <button
                            type="button"
                            onClick={() => navigate(`/edit-blog/${id}`)}
                        >
                            Edit Blog
                        </button>

                        <button
                            type="button"
                            onClick={handleDelete}
                            style={{ background: "#a33b32" }}
                        >
                            Delete Blog
                        </button>
                    </div>
                )}

                <p className="auth-subtitle">
                    Written by {blog.author?.name || "Unknown"}
                </p>

                <div style={{
                    lineHeight: "1.9",
                    color: "#555",
                    whiteSpace: "pre-wrap",
                    marginBottom: "35px"
                }}>
                    {blog.content}
                </div>

                <hr />

                <h2>Comments ({comments.length})</h2>

                {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleComment}>
                    <textarea
                        rows="4"
                        placeholder="Write your comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Post Comment →
                    </button>
                </form>

                <div style={{ marginTop: "30px" }}>
                    {comments.length === 0 ? (
                        <p>No comments yet. Be the first to comment!</p>
                    ) : (
                        comments.map((comment) => {
                            const isCommentAuthor =
                                currentUserId &&
                                comment.author?._id === currentUserId;

                            return (
                                <div
                                    key={comment._id}
                                    style={{
                                        padding: "15px 0",
                                        borderBottom: "1px solid #eee"
                                    }}
                                >
                                    <strong>
                                        {comment.author?.name || "User"}
                                    </strong>

                                    {editingCommentId === comment._id ? (
                                        <div>
                                            <textarea
                                                rows="3"
                                                value={editCommentText}
                                                onChange={(e) =>
                                                    setEditCommentText(e.target.value)
                                                }
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEditComment(comment._id)
                                                }
                                            >
                                                Save Comment
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditingCommentId(null);
                                                    setEditCommentText("");
                                                }}
                                                style={{
                                                    marginLeft: "10px",
                                                    background: "#777"
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <p>{comment.content}</p>
                                    )}

                                    {isCommentAuthor &&
                                        editingCommentId !== comment._id && (
                                            <div style={{
                                                display: "flex",
                                                gap: "10px"
                                            }}>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingCommentId(comment._id);
                                                        setEditCommentText(comment.content);
                                                    }}
                                                >
                                                    Edit Comment
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDeleteComment(comment._id)
                                                    }
                                                    style={{
                                                        background: "#a33b32"
                                                    }}
                                                >
                                                    Delete Comment
                                                </button>
                                            </div>
                                        )}
                                </div>
                            );
                        })
                    )}
                </div>

                <p className="auth-switch">
                    <Link to="/">← Back to Home</Link>
                </p>
            </div>
        </div>
    );
}

export default BlogDetails;
