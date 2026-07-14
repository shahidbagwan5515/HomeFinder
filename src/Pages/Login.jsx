import "../Css-Page/App.css";
import { Link, useNavigate } from "react-router-dom";
import useForm from "../Config/useForm";

function Login() {
  const navigate = useNavigate();
  const initialValue = {
    email: "",
    password: "",
  };

  const onSubmit = (formData) => {
    console.log("Login Submitted formData", formData);
    navigate("/Home");
  };

  const { fromData, handleChange, handleSubmit } = useForm(
    initialValue,
    onSubmit,
  );

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <p>Please login to your account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={fromData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={fromData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

          <div className="signup-link">
            <p>
              Don't have an account? <Link to={"/signup"}>Sign Up</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
