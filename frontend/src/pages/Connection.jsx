import api from "../services/api";
import { useState, useEffect } from "react";

function Connection() {

    const [requests, setRequests] = useState([]);
    const [connections, setConnections] = useState([]);
    const [myId, setMyId] = useState("");

    useEffect(() => {
        async function fetchRequests() {
            try {
                const res = await api.get("/connection/requests");
                setRequests(res.data);
                const id = await api.get('/user/profile');
                setMyId(id.data._id);
            } catch (error) {
                console.log(error);
            }
        }
        fetchRequests();
        getConnections();
    }, []);

    async function handleAccept(connectionId) {
        try {
            const res = await api.put(`/connection/${connectionId}/accept`);
            setRequests(requests.filter(x => x._id != connectionId));
            await getConnections();
            console.log(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function handleReject(connectionId) {
        try {
            const res = await api.delete(`/connection/${connectionId}/reject`);
            setRequests(requests.filter(x => x._id != connectionId));
            console.log(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function getConnections() {
        try {
            const res = await api.get('/connection/');
            setConnections(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <h1>Hello</h1>
            {
                requests.map(x => (
                    <div key={x._id}>
                        <h1>{x.sender.username}</h1>
                        <img src={x.sender.profilePicture}></img>
                        <p>{x.sender.bio}</p>
                        <button onClick={() => handleAccept(x._id)}>Accept</button>
                        <button onClick={() => handleReject(x._id)}>Reject</button>
                    </div>
                ))
            }
            {requests.length === 0 &&
                (<h2> No requests</h2>)}

            {
                connections.map(x => {
                    const freind = String(x.sender._id) === String(myId) ? x.receiver : x.sender;

                    return (
                        <div>
                            <h1>{freind.username}</h1>
                            <img src={freind.profilePicture}></img>
                            <p>{freind.bio}</p>
                        </div>
                    )
                }
                )
            }
        </>
    )
}

export default Connection;