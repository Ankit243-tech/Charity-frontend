import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false); // State for success popup
  
  const navigate = useNavigate();
  const MAX_ATTEMPTS = 3;

  const validateForm = () => {
    let isValid = true;
    if (!email) {
      setEmailError('Email/Username is required');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else {
      setPasswordError('');
    }
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulating a failed login attempt
      if (email !== 'dp' || password !== '123') {
        setAttempts(prevAttempts => prevAttempts + 1);
        if (attempts + 1 >= MAX_ATTEMPTS) {
          alert('Maximum login attempts reached. You will be redirected to the home page.');
          navigate('/'); // Redirect to home page
        } else {
          setEmailError('Invalid email or password');
          setPasswordError('Invalid email or password');
        }
      } else {
        // Successful login
        console.log('Login successful');
        setShowSuccessPopup(true); // Show success popup
        // Reset form and attempts
        setEmail('');
        setPassword('');
        setRememberMe(false);
        setAttempts(0);
        // Redirect to admin dashboard after a delay
        setTimeout(() => {
          setShowSuccessPopup(false); // Hide success popup
          navigate('/admin/dashboard'); // Replace with your admin dashboard route
        }, 2000); // Delay for 2 seconds
      }
    }
  };

  useEffect(() => {
    // Reset attempts when component mounts
    setAttempts(0);
  }, []);

  return (
    <div className="admin-login-container">
      <style>
        {`
          body {
            margin: 0;
            font-family: 'Poppins', sans-serif;
          }

          .admin-login-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #f0f2f5; /* A light, neutral background */
          }

          .admin-login-form {
            background-color: #ffffff;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 500px;
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .admin-login-form:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
          }

          .admin-login-form h2 {
            margin-bottom: 30px;
            color: #333;
            font-size: 2.5em;
            font-weight: 700;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
          }

          .form-group {
            margin-bottom: 25px;
            text-align: left;
          }

          .form-group label {
            display: block;
            margin-bottom: 10px;
            color: #555;
            font-weight: 600;
            font-size: 1.1em;
          }

          .form-group input {
            width: 100%;
            padding: 15px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 1.1em;
            transition: border-color 0.3s ease, box-shadow 0.3s ease;
          }

          .form-group input:focus {
            border-color: #667eea;
            box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
            outline: none;
          }

          .remember-me {
            text-align: left;
            margin-bottom: 20px;
        }
               .remember-me label {
            display: flex;
            align-items: center;
            cursor: pointer;
            font-size: 1em;
            color: #555;
          }

          .remember-me input[type="checkbox"] {
            margin-right: 10px;
            width: auto;
            transform: scale(1.2);
          }

          .forgot-password {
            text-align: right;
            margin-bottom: 20px;
          }

          .forgot-password a {
            color: #667eea;
            text-decoration: none;
            font-size: 1em;
            transition: color 0.3s ease, text-shadow 0.3s ease;
          }

          .forgot-password a:hover {
            color: #764ba2;
            text-shadow: 1px 1px 2px rgba(118, 75, 162, 0.5);
          }

          .submit-button {
            background-color: #667eea;
            color: #fff;
            padding: 16px;
            border: none;
            border-radius: 8px;
            font-size: 1.2em;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
            width: 100%;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }

          .submit-button:hover {
            background-color: #764ba2;
            transform: translateY(-2px);
            box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
          }

          .error-message {
            color: #ff4136;
            font-size: 0.95em;
            margin-top: 5px;
            text-align: left;
            font-weight: 500;
          }

          .success-popup {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: rgba(0, 0, 0, 0.8);
            color: #fff;
            padding: 20px;
            border-radius: 8px;
            z-index: 1000;
            font-size: 1.2em;
            font-weight: bold;
          }

          /* Responsive Design */
          @media (max-width: 600px) {
            .admin-login-form {
              padding: 30px;
              max-width: 90%;
            }

            .admin-login-form h2 {
              font-size: 2em;
            }

            .form-group input {
              padding: 12px;
              font-size: 1em;
            }

            .submit-button {
              padding: 14px;
              font-size: 1.1em;
            }
          }
        `}
      </style>
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        <div className="form-group">
          <label htmlFor="email">Email/Username</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email or username"
          />
          {emailError && <div className="error-message">{emailError}</div>}
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          {passwordError && <div className="error-message">{passwordError}</div>}
        </div>
        <div className="form-group remember-me">
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
        </div>
        <div className="form-group forgot-password">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
        <button type="submit" className="submit-button">
          Login
        </button>
      </form>
      {showSuccessPopup && (
        <div className="success-popup">
          Admin login successful!
        </div>
      )}
    </div>
  );
};

export default AdminLoginPage;