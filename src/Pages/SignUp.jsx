import "../Css-Page/App.css";
import { Link, useNavigate } from "react-router-dom";
import useForm from "../Config/useForm";

function SignUp() {
  const navigate = useNavigate();
  const initialValue = {
    name: "",
    email: "",
    password: "",
  };

  const onSubmit = (formData) => {
    console.log("SignUp Submitted formData ", formData);
    navigate("/Login");
  };

  const { fromData, handleChange, handleSubmit } = useForm(
    initialValue,
    onSubmit,
  );

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>SignUp</h2>
        <p>Please SignUp to your account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Enter Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              value={fromData.name}
              onChange={handleChange}
            />
          </div>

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
            SignUp
          </button>

          <div className="signup-link">
            <p>
              Already have an account? <Link to={"/login"}>Login </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
