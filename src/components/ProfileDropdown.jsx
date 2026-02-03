import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const { userRole, user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate('/');
    };

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Profile Icon Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '5px',
                    borderRadius: '50%',
                    transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            >
                <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white'
                }}>
                    👤
                </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    right: 0,
                    top: '60px',
                    background: '#1E1E1E',
                    borderRadius: '15px',
                    padding: '20px',
                    minWidth: '250px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    border: '1px solid #333',
                    zIndex: 1000
                }}>
                    {/* User Info */}
                    <div style={{
                        paddingBottom: '15px',
                        borderBottom: '1px solid #333',
                        marginBottom: '15px'
                    }}>
                        <div style={{
                            fontSize: '14px',
                            color: '#FF6B6B',
                            background: 'rgba(255,107,107,0.1)',
                            padding: '5px 10px',
                            borderRadius: '5px',
                            display: 'inline-block',
                            marginBottom: '10px'
                        }}>
                            cookies.role = {userRole}
                        </div>
                        <div style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>
                            {user?.name || 'Welcome, User!'}
                        </div>
                        <div style={{ color: '#aaa', fontSize: '14px', marginTop: '5px' }}>
                            {user?.email || 'user@example.com'}
                        </div>
                    </div>

                    {/* Menu Items */}
                    <Link
                        to="/dashboard"
                        onClick={() => setIsOpen(false)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            padding: '12px',
                            color: '#aaa',
                            textDecoration: 'none',
                            borderRadius: '8px',
                            transition: 'all 0.3s',
                            marginBottom: '8px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255,255,255,0.05)';
                            e.target.style.color = '#fff';
                        }}
                    >
                        <span style={{ fontSize: '20px' }}>📊</span>
                        Dashboard
                    </Link>

                    <Link
                        to="/my-bookings"
                        onClick={() => setIsOpen(false)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            padding: '12px',
                            color: '#aaa',
                            textDecoration: 'none',
                            borderRadius: '8px',
                            transition: 'all 0.3s',
                            marginBottom: '8px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255,255,255,0.05)';
                            e.target.style.color = '#fff';
                        }}
                    >
                        <span style={{ fontSize: '20px' }}>🎟️</span>
                        My Bookings
                    </Link>

                    {/* Admin only menu */}
                    {userRole === 'admin' && (
                        <Link
                            to="/users"
                            onClick={() => setIsOpen(false)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                padding: '12px',
                                color: '#FF6B6B',
                                textDecoration: 'none',
                                borderRadius: '8px',
                                transition: 'all 0.3s',
                                marginBottom: '8px'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'rgba(255,107,107,0.1)';
                                e.target.style.color = '#FF6B6B';
                            }}
                        >
                            <span style={{ fontSize: '20px' }}>👥</span>
                            Manage Users
                        </Link>
                    )}

                    <button
                        onClick={handleLogout}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            padding: '12px',
                            background: 'transparent',
                            border: 'none',
                            color: '#FF6B6B',
                            textAlign: 'left',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            marginTop: '10px',
                            borderTop: '1px solid #333',
                            paddingTop: '15px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255,107,107,0.1)';
                        }}
                    >
                        <span style={{ fontSize: '20px' }}>🚪</span>
                        Logout
                    </button>

                    {/* Cookie Info */}
                    <div style={{
                        marginTop: '15px',
                        paddingTop: '15px',
                        borderTop: '1px solid #333',
                        fontSize: '12px',
                        color: '#666',
                        textAlign: 'center'
                    }}>
                        Role stored in cookies: {userRole}
                    </div>
                </div>
            )}

            {/* Close dropdown when clicking outside */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 999
                    }}
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}

export default ProfileDropdown;