import { useState } from "react";
import api from "../services/api";

function CommentForm({ postId, onClose, onCommentCreated }) {
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!content.trim()) return;

        try {
            setSubmitting(true);

            await api.post(`/post/${postId}`, {
                content: content.trim()
            });

            await onCommentCreated?.();
            onClose();
        } catch (err) {
            console.error("Failed to create comment:", err);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <h2>Add a Comment</h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <textarea
                        placeholder="Write a comment..."
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        required
                    />

                    <button type="submit" disabled={submitting}>
                        {submitting ? "Posting..." : "Comment"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CommentForm;