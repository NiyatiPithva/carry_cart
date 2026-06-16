import { useState } from "react";
import "./Registration.css";
import { Link } from "react-router-dom";

const Registration = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    cPassword: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    cPassword: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [showCPass, setShowCPass] = useState(false);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
    // clear error on type
    setErrors({ ...errors, [name]: "" });
    setSuccess("");
  };

  const validate = () => {
    const newErrors = {
      email: "",
      password: "",
      name: "",
      phone: "",
      cPassword: "",
    };
    let valid = true;
    
    // Name
    if (!form.name) {
        newErrors.name = "Name is required."
        valid = false;
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
      valid = false;
    }

    // Password
    if (!form.password) {
      newErrors.password = "Password is required.";
      valid = false;
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
      valid = false;
    }

    // Confirm Pass..
    if (!form.cPassword) {
      newErrors.cPassword = "Confirm Password is required.";
      valid = false;
    } else if (form.cPassword.length < 6) {
      newErrors.cPassword = "Password must be at least 6 characters.";
      valid = false;
    } else if (form.password != form.cPassword) {
      newErrors.cPassword = "Confirm password must be match with Password";
      valid = false;
    }

    // phone
    if (!form.phone) {
      newErrors.phone = "Mobile number is required.";
      valid = false;
    } else if (form.phone.length < 10) {
        newErrors.phone = "Mobile Number length must be 10."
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
        JSON.stringify({ email: form.email, loggedIn: true }),
      );
      setSuccess("Signed in successfully! Redirecting…");
      setLoading(false);
      setForm({ email: "", password: "", name: "", phone: "", cPassword: "" });
    }, 1200);
  };
  return (
    <>
      <div className="main">
        <div className="card">
          {/* Left decorative panel */}
          <div className="card_left">
            <div className="card_left_logo">
              <span className="logo_carry">Carry</span>
              <span className="logo_cart">Cart</span>
            </div>
            <p className="card_left_tagline">
              Bags that carry
              <br />
              your story.
            </p>
            <div className="card_left_dots">
              <span />
              <span />
              <span />
            </div>
          </div>

          {/* Right form panel */}
          <div className="card_right">
            <div className="loginHead">
              <span>Sign Up</span>
            </div>
            <p className="login_sub">Welcome! Enter your details below.</p>

            <form className="login_form" onSubmit={submitHandler} noValidate>
              {/* Full NAme */}
              <div className="textFields">
                <div className="label">
                  <i className="fa-solid fa-user label_icon"></i>
                  Full Name <span className="required">*</span>
                </div>
                <div className={`text ${errors.name ? "text--error" : ""}`}>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={changeHandler}
                    name="name"
                  />
                </div>
                {errors.name && (
                  <span className="error_msg">
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errors.name}
                  </span>
                )}
              </div>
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
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Mobile Number */}
              <div className="textFields">
                <div className="label">
                  <i className="fa-solid fa-phone label_icon"></i>
                  Mobile Number <span className="required">*</span>
                </div>
                <div className={`text ${errors.phone ? "text--error" : ""}`}>
                  <input
                    type="text"
                    placeholder="Enter your mobile number"
                    value={form.phone}
                    onChange={changeHandler}
                    name="phone"
                    maxLength={10}
                  />
                </div>
                {errors.phone && (
                  <span className="error_msg">
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errors.phone}
                  </span>
                )}
              </div>

              {/* Password */}
              <div className="textFields">
                <div className="label">
                  <i className="fa-solid fa-lock label_icon"></i>
                  Password <span className="required">*</span>
                </div>
                <div
                  className={`text text--password ${errors.password ? "text--error" : ""}`}
                >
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
                    <i
                      className={`fa-solid ${showPass ? "fa-eye-slash" : "fa-eye"}`}
                    ></i>
                  </button>
                </div>
                {errors.password && (
                  <span className="error_msg">
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errors.password}
                  </span>
                )}
              </div>
              {/* {Confirm Password} */}
              <div className="textFields">
                <div className="label">
                  <i className="fa-solid fa-lock label_icon"></i>
                  Confirm Password <span className="required">*</span>
                </div>
                <div
                  className={`text text--password ${errors.cPassword ? "text--error" : ""}`}
                >
                  <input
                    type={showCPass ? "text" : "password"}
                    placeholder="Enter your confirm password"
                    value={form.cPassword}
                    onChange={changeHandler}
                    name="cPassword"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="toggle_pass"
                    onClick={() => setShowCPass(!showCPass)}
                    aria-label="Toggle password visibility"
                  >
                    <i
                      className={`fa-solid ${showCPass ? "fa-eye-slash" : "fa-eye"}`}
                    ></i>
                  </button>
                </div>
                {errors.cPassword && (
                  <span className="error_msg">
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errors.cPassword}
                  </span>
                )}
              </div>

              {/* Success message */}
              {success && (
                <div className="success_msg">
                  <i className="fa-solid fa-circle-check"></i> {success}
                </div>
              )}

              {/* Submit */}
              <button type="submit" className="login_btn" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i> Signing up…
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-right-to-bracket"></i> Sign Up
                  </>
                )}
              </button>
            </form>

            <p className="signup_prompt">
              Have an account?{" "}
              <Link to="/login" className="signup_link">
                sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;
