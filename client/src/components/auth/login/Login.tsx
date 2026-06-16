import { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // clear error on type
    setErrors({ ...errors, [name]: "" });
    setSuccess("");
  };

  const validate = () => {
    const newErrors = { email: "", password: "" };
    let valid = true;

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
      valid = false;
    }

    if (!form.password) {
      newErrors.password = "Password is required.";
      valid = false;
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate API call — replace with real axios/fetch call
    setTimeout(() => {
      localStorage.setItem(
        "carrycart_user",
        JSON.stringify({ email: form.email, loggedIn: true })
      );
      setSuccess("Signed in successfully! Redirecting…");
      setLoading(false);
      setForm({ email: "", password: "" });
    }, 1200);
  };

  return (
    <div className="main">
      <div className="card">
        {/* Left decorative panel */}
        <div className="card_left">
          <div className="card_left_logo">
            <span className="logo_carry">Carry</span>
            <span className="logo_cart">Cart</span>
          </div>
          <p className="card_left_tagline">
            Bags that carry<br />your story.
          </p>
          <div className="card_left_dots">
            <span /><span /><span />
          </div>
        </div>

        {/* Right form panel */}
        <div className="card_right">
          <div className="loginHead">
            <span>Sign In</span>
          </div>
          <p className="login_sub">Welcome back! Enter your details below.</p>

          <form className="login_form" onSubmit={submitHandler} noValidate>
            {/* Email */}
            <div className="textFields">
              <div className="label">
                <i className="fa-solid fa-envelope label_icon"></i>
                Email <span className="required">*</span>
              </div>
              <div className={`text ${errors.email ? "text--error" : ""}`}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={changeHandler}
                  name="email"
                  autoComplete="email"
                />
              </div>
              {errors.email && (
                <span className="error_msg">
                  <i className="fa-solid fa-circle-exclamation"></i> {errors.email}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="textFields">
              <div className="label">
                <i className="fa-solid fa-lock label_icon"></i>
                Password <span className="required">*</span>
              </div>
              <div className={`text text--password ${errors.password ? "text--error" : ""}`}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={changeHandler}
                  name="password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle_pass"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                >
                  <i className={`fa-solid ${showPass ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
              {errors.password && (
                <span className="error_msg">
                  <i className="fa-solid fa-circle-exclamation"></i> {errors.password}
                </span>
              )}
            </div>

            {/* Forgot password */}
            <div className="forgot_row">
              <a href="#" className="forgot_link">Forgot password?</a>
            </div>

            {/* Success message */}
            {success && (
              <div className="success_msg">
                <i className="fa-solid fa-circle-check"></i> {success}
              </div>
            )}

            {/* Submit */}
            <button type="submit" className="login_btn" disabled={loading}>
              {loading
                ? <><i className="fa-solid fa-spinner fa-spin"></i> Signing in…</>
                : <><i className="fa-solid fa-right-to-bracket"></i> Sign In</>
              }
            </button>
          </form>

          {/* Divider */}
          <div className="divider">
            <span />or continue with<span />
          </div>

          {/* Social logins */}
          <div className="social_row">
            <button className="social_btn">
              <i className="fa-brands fa-google"></i> Google
            </button>
            <button className="social_btn">
              <i className="fa-brands fa-facebook-f"></i> Facebook
            </button>
          </div>

          <p className="signup_prompt">
            Don't have an account?{" "}
            <Link to="/register" className="signup_link">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
