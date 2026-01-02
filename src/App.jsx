import React, { useState } from 'react';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';

// Mock stored credentials (In real app, this would be from a database)
const STORED_USERS = {
  email: 'user@example.com',
  password: 'password123',
};

function App() {
  const [currentPage, setCurrentPage] = useState('login'); // 'login', 'forgotPassword', 'dashboard'
  const [userToken, setUserToken] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleLoginSuccess = (token, user) => {
    setUserToken(token);
    setUserData(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserToken(null);
    setUserData(null);
    setCurrentPage('login');
  };

  const handleNavigateToForgotPassword = () => {
    setCurrentPage('forgotPassword');
  };

  const handleBackToLogin = () => {
    setCurrentPage('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      {currentPage === 'login' && (
        <Login
          storedUsers={STORED_USERS}
          onLoginSuccess={handleLoginSuccess}
          onForgotPasswordClick={handleNavigateToForgotPassword}
        />
      )}
      {currentPage === 'forgotPassword' && (
        <ForgotPassword
          storedEmail={STORED_USERS.email}
          onBackClick={handleBackToLogin}
        />
      )}
      {currentPage === 'dashboard' && (
        <Dashboard
          userData={userData}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

// Dashboard Component
function Dashboard({ userData, onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-green-500 mb-6">
          ✓ Login Success!
        </h1>
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <p className="text-gray-700 mb-3">
            <strong>Email:</strong> {userData.email}
          </p>
          <p className="text-gray-700">
            <strong>Token:</strong> {userData.token.substring(0, 20)}...
          </p>
        </div>
        <p className="text-center text-gray-600 mb-6">
          Welcome to your dashboard!
        </p>
        <button
          onClick={onLogout}
          className="w-full bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 font-semibold transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
