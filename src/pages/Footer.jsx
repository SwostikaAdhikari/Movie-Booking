import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer style={{
            background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
            marginTop: '100px',
            padding: '60px 0 30px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            color: '#aaa'
        }}>
            <div style={{ maxWidth: '85%', margin: '0 auto' }}>
                {/* Top Section - User Actions */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '40px',
                    marginBottom: '50px',
                    flexWrap: 'wrap',
                    paddingBottom: '40px',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <Link to="/register" style={{
                        textDecoration: 'none',
                        color: '#FF6B6B',
                        fontSize: '18px',
                        fontWeight: '600',
                        padding: '15px 35px',
                        border: '2px solid #FF6B6B',
                        borderRadius: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'all 0.3s',
                        background: 'rgba(255,107,107,0.1)'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#FF6B6B';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-5px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255,107,107,0.1)';
                            e.target.style.color = '#FF6B6B';
                            e.target.style.transform = 'translateY(0)';
                        }}>
                        <span style={{ fontSize: '20px' }}>👤</span>
                        Join/Register
                    </Link>

                    <Link to="/login" style={{
                        textDecoration: 'none',
                        color: '#4ECDC4',
                        fontSize: '18px',
                        fontWeight: '600',
                        padding: '15px 35px',
                        border: '2px solid #4ECDC4',
                        borderRadius: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'all 0.3s',
                        background: 'rgba(78, 205, 196, 0.1)'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#4ECDC4';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-5px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(78, 205, 196, 0.1)';
                            e.target.style.color = '#4ECDC4';
                            e.target.style.transform = 'translateY(0)';
                        }}>
                        <span style={{ fontSize: '20px' }}>🔑</span>
                        Sign In
                    </Link>

                    <Link to="/profile" style={{
                        textDecoration: 'none',
                        color: '#45B7D1',
                        fontSize: '18px',
                        fontWeight: '600',
                        padding: '15px 35px',
                        border: '2px solid #45B7D1',
                        borderRadius: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'all 0.3s',
                        background: 'rgba(69, 183, 209, 0.1)'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#45B7D1';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-5px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(69, 183, 209, 0.1)';
                            e.target.style.color = '#45B7D1';
                            e.target.style.transform = 'translateY(0)';
                        }}>
                        <span style={{ fontSize: '20px' }}>👤</span>
                        Your Profile
                    </Link>
                </div>

                {/* Policy Links */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '50px',
                    padding: '30px 0',
                    flexWrap: 'wrap'
                }}>
                    <Link to="/terms" style={{
                        textDecoration: 'none',
                        color: '#aaa',
                        fontSize: '16px',
                        fontWeight: '500',
                        transition: 'all 0.3s',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.color = '#fff';
                            e.target.style.background = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.color = '#aaa';
                            e.target.style.background = 'transparent';
                        }}>
                        <span style={{ fontSize: '20px' }}>📄</span>
                        Terms and Condition
                    </Link>

                    <Link to="/policy" style={{
                        textDecoration: 'none',
                        color: '#aaa',
                        fontSize: '16px',
                        fontWeight: '500',
                        transition: 'all 0.3s',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.color = '#fff';
                            e.target.style.background = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.color = '#aaa';
                            e.target.style.background = 'transparent';
                        }}>
                        <span style={{ fontSize: '20px' }}>🔒</span>
                        Privacy Policy
                    </Link>

                    <Link to="/faq" style={{
                        textDecoration: 'none',
                        color: '#aaa',
                        fontSize: '16px',
                        fontWeight: '500',
                        transition: 'all 0.3s',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.color = '#fff';
                            e.target.style.background = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.color = '#aaa';
                            e.target.style.background = 'transparent';
                        }}>
                        <span style={{ fontSize: '20px' }}>❓</span>
                        FAQ
                    </Link>
                </div>

                {/* Logo and Copyright */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '50px',
                    paddingTop: '30px',
                    borderTop: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{
                        fontSize: '28px',
                        fontWeight: '800',
                        marginBottom: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                    }}>
                        <span style={{
                            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            CINEBOOK
                        </span>
                        <span style={{ fontSize: '24px' }}>🎬</span>
                    </div>
                    <div style={{
                        fontSize: '14px',
                        color: '#666',
                        marginTop: '10px'
                    }}>
                        © {new Date().getFullYear()} Cinebook Movie Booking System. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;