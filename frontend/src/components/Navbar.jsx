import {Link,useNavigate} from "react-router-dom";
import SearchUser from './SearchUser';

function Navbar(){

    const navigate=useNavigate();
    const token=localStorage.getItem("token");

    if(!token) return null;

    function handleLogout(){
        localStorage.removeItem("token");
        navigate('/auth/login');
    }
    return (
        <>
         <nav style={{ display: "flex", gap: "16px", padding: "12px 20px" }}>
         <Link to="/">Feed</Link>
         <Link to='/profile'>PROFILE</Link>
         <Link to='/connection/requests'>Connections</Link>
         <SearchUser />
         <button onClick={handleLogout}>LOGOUT</button>
         </nav>
        </>

    )
};

export default Navbar;