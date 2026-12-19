import api from "../services/api";
import { useState } from "react";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");

    async function handleRegister(e) {
        e.preventDefault();
        try {
            const response = await api.post("/auth/register", {
                username,
                email,
                password,
            });
            console.log(response.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    }

    return (
        <div className="register-container">
            <div className="register-box">
                <h2>Join DevConnect</h2>
                <form onSubmit={handleRegister}>
                    <input
                        type="text"
                        placeholder="Enter Your Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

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

                    <button type="submit">Register</button>
                </form>
                <div className="login-link">
                    Already on LinkedIn? <a href="/auth/login">Sign in</a>
                </div>
            </div>
        </div>
    );
}

export default Register;
