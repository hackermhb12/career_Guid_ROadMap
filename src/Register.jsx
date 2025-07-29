import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export function Register() {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    axios.post('http://localhost:8800/register', values)
      .then((res) => {
        console.log(res.data);
        alert(res.data.success); // alert box me success message
      })
      .catch((err) => {
        console.error(err.response ? err.response.data : err.message);
        alert("Registration failed. Please try again.");
      });
  };

  return (
    <div className="center-container">
      <div className="center-box">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter Full Name"
              onChange={e => setValues({ ...values, fullName: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter Email"
              onChange={e => setValues({ ...values, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Choose Password"
              onChange={e => setValues({ ...values, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn">Sign Up</button>
        </form>
        <div className="bottom-text">
          <Link to="/">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}
