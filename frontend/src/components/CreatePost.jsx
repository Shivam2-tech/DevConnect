import { useState } from "react";
import api from "../services/api";

function CreatePost({ onClose, onPostCreated }) {
    const [content, setContent] = useState("");

    async function handleSubmit() {
        if (!content.trim()) return;

        try {
            await api.post("/posts", { content });
            await onPostCreated();
            onClose();
        } catch (err) {
            console.error("Failed to create post:", err);
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Create a Post</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <textarea
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button onClick={handleSubmit}>Post</button>
            </div>
        </div>
    );
}

export default CreatePost;