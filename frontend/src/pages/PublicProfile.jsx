import {useState,useEffect} from "react";
import {useParams} from "react-router-dom";
import api from '../services/api';
import "../profile.css";

function PublicProfile(){
    const {userId}=useParams();
    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    const [reqSent,setReqSent]=useState(false);
    const [msg,setMsg]=useState(null);

    useEffect(()=>{
        async function fetchUser(){
            try{
                const res=await api.get(`/user/${userId}`);
                setUser(res.data);
            }catch(err){
                setError(err.response?.data?.msg || err.message);
            }finally{
                setLoading(false);
            }
        }
        fetchUser();
    },[userId]);

    async function handleConnect(){
        setMsg(null);
        try{
            await api.post(`/connection/${userId}`);
            setReqSent(true);
        }catch(error){
            setMsg(error.response?.data?.msg || error.message);
        }
    }

    if(loading) return <h2>Loading Profile.....</h2>;
    if(error) return <h2>Error: {error}</h2>;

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
                <button onClick={handleConnect} disabled={reqSent}>{reqSent ? "Request Sent":"Connect ➕"}</button>
                {msg && <p>{msg}</p>}
                <p>
                    <strong>Bio:</strong> {user.bio || "No bio added yet."}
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
            </div>
        </div>
    );
}

export default PublicProfile;