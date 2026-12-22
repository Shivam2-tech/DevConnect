import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import CreatePost from "../components/CreatePost";
import CommentForm from "../components/CommentForm";

function Feed() {
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState({});
    const [visibleComments, setVisibleComments] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showPostModal, setShowPostModal] = useState(false);
    const [commentPostId, setCommentPostId] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [editingPostId, setEditingPostId] = useState(null);
    const [editContent, setEditContent] = useState("");

    async function fetchPosts() {
        try {
            const response = await api.get("/posts");
            setPosts(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleFav(postId) {
        try {
            await api.post(`/posts/${postId}/like`);
            await fetchPosts();
        } catch (err) {
            console.error("Failed to like post:", err);
        }
    }

    async function loadComments(postId) {
        try {
            const response = await api.get(`/post/${postId}`);

            setComments((previous) => ({
                ...previous,
                [postId]: response.data
            }));

            setVisibleComments((previous) => {
                const updated = new Set(previous);
                updated.add(postId);
                return updated;
            });
        } catch (err) {
            console.error("Failed to load comments:", err);
        }
    }

    function hideComments(postId) {
        setVisibleComments((previous) => {
            const updated = new Set(previous);
            updated.delete(postId);
            return updated;
        });
    }

    async function handleDelete(postId) {
        try {
            await api.delete(`/posts/${postId}`);
            setPosts(posts.filter((x) => x._id !== postId));
        } catch (error) {
            console.log(error);
        }
    }

    async function handleCommentDelete(commentId, postId) {
        try {
            await api.delete(`/post/${postId}/comment/${commentId}`);
            setComments((previous) => ({
                ...previous,
                [postId]: previous[postId].filter((c) => c._id !== commentId)
            }));
        } catch (error) {
            console.log(error);
        }
    }

    function startEditing(post) {
        setEditingPostId(post._id);
        setEditContent(post.content);
    }

    async function handleUpdate(postId) {
        if (!editContent.trim()) return;
        try {
            await api.put(`/posts/${postId}`, { content: editContent });
            setPosts(
                posts.map((p) =>
                    p._id === postId ? { ...p, content: editContent } : p
                )
            );
            setEditingPostId(null);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        async function loadFeed() {
            try {
                const userResponse = await api.get("/user/profile");
                setCurrentUser(userResponse.data);

                await fetchPosts();
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        }
        loadFeed();
    }, []);

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>Error: {error}</h2>;

    return (
        <div className="feed-container">
            <div className="feed-box">
                <h2>DevConnect Feed</h2>

                <button
                    onClick={() => setShowPostModal(true)}
                    className="post-card"
                >
                    Start a Post
                </button>

                {showPostModal && (
                    <CreatePost
                        onClose={() => setShowPostModal(false)}
                        onPostCreated={fetchPosts}
                    />
                )}

                {commentPostId && (
                    <CommentForm
                        postId={commentPostId}
                        onClose={() => setCommentPostId(null)}
                        onCommentCreated={() => loadComments(commentPostId)}
                    />
                )}

                {posts.map((post) => {
                    const userLikedPost =
                        currentUser &&
                        post.likes?.map(String).includes(
                            String(currentUser._id)
                        );

                    return (
                        <div className="post-card" key={post._id}>
                            <div className="post-author">
                                <Link to={`/profile/${post.author._id}`}>
                                    {post.author.username}
                                </Link>
                            </div>

                            {editingPostId === post._id ? (
                                <div>
                                    <textarea
                                        value={editContent}
                                        onChange={(e) =>
                                            setEditContent(e.target.value)
                                        }
                                    />
                                    <button
                                        onClick={() => handleUpdate(post._id)}
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={() => setEditingPostId(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="post-content">
                                    {post.content}
                                </div>
                            )}

                            <button
                                className="like-button"
                                onClick={() => handleFav(post._id)}
                                aria-label="Like post"
                            >
                                {userLikedPost ? "💖" : "🤍"}
                            </button>

                            <button
                                className="comment-button"
                                onClick={() => setCommentPostId(post._id)}
                                aria-label="Add comment"
                            >
                                💬
                            </button>

                            <button
                                className="view-comments-button"
                                onClick={() =>
                                    visibleComments.has(post._id)
                                        ? hideComments(post._id)
                                        : loadComments(post._id)
                                }
                            >
                                {visibleComments.has(post._id)
                                    ? "Hide comments"
                                    : "View comments"}
                            </button>

                            {String(post.author._id) ===
                                String(currentUser?._id) && (
                                <>
                                    <button onClick={() => startEditing(post)}>
                                        EDIT
                                    </button>
                                    <button
                                        onClick={() => handleDelete(post._id)}
                                    >
                                        Delete
                                    </button>
                                </>
                            )}

                            {visibleComments.has(post._id) && (
                                <div className="comments">
                                    {comments[post._id]?.length === 0 ? (
                                        <p>No comments yet.</p>
                                    ) : (
                                        comments[post._id]?.map((comment) => (
                                            <div
                                                className="comment"
                                                key={comment._id}
                                            >
                                                <Link
                                                    to={`/profile/${comment.author._id}`}
                                                >
                                                    {comment.author.username}
                                                </Link>
                                                <p>{comment.content}</p>
                                               {
                                                String(comment.author._id)===String(currentUser._id) &&
                                                (<button onClick={()=>handleCommentDelete(comment._id,post._id)}>DELETE</button>)
                                               } 
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Feed;