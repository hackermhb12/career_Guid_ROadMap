import { Link } from "react-router-dom";

export function Login() {
  return (
    <div className="center-container">
      <div className="center-box">
        <h2 className="text-center mb-4" style={{ color: '#00ff2a' }}>Login</h2>
        <form style={{ color: '#ccc' }}>
          <div className="form-group mb-3">
            <label htmlFor="username">Email_ID</label>
            <input type="text" className="form-control" id="username" placeholder="Enter Email ID" />
          </div>
          <div className="form-group mb-3">
            <label htmlFor="password">Password</label>
            <input type="password" className="form-control" id="password" placeholder="Enter password" />
          </div>
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" id="rememberMe" />
            <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
          </div>
          <button type="submit" className="btn btn-success w-100">Login</button>
        </form>
        <div className="bottom-text">
          <Link to="/register" style={{ color: '#00ff2a' }}>Create New Account</Link>
        </div>
      </div>
    </div>
  );
}
