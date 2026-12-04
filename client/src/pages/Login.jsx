import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) { alert("Invalid credentials"); }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">ChatApp</h2>
        <p className="auth-subtitle">Log in to your account</p>
        
        <form onSubmit={submit} className="auth-form">
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          
          <button type="submit" className="auth-btn">Log In</button>
        </form>

        <div className="auth-footer">
          No account yet? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}