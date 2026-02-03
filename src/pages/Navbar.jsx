import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import ProfileDropdown from '../components/ProfileDropdown';

function Navbar() {
    const [user, setUser] = useState(null);
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        // Check if user is logged in by checking cookies
        const role = Cookies.get('role');
        if (role) {
            setUser({ email: 'user@example.com' }); // dummy user, in real app, get from Firebase
            setUserRole(role);
        } else {
            setUser(null);
            setUserRole('');
        }
    }, []);

    const handleLogout = () => {
        setUser(null);
        setUserRole('');
    };

    const navItems = [
        { name: 'Movies', path: '/movies' },
        { name: 'Category', path: '#' },
        { name: 'Genre', path: '#' },
        { name: 'Contact', path: '#' }
    ];

    return (
        <nav style={{
            padding: '20px 0',
            borderBottom: '1px solid #333',
            marginBottom: '30px',
            maxWidth: '85%',
            margin: '0 auto'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo */}
                <Link to="/" style={{
                    textDecoration: 'none',
                    color: '#FF6B6B',
                    fontSize: '28px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    🎬 <span style={{
                        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: '800'
                    }}>CINEBOOK</span>
                </Link>

                {/* Navigation Links */}
                <div style={{
                    display: 'flex',
                    gap: '30px',
                    alignItems: 'center'
                }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            style={{
                                textDecoration: 'none',
                                color: '#aaa',
                                fontSize: '16px',
                                fontWeight: '500',
                                transition: 'color 0.3s',
                                padding: '8px 15px',
                                borderRadius: '5px'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#fff'}
                            onMouseLeave={(e) => e.target.style.color = '#aaa'}
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Profile Dropdown or Login Button */}
                    {user ? (
                        <ProfileDropdown user={user} onLogout={handleLogout} />
                    ) : (
                        <Link to="/login" style={{
                            textDecoration: 'none',
                            color: '#FF6B6B',
                            fontSize: '16px',
                            fontWeight: '600',
                            padding: '10px 25px',
                            border: '2px solid #FF6B6B',
                            borderRadius: '50px',
                            transition: 'all 0.3s'
                        }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#FF6B6B';
                                e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'transparent';
                                e.target.style.color = '#FF6B6B';
                            }}>
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;