import api from "../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../index.css'

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();
        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });
            console.log(response.data);
            const token = response.data.token;
            localStorage.setItem("token", token);
            navigate("/");
        } catch (error) {
            alert("Register FIrst");
            console.log(error.response?.data || error.message);
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Sign in</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter Your Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>
                </form>
                <div className="signup-link">
                    New to DevConnect ? <a href="/auth/register">Join now</a>
                </div>
            </div>
        </div>
    );
}

export default Login;
