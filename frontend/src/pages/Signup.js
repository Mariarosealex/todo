import { useState } from "react";
import { CheckCircle, User, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { signup } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const navigate = useNavigate();

  // Validation functions
  const validateEmail = (email) => {
    const validDomains = [
      'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 
      'icloud.com', 'aol.com', 'protonmail.com', 'zoho.com'
    ];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    
    const domain = email.split('@')[1]?.toLowerCase();
    if (!validDomains.includes(domain)) {
      return "Please use a valid email provider (Gmail, Yahoo, Outlook, etc.)";
    }
    
    return null;
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return "Password must be at least 8 characters long";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter";
    }
    if (!/\d/.test(password)) {
      return "Password must contain at least one number";
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return "Password must contain at least one special character";
    }
    return null;
  };

  const validateName = (name, fieldName) => {
    if (!name.trim()) {
      return `${fieldName} is required`;
    }
    if (!/^[A-Za-z]/.test(name)) {
      return `${fieldName} must start with a letter`;
    }
    if (!/^[A-Za-z\s]+$/.test(name)) {
      return `${fieldName} can only contain letters and spaces`;
    }
    return null;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate names
    const firstNameError = validateName(formData.firstName, "First name");
    if (firstNameError) newErrors.firstName = firstNameError;

    const lastNameError = validateName(formData.lastName, "Last name");
    if (lastNameError) newErrors.lastName = lastNameError;

    // Validate email
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;

    // Validate password
    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;

    // Validate confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    // Validate terms
    if (!termsAccepted) {
      newErrors.terms = "You must accept the Terms of Service and Privacy Policy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      });
      alert("Account created successfully!");
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <style>{`
        /* Reset and base styles */
        * {
          box-sizing: border-box;
        }

        /* Signup Page Styles */
        .signup-container {
          min-height: 100vh;
          background: linear-gradient(to bottom right, #f8fafc, #dbeafe, #e0e7ff);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          width: 100%;
        }

        .signup-wrapper {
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
        .signup-card {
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
        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          width: 100%;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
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
        }

        .input-button:hover {
          color: #4b5563;
        }

        .input-button svg {
          width: 1rem;
          height: 1rem;
        }

        .error-message {
          color: #ef4444;
          font-size: 0.75rem;
          margin-top: 0.25rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .form-group.error .form-input {
          border-color: #ef4444;
        }

        .form-group.error .form-input:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .password-requirements {
          margin-top: 0.5rem;
          padding: 0.75rem;
          background: #f8fafc;
          border-radius: 0.375rem;
          border: 1px solid #e2e8f0;
        }

        .requirement {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          margin-bottom: 0.25rem;
        }

        .requirement.met {
          color: #22c55e;
        }

        .requirement.unmet {
          color: #64748b;
        }

        .requirement:last-child {
          margin-bottom: 0;
        }

        .terms-section.error .terms-label {
          color: #ef4444;
        }

        /* Terms Section */
        .terms-section {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          padding-top: 0.5rem;
          width: 100%;
        }

        .terms-checkbox {
          margin-top: 0.25rem;
          width: 1rem;
          height: 1rem;
          color: #4f46e5;
          border: 1px solid #d1d5db;
          border-radius: 0.25rem;
          cursor: pointer;
          flex-shrink: 0;
        }

        .terms-checkbox:focus {
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .terms-label {
          font-size: 0.875rem;
          color: #475569;
          line-height: 1.6;
          flex: 1;
        }

        .terms-link {
          color: #4f46e5;
          text-decoration: underline;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.15s ease-in-out;
          padding: 0;
        }

        .terms-link:hover {
          color: #4338ca;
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
        }

        .submit-button:hover {
          background-color: #4338ca;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .submit-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.4);
        }

        /* Footer Section */
        .footer-section {
          text-align: center;
          padding-top: 1rem;
          border-top: 1px solid #f1f5f9;
          margin-top: 1rem;
        }

        .footer-text {
          color: #475569;
          margin: 0;
          font-size: 0.875rem;
        }

        .signin-link {
          color: #4f46e5;
          font-weight: 600;
          text-decoration: underline;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.15s ease-in-out;
          padding: 0;
        }

        .signin-link:hover {
          color: #4338ca;
        }

        /* Security Notice */
        .security-notice {
          text-align: center;
          margin-top: 1.5rem;
        }

        .security-text {
          font-size: 0.75rem;
          color: #64748b;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          
          .signup-container {
            padding: 0.5rem;
          }
          
          .signup-wrapper {
            max-width: 100%;
          }
          
          .card-header {
            padding: 1rem 1rem 0.5rem 1rem;
          }
          
          .card-content {
            padding: 0 1rem 1rem 1rem;
          }
        }

        @media (min-width: 640px) {
          .form-input {
            font-size: 0.875rem;
          }
        }
      `}</style>

      <div className="signup-container">
        <div className="signup-wrapper">
          {/* Logo and Brand Section */}
          <div className="brand-section">
            <div className="brand-logo">
              <CheckCircle />
            </div>
            <h1 className="brand-title">ToDo</h1>
            <p className="brand-subtitle">Organize your life, one task at a time</p>
          </div>

          {/* Signup Form Card */}
          <div className="signup-card">
            <div className="card-header">
              <h3 className="card-title">Create Account</h3>
              
            </div>
            
            <div className="card-content">
              <form onSubmit={handleSubmit} className="signup-form">
                {/* Name Fields */}
                <div className="form-row">
                  <div className={`form-group ${errors.firstName ? 'error' : ''}`}>
                    <label className="form-label" htmlFor="firstName">
                      First Name
                    </label>
                    <div className="input-container">
                      <User className="input-icon" />
                      <input
                        id="firstName"
                        type="text"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        className="form-input with-icon"
                        required
                      />
                    </div>
                    {errors.firstName && (
                      <div className="error-message">
                        <AlertCircle size={12} />
                        {errors.firstName}
                      </div>
                    )}
                  </div>
                  
                  <div className={`form-group ${errors.lastName ? 'error' : ''}`}>
                    <label className="form-label" htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      className="form-input"
                      required
                    />
                    {errors.lastName && (
                      <div className="error-message">
                        <AlertCircle size={12} />
                        {errors.lastName}
                      </div>
                    )}
                  </div>
                </div>

                {/* Email Field */}
                <div className={`form-group ${errors.email ? 'error' : ''}`}>
                  <label className="form-label" htmlFor="email">
                    Email Address
                  </label>
                  <div className="input-container">
                    <Mail className="input-icon" />
                    <input
                      id="email"
                      type="email"
                      placeholder="john.doe@gmail.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="form-input with-icon"
                      required
                    />
                  </div>
                  {errors.email && (
                    <div className="error-message">
                      <AlertCircle size={12} />
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className={`form-group ${errors.password ? 'error' : ''}`}>
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                  <div className="input-container">
                    <Lock className="input-icon" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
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
                  {errors.password && (
                    <div className="error-message">
                      <AlertCircle size={12} />
                      {errors.password}
                    </div>
                  )}
                  
                  {/* Password Requirements */}
                  {formData.password && (
                    <div className="password-requirements">
                      <div className={`requirement ${formData.password.length >= 8 ? 'met' : 'unmet'}`}>
                        <CheckCircle size={12} />
                        At least 8 characters
                      </div>
                      <div className={`requirement ${/[A-Z]/.test(formData.password) ? 'met' : 'unmet'}`}>
                        <CheckCircle size={12} />
                        One uppercase letter
                      </div>
                      <div className={`requirement ${/[a-z]/.test(formData.password) ? 'met' : 'unmet'}`}>
                        <CheckCircle size={12} />
                        One lowercase letter
                      </div>
                      <div className={`requirement ${/\d/.test(formData.password) ? 'met' : 'unmet'}`}>
                        <CheckCircle size={12} />
                        One number
                      </div>
                      <div className={`requirement ${/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'met' : 'unmet'}`}>
                        <CheckCircle size={12} />
                        One special character
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div className={`form-group ${errors.confirmPassword ? 'error' : ''}`}>
                  <label className="form-label" htmlFor="confirmPassword">
                    Confirm Password
                  </label>
                  <div className="input-container">
                    <Lock className="input-icon" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      className="form-input with-icon with-icon-right"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="input-button"
                    >
                      {showConfirmPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <div className="error-message">
                      <AlertCircle size={12} />
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>

                {/* Terms and Privacy */}
                <div className={`terms-section ${errors.terms ? 'error' : ''}`}>
                  <input
                    type="checkbox"
                    id="terms"
                    className="terms-checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    required
                  />
                  <label htmlFor="terms" className="terms-label">
                    I agree to the{" "}
                    <button type="button" className="terms-link">
                      Terms of Service
                    </button>{" "}
                    and{" "}
                    <button type="button" className="terms-link">
                      Privacy Policy
                    </button>
                  </label>
                  {errors.terms && (
                    <div className="error-message">
                      <AlertCircle size={12} />
                      {errors.terms}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button type="submit" className="submit-button">
                  Create Account
                </button>
              </form>

              {/* Sign In Link */}
              <div className="footer-section">
                <p className="footer-text">
                  Already have an account?{" "}
                  <button onClick={() => navigate('/login')} className="signin-link">
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="security-notice">
            <p className="security-text">
              🔒 Your data is encrypted and secure. We never share your personal information.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
