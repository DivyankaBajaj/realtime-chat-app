// ... inside the return statement of Register.jsx
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">ChatApp</h2>
        <p className="auth-subtitle">Create a new account</p>
        
        <form onSubmit={submit} className="auth-form">
          <div className="input-group">
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          
          <button type="submit" className="auth-btn">Register</button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
// ...