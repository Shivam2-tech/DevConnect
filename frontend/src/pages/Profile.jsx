import { useEffect, useState } from "react";
import api from "../services/api";
import "../profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [formData, setFormData] = useState({
        bio: "",
        profilePicture: "",
        location: "",
        skills: ""
    });
    useEffect(() => {
        async function fetchProfile() {
            try {
                const response = await api.get("/user/profile");
                setUser(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    function startEditing() {
        setFormData({
            bio: user.bio || "",
            profilePicture: user.profilePicture || "",
            location: user.location || "",
            skills: user.skills?.join(", ") || ""
        });
        setSaveError(null);
        setIsEditing(true);
    }

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSave(event) {
        event.preventDefault();
        setSaving(true);
        setSaveError(null);

        try {
            const response = await api.put("/user/profile", {
                ...formData,
                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
            });
            setUser(response.data.user);
            setIsEditing(false);
        } catch (err) {
            setSaveError(err.response?.data?.msg || err.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <h2>Loading profile...</h2>;
    }

    if (error) {
        return <h2>Error: {error}</h2>;
    }

    return (
        <div className="profile-container">
            <div className="profile-box">
                {user.profilePicture && (
                    <img
                        src={user.profilePicture}
                        alt={`${user.username}'s profile`}
                        className="profile-picture"
                    />
                )}

                <h1>{user.username}</h1>
                {!isEditing && (
                    <button onClick={startEditing} type="button">
                        Edit
                    </button>
                )}
                {isEditing ? (
                    <form onSubmit={handleSave}>
                        <input
                            type="text"
                            name="bio"
                            placeholder="Bio"
                            value={formData.bio}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="profilePicture"
                            placeholder="Profile picture URL"
                            value={formData.profilePicture}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Location"
                            value={formData.location}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="skills"
                            placeholder="Skills"
                            value={formData.skills}
                            onChange={handleChange}
                        />

                        {saveError && <p role="alert">Error: {saveError}</p>}

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </form>
                ) : (
                    <>
                        <p>
                            <strong>Bio:</strong>{" "}
                            {user.bio || "No bio added yet."}
                        </p>

                        <p>
                            <strong>Location:</strong>{" "}
                            {user.location || "No location added yet."}
                        </p>

                        <div>
                            <strong>Skills:</strong>

                            {user.skills?.length > 0 ? (
                                <ul>
                                    {user.skills.map((skill) => (
                                        <li key={skill}>{skill}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No skills added yet.</p>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Profile;