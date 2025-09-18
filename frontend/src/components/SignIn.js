import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faSpinner } from '@fortawesome/free-solid-svg-icons';

const SignIn = () => {
  // State management
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Login form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginEmailError, setLoginEmailError] = useState('');
  const [loginPasswordError, setLoginPasswordError] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup form states
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupNameError, setSignupNameError] = useState('');
  const [signupEmailError, setSignupEmailError] = useState('');
  const [signupPasswordError, setSignupPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  // API base URL from environment variables
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

  // Handle login submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginEmailError('');
    setLoginPasswordError('');

    // Basic validation
    if (!loginEmail.trim()) {
      setLoginEmailError('Email is required');
      setIsLoading(false);
      return;
    }
    if (!loginPassword) {
      setLoginPasswordError('Password is required');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password");
      }

      // Store the token and user data in localStorage (if your backend returns these)
      if (data.token && data.email && data.name) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userEmail', data.email);
        localStorage.setItem('userName', data.name);
      }

      alert("Login Successful! Redirecting to payment page.");
      navigate("/UPI");
    } catch (error) {
      console.error('Login error:', error);
      setLoginEmailError(error.message);
      setLoginPasswordError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle signup submission
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSignupNameError('');
    setSignupEmailError('');
    setSignupPasswordError('');
    setConfirmPasswordError('');

    // Validation
    let isValid = true;

    if (!signupName.trim()) {
      setSignupNameError('Name is required');
      isValid = false;
    }
    if (!signupEmail.trim()) {
      setSignupEmailError('Email is required');
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail.trim())) {
      setSignupEmailError('Invalid email format');
      isValid = false;
    }
    if (!signupPassword) {
      setSignupPasswordError('Password is required');
      isValid = false;
    } else if (signupPassword.length < 8) {
      setSignupPasswordError('Password must be at least 8 characters');
      isValid = false;
    } else if (!/[A-Z]/.test(signupPassword)) {
      setSignupPasswordError('Include at least one uppercase letter');
      isValid = false;
    } else if (!/[0-9]/.test(signupPassword)) {
      setSignupPasswordError('Include at least one number');
      isValid = false;
    }
    if (signupPassword !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      isValid = false;
    }

    if (!isValid) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: signupName.trim(),
          email: signupEmail.trim(),
          password: signupPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed. Please try again.');
      }

      // Clear form and show success
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
      setConfirmPassword('');

      alert('Registration successful! Please login.');
      setIsLogin(true);
    } catch (error) {
      console.error('Signup error:', error);
      setSignupEmailError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle between login and signup forms
  const toggleLoginForm = () => {
    setIsLogin(!isLogin);
    // Clear all errors when toggling
    setLoginEmailError('');
    setLoginPasswordError('');
    setSignupNameError('');
    setSignupEmailError('');
    setSignupPasswordError('');
    setConfirmPasswordError('');
  };

  // Toggle password visibility
  const togglePasswordVisibility = (setter) => {
    setter(prev => !prev);
  };

  return (
    <div className="auth-container">
      <style>{`
        .auth-container {
          max-width: 100%;
          padding: 2rem;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa, #e4e8f0);
        }

        .auth-card {
          width: 100%;
          max-width: 400px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          padding: 2.5rem;
          margin: 1rem;
        }

        .auth-title {
          text-align: center;
          margin-bottom: 2rem;
          color: #2c3e50;
          font-size: 1.75rem;
          font-weight: 600;
        }

        .auth-form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }

        .auth-input {
          width: 100%;
          padding: 0.875rem;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .auth-input:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
        }

        .auth-error {
          color: #e74c3c;
          font-size: 0.875rem;
          margin-top: 0.5rem;
          display: block;
        }

        .auth-btn {
          width: 100%;
          padding: 0.875rem;
          background-color: #3498db;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .auth-btn:hover {
          background-color: #2980b9;
        }

        .auth-btn:disabled {
          background-color: #bdc3c7;
          cursor: not-allowed;
        }

        .auth-toggle {
          text-align: center;
          margin-top: 1.5rem;
          color: #7f8c8d;
        }

        .auth-toggle-btn {
          background: none;
          border: none;
          color: #3498db;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          padding: 0;
        }

        .auth-toggle-btn:hover {
          text-decoration: underline;
        }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #7f8c8d;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      <div className="auth-card">
        {isLogin ? (
          <>
            <h2 className="auth-title">Login to Your Account</h2>
            <form onSubmit={handleLoginSubmit}>
              <div className="auth-form-group">
                <input
                  type="email"
                  className={`auth-input ${loginEmailError ? 'input-error' : ''}`}
                  placeholder="Email Address"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
                {loginEmailError && <span className="auth-error">{loginEmailError}</span>}
              </div>

              <div className="auth-form-group">
                <div style={{ position: 'relative' }}>
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    className={`auth-input ${loginPasswordError ? 'input-error' : ''}`}
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                  <FontAwesomeIcon
                    icon={showLoginPassword ? faEyeSlash : faEye}
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility(setShowLoginPassword)}
                  />
                </div>
                {loginPasswordError && <span className="auth-error">{loginPasswordError}</span>}
              </div>

              <button
                type="submit"
                className="auth-btn"
                disabled={isLoading || !loginEmail || !loginPassword}
              >
                {isLoading ? (
                  <>
                    <FontAwesomeIcon icon={faSpinner} className="spinner" />
                    Logging in...
                  </>
                ) : (
                  'Login'
                )}
              </button>
            </form>

            <div className="auth-toggle">
              Don't have an account?{' '}
              <button
                type="button"
                className="auth-toggle-btn"
                onClick={toggleLoginForm}
                disabled={isLoading}
              >
                Sign up
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="auth-title">Create New Account</h2>
            <form onSubmit={handleSignupSubmit}>
              <div className="auth-form-group">
                <input
                  type="text"
                  className={`auth-input ${signupNameError ? 'input-error' : ''}`}
                  placeholder="Full Name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                />
                {signupNameError && <span className="auth-error">{signupNameError}</span>}
              </div>

              <div className="auth-form-group">
                <input
                  type="email"
                  className={`auth-input ${signupEmailError ? 'input-error' : ''}`}
                  placeholder="Email Address"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                />
                {signupEmailError && <span className="auth-error">{signupEmailError}</span>}
              </div>

              <div className="auth-form-group">
                <div style={{ position: 'relative' }}>
                  <input
                    type={showSignupPassword ? "text" : "password"}
                    className={`auth-input ${signupPasswordError ? 'input-error' : ''}`}
                    placeholder="Password (min 8 characters)"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />
                  <FontAwesomeIcon
                    icon={showSignupPassword ? faEyeSlash : faEye}
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility(setShowSignupPassword)}
                  />
                </div>
                {signupPasswordError && <span className="auth-error">{signupPasswordError}</span>}
              </div>

              <div className="auth-form-group">
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className={`auth-input ${confirmPasswordError ? 'input-error' : ''}`}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <FontAwesomeIcon
                    icon={showConfirmPassword ? faEyeSlash : faEye}
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility(setShowConfirmPassword)}
                  />
                </div>
                {confirmPasswordError && <span className="auth-error">{confirmPasswordError}</span>}
              </div>

              <button
                type="submit"
                className="auth-btn"
                disabled={isLoading || !signupName || !signupEmail || !signupPassword || !confirmPassword}
              >
                {isLoading ? (
                  <>
                    <FontAwesomeIcon icon={faSpinner} className="spinner" />
                    Creating account...
                  </>
                ) : (
                  'Sign Up'
                )}
              </button>
            </form>

            <div className="auth-toggle">
              Already have an account?{' '}
              <button
                type="button"
                className="auth-toggle-btn"
                onClick={toggleLoginForm}
                disabled={isLoading}
              >
                Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SignIn;