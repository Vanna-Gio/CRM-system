import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("staff");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
            localStorage.setItem('token', res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || "Login failed");
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        try {
            const res = await axios.post("http://localhost:5000/api/auth/signup", { name, email, password, role });
            setMessage(res.data.message || "Signup successful! Please login.");
            setIsLogin(true); // Switch to login form after successful signup
        } catch (err) {
            setError(err.response?.data?.error || "Signup failed");
        }
    }

    return (
        <div>
            <h2>{isLogin ? "Login" : "Signup"}</h2>
            <form onSubmit={isLogin ? handleLogin : handleSignup}>
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {!isLogin && (
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="staff">Staff</option>
                        <option value="admin">Admin</option>
                    </select>
                )}
                <button type="submit">{isLogin ? "Login" : "Signup"}</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {message && <p style={{ color: 'green' }}>{message}</p>}
            <button onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Need to create an account?" : "Already have an account?"}
            </button>
        </div>
    );
}
export default LoginPage;