import React, { useState } from 'react';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';

function ForgotPassword({ storedEmail, onBackClick }) {
  // State Management
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Email validation regex
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * VALIDATION FUNCTION
   * Validates email through multiple steps
   */
  const validateEmail = () => {
    setError('');

    // STEP 2: Empty check
    if (!email.trim()) {
      setError('Email required');
      return false;
    }

    // STEP 3: Email format check
    if (!EMAIL_REGEX.test(email)) {
      setError('Invalid email');
      return false;
    }

    // STEP 4: Email exists check
    if (email !== storedEmail) {
      setError('Email not found in our database');
      return false;
    }

    return true;
  };

  /**
   * MAIN FORGOT PASSWORD HANDLER
   * Orchestrates the password reset flow
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate email
    if (!validateEmail()) {
      return;
    }

    setIsLoading(true);

    // STEP 5: Simulate sending reset link (API call)
    // In real app, this would be:
    // const response = await fetch('/api/forgot-password', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email })
    // });

    setTimeout(() => {
      // STEP 6: Success - reset link sent
      setSuccess(true);
      setIsLoading(false);
      
      // In real app:
      // - Backend sends reset email with unique token link
      // - User clicks link and is taken to reset password page
      // - User sets new password
      // - Password is updated in database
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        {/* Back Button */}
        <button
          onClick={onBackClick}
          className="flex items-center text-blue-500 hover:text-blue-700 mb-6 transition font-semibold"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Login
        </button>

        {!success ? (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                Reset Password
              </h1>
              <p className="text-center text-gray-600 text-sm">
                Enter your email and we'll send you a reset link
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Email Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      error ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">✗</span> {error}
                  </p>
                )}

                <p className="text-gray-500 text-xs mt-2">
                  Try: user@example.com
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition ${
                  isLoading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600'
                }`}
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-800 text-xs font-semibold mb-2">
                💡 How it works:
              </p>
              <ul className="text-blue-700 text-xs space-y-1">
                <li>✓ Enter your registered email</li>
                <li>✓ Check your email inbox</li>
                <li>✓ Click the reset link</li>
                <li>✓ Create a new password</li>
              </ul>
            </div>
          </>
        ) : (
          <>
            {/* Success State */}
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <CheckCircle size={64} className="text-green-500" />
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Check Your Email
              </h2>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-gray-700 text-sm mb-3">
                  We've sent a password reset link to:
                </p>
                <p className="text-green-700 font-semibold text-lg mb-3">
                  {email}
                </p>
                <p className="text-gray-600 text-xs">
                  The reset link will expire in 24 hours.
                </p>
              </div>

              {/* Instructions */}
              <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-gray-700 text-sm font-semibold mb-3">
                  📋 What's next?
                </p>
                <ol className="text-gray-600 text-xs space-y-2">
                  <li>1. Check your email (spam folder too!)</li>
                  <li>2. Click the "Reset Password" button</li>
                  <li>3. Enter your new password</li>
                  <li>4. Login with your new password</li>
                </ol>
              </div>

              {/* Back Button */}
              <button
                onClick={onBackClick}
                className="w-full py-2 px-4 rounded-lg font-semibold text-white bg-blue-500 hover:bg-blue-600 transition"
              >
                Back to Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
