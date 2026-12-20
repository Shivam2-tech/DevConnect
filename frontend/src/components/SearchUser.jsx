import {useState,useEffect} from 'react';
import api from '../services/api';
import {Link} from "react-router-dom";

function SearchUser(){

    const [query,setQuery]=useState("");
    const [results,setResults]=useState([]);

    async function handleSearch(e){
        e.preventDefault();
        if(!query.trim()) return ;
        const res=await api.get(`/user/search?q=${query}`);
        setResults(res.data);
    }
    return (
        <>
            <form onSubmit={handleSearch}>
                <div>
                    <input type="text" onChange={(e)=>setQuery(e.target.value)}></input>
                    <button type='submit'>🔍</button>
                    {
                        results.map(x=>{
                            return <h2 key={x._id}><Link to={`/profile/${x._id}`} onClick={()=>setResults([])}>{x.username}</Link></h2>
                        })
                    }
                </div>
            </form>
        </>
    )
}   

export default SearchUser;