import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';


function Login({ storedUsers, onLoginSuccess, onForgotPasswordClick }) {
  // State Management
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Email validation regex pattern
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const newErrors = {};

    // STEP 1: Empty check for email
    if (!email.trim()) {
      newErrors.email = 'Email required';
    }
    // STEP 2: Email format validation (only if email is not empty)
    else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'Invalid email';
    }

    // STEP 1: Empty check for password
    if (!password) {
      newErrors.password = 'Password required';
    }
    // STEP 3: Password length validation (only if password is not empty)
    else if (password.length < 6) {
      newErrors.password = 'Password too short';
    }

    return newErrors;
  };

  /**
  
   * STEP 4: Credentials matching
   */
  const validateCredentials = () => {
    const credErrors = {};

    // Check if email exists in stored users
    if (email !== storedUsers.email) {
      credErrors.email = 'Email not found';
    }

    // Check if password matches
    if (password !== storedUsers.password) {
      credErrors.password = 'Wrong password';
    }

    return credErrors;
  };

 
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});

    // STEP 1 & 2 & 3: Initial validation
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // STEP 4: Credentials match validation
      const credErrors = validateCredentials();
      if (Object.keys(credErrors).length > 0) {
        setErrors(credErrors);
        setIsLoading(false);
        return;
      }

      // STEP 5: All validations passed - LOGIN SUCCESS
      // Generate token (in real app, this comes from backend)
      const token =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);

      const userData = {
        email: email,
        token: token,
      };

      // Save token and user data (in real app, save to localStorage or context)
      localStorage.setItem('userToken', token);
      localStorage.setItem('userData', JSON.stringify(userData));

      // Redirect to dashboard
      onLoginSuccess(token, userData);
      setIsLoading(false);
    }, 500);
  };

  /**
   * PASSWORD VISIBILITY TOGGLE
   * Toggle between password and text input types
   */
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Login
          </h1>
          <p className="text-center text-gray-600 text-sm">
            Enter your credentials to access dashboard
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} noValidate>
          {/* Email Input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {/* Email Error Message */}
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">✗</span> {errors.email}
              </p>
            )}
            <p className="text-gray-500 text-xs mt-1">Try: user@example.com</p>
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition pr-12 ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {/* Password Visibility Toggle Button */}
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {/* Password Error Message */}
            {errors.password && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <span className="mr-1">✗</span> {errors.password}
              </p>
            )}
            <p className="text-gray-500 text-xs mt-1">
              Try: password123 (min 6 characters)
            </p>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition mb-4 ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        {/* Forgot Password Link */}
        <button
          type="button"
          onClick={onForgotPasswordClick}
          className="w-full py-2 px-4 rounded-lg font-semibold text-blue-500 border border-blue-500 hover:bg-blue-50 transition"
        >
          Forgot Password?
        </button>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-800 text-xs font-semibold mb-2">
            📋 Demo Credentials:
          </p>
          <p className="text-blue-700 text-xs">
            <strong>Email:</strong> user@example.com
            <br />
            <strong>Password:</strong> password123
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
