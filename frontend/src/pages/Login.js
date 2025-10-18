import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { login } from "../services/auth";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const { login: loginUser } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      loginUser({ email: formData.email });
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <style>{`
        /* Reset and base styles */
        * {
          box-sizing: border-box;
        }

        /* Login Page Styles */
        .login-container {
          min-height: 100vh;
          background: linear-gradient(to bottom right, #f8fafc, #dbeafe, #e0e7ff);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          width: 100%;
        }

        .login-wrapper {
          width: 100%;
          max-width: 28rem;
          margin: 0 auto;
        }

        /* Brand Section */
        .brand-section {
          text-align: center;
          margin-bottom: 2rem;
        }

        .brand-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 4rem;
          height: 4rem;
          background-color: #4f46e5;
          border-radius: 1rem;
          margin-bottom: 1rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }

        .brand-logo svg {
          width: 2rem;
          height: 2rem;
          color: white;
        }

        .brand-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.5rem;
          margin-top: 0;
        }

        .brand-subtitle {
          color: #475569;
          margin: 0;
        }

        /* Card Styles */
        .login-card {
          border-radius: 0.5rem;
          color: #1e293b;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          border: none;
          background-color: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(4px);
          width: 100%;
          overflow: hidden;
        }

        .card-header {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
          padding: 1.5rem 1.5rem 1rem 1.5rem;
          text-align: center;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.025em;
          color: #0f172a;
          margin: 0;
        }

        .card-description {
          font-size: 0.875rem;
          color: #475569;
          margin: 0;
        }

        .card-content {
          padding: 0 1.5rem 1.5rem 1.5rem;
          width: 100%;
        }

        /* Form Styles */
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          width: 100%;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
          min-width: 0;
        }

        .form-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          display: block;
        }

        .label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
        }

        .forgot-link {
          font-size: 0.875rem;
          color: #4f46e5;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.15s ease-in-out;
        }

        .forgot-link:hover {
          color: #4338ca;
          text-decoration: underline;
        }

        .input-container {
          position: relative;
          width: 100%;
        }

        .input-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          width: 1rem;
          height: 1rem;
          color: #9ca3af;
          pointer-events: none;
          z-index: 1;
        }

        .form-input {
          height: 2.75rem;
          width: 100%;
          border-radius: 0.375rem;
          border: 1px solid #e2e8f0;
          background-color: white;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          line-height: 1.5;
          color: #1e293b;
          transition: all 0.15s ease-in-out;
          display: block;
          box-sizing: border-box;
        }

        .form-input:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .form-input::placeholder {
          color: #94a3b8;
        }

        .form-input.with-icon {
          padding-left: 2.5rem;
        }

        .form-input.with-icon-right {
          padding-right: 2.5rem;
        }

        .input-button {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          transition: color 0.15s ease-in-out;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .input-button:hover {
          color: #4b5563;
        }

        .input-button svg {
          width: 1rem;
          height: 1rem;
        }

        /* Remember Me Section */
        .remember-section {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding-top: 0.5rem;
        }

        .remember-checkbox {
          width: 1rem;
          height: 1rem;
          color: #4f46e5;
          border: 1px solid #d1d5db;
          border-radius: 0.25rem;
          cursor: pointer;
        }

        .remember-checkbox:focus {
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .remember-label {
          font-size: 0.875rem;
          color: #475569;
          cursor: pointer;
        }

        /* Submit Button */
        .submit-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          white-space: nowrap;
          border-radius: 0.375rem;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.2s ease-in-out;
          height: 3rem;
          width: 100%;
          background-color: #4f46e5;
          color: white;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          margin-top: 0.5rem;
        }

        .submit-button:hover {
          background-color: #4338ca;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .submit-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.4);
        }

        /* Divider */
        .divider-section {
          position: relative;
          margin: 1.5rem 0;
          display: flex;
          align-items: center;
        }

        .divider-line {
          flex-grow: 1;
          height: 1px;
          background-color: #e2e8f0;
        }

        .divider-text {
          margin: 0 1rem;
          font-size: 0.875rem;
          color: #64748b;
          background-color: rgba(255, 255, 255, 0.8);
          padding: 0 0.5rem;
        }

        /* Social Login */
        .social-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .social-button {
          height: 2.75rem;
          border: 1px solid #e2e8f0;
          background-color: white;
          border-radius: 0.375rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          cursor: pointer;
          transition: all 0.15s ease-in-out;
        }

        .social-button:hover {
          background-color: #f8fafc;
          border-color: #d1d5db;
        }

        .social-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        /* Footer Section */
        .signup-section {
          text-align: center;
          padding-top: 1rem;
          border-top: 1px solid #f1f5f9;
          margin-top: 1rem;
        }

        .signup-text {
          color: #475569;
          margin: 0;
          font-size: 0.875rem;
        }

        .signup-link {
          color: #4f46e5;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.15s ease-in-out;
        }

        .signup-link:hover {
          color: #4338ca;
          text-decoration: underline;
        }

        /* Copyright */
        .copyright-section {
          text-align: center;
          margin-top: 2rem;
        }

        .copyright-text {
          font-size: 0.75rem;
          color: #64748b;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 640px) {
          .login-container {
            padding: 0.5rem;
          }
          
          .login-wrapper {
            max-width: 100%;
          }
          
          .card-header {
            padding: 1rem 1rem 0.5rem 1rem;
          }
          
          .card-content {
            padding: 0 1rem 1rem 1rem;
          }

          .social-section {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-wrapper">
          {/* Logo and Brand Section */}
          <div className="brand-section">
            <div className="brand-logo">
              <CheckCircle />
            </div>
            <h1 className="brand-title">ToDo</h1>
            <p className="brand-subtitle">Welcome back to your productivity hub</p>
          </div>

          {/* Login Form Card */}
          <div className="login-card">
            <div className="card-header">
              <h3 className="card-title">Sign In</h3>
              <p className="card-description">
                Access your tasks and stay productive
              </p>
            </div>
            
            <div className="card-content">
              <form onSubmit={handleSubmit} className="login-form">
                {/* Email Field */}
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Email Address
                  </label>
                  <div className="input-container">
                    <Mail className="input-icon" />
                    <input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="form-input with-icon"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="form-group">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                  <div className="input-container">
                    <Lock className="input-icon" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className="form-input with-icon with-icon-right"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="input-button"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="remember-section">
                  <input
                    type="checkbox"
                    id="remember"
                    className="remember-checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
                  />
                  <label htmlFor="remember" className="remember-label">
                    Remember me for 30 days
                  </label>
                </div>

                {/* Submit Button */}
                <button type="submit" className="submit-button">
                  Sign In
                </button>
              </form>

              

              {/* Sign Up Link */}
              <div className="signup-section">
                <p className="signup-text">
                  Don't have an account?{" "}
                  <Link to="/signup" className="signup-link">
                    Create account
                  </Link>
                </p>
              </div>

              {/* Copyright */}
              <div className="copyright-section">
                <p className="copyright-text">
                  © 2024 ToDo. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
