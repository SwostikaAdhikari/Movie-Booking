import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Cookies from 'js-cookie';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import MovieDashboard from './pages/MovieDashboard';
import Users from './pages/Users';
import MyBookings from './pages/MyBookings';
import Login from './pages/Login';
import Register from './pages/Register';
import Confirmation from './pages/Confirmation';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRouter from './components/AdminRouter';

// Create Auth Context
export const AuthContext = React.createContext();

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('user');
  const [user, setUser] = useState(null);

  // Check cookies on app start
  useEffect(() => {
    const token = Cookies.get('cinebook_token');
    const role = Cookies.get('cinebook_role');
    const userData = Cookies.get('cinebook_user');

    if (token) {
      setIsLoggedIn(true);
      setUserRole(role || 'user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }
  }, []);

  // Login function
  const login = (userData, token, role = 'user') => {
    Cookies.set('cinebook_token', token, { expires: 7 });
    Cookies.set('cinebook_role', role, { expires: 7 });
    Cookies.set('cinebook_user', JSON.stringify(userData), { expires: 7 });

    setIsLoggedIn(true);
    setUserRole(role);
    setUser(userData);
  };

  // Logout function
  const logout = () => {
    Cookies.remove('cinebook_token');
    Cookies.remove('cinebook_role');
    Cookies.remove('cinebook_user');

    setIsLoggedIn(false);
    setUserRole('user');
    setUser(null);
    window.location.href = '/';
  };

  // Update user role (for admin toggle)
  const updateUserRole = (newRole) => {
    setUserRole(newRole);
    Cookies.set('cinebook_role', newRole, { expires: 7 });
  };

  const authValue = {
    isLoggedIn,
    userRole,
    user,
    login,
    logout,
    updateUserRole
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Router>
        <div style={{
          backgroundColor: '#121212',
          color: '#fff',
          minHeight: '100vh',
          padding: '0'
        }}>
          <div style={{ maxWidth: '85%', margin: '0 auto' }}>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <MovieDashboard />
                </ProtectedRoute>
              } />
              <Route path="/users" element={
                <AdminRouter>
                  <Users />
                </AdminRouter>
              } />
              <Route path="/my-bookings" element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/confirm" element={<Confirmation />} />
              <Route path="/terms" element={<div style={{ maxWidth: '85%', margin: '0 auto', padding: '40px 0' }}><h1>Terms and Conditions</h1></div>} />
              <Route path="/policy" element={<div style={{ maxWidth: '85%', margin: '0 auto', padding: '40px 0' }}><h1>Privacy Policy</h1></div>} />
              <Route path="/faq" element={<div style={{ maxWidth: '85%', margin: '0 auto', padding: '40px 0' }}><h1>FAQ</h1></div>} />
              <Route path="/profile" element={<div style={{ maxWidth: '85%', margin: '0 auto', padding: '40px 0' }}><h1>Your Profile</h1></div>} />
            </Routes>
            <Footer />
          </div>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;