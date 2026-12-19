import api from "../services/api";
import { useState, useEffect } from "react";

function Connection() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {
        async function fetchRequests() {
            try {
                const res = await api.get("/connection/requests");
                setRequests(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchRequests();
    }, []);

    return (
        <>
            <h1>Hello</h1>
            {
                requests.map(x => (
                    <div key={x._id}>
                        <h1>{x.sender.username}</h1>
                        <img src={x.sender.profilePicture}></img>
                        <p>{x.sender.bio}</p>
                    </div>
                ))
            }
            {requests.length===0 &&
                (<h2> No requests</h2>)}
        </>
    )
}

export default Connection;