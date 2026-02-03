import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        // Simple validation
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        // Mock login - in real app, this would be Firebase authentication
        const userData = {
            name: 'John Doe',
            email: email,
            id: '12345'
        };

        // For demo: admin@cinebook.com is admin, others are users
        const role = email === 'admin@cinebook.com' ? 'admin' : 'user';

        // Simulate API call
        setTimeout(() => {
            login(userData, 'mock-jwt-token', role);
            navigate('/');
        }, 500);
    };

    return (
        <div style={{
            maxWidth: '400px',
            margin: '100px auto',
            background: '#1E1E1E',
            padding: '40px',
            borderRadius: '15px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
            <h1 style={{
                color: '#FF6B6B',
                textAlign: 'center',
                marginBottom: '30px',
                fontSize: '32px'
            }}>
                🔑 Login
            </h1>

            {error && (
                <div style={{
                    background: 'rgba(255,107,107,0.1)',
                    color: '#FF6B6B',
                    padding: '10px',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{
                        display: 'block',
                        color: '#aaa',
                        marginBottom: '8px',
                        fontSize: '14px'
                    }}>
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 15px',
                            background: '#333',
                            border: '1px solid #444',
                            borderRadius: '8px',
                            color: '#fff',
                            fontSize: '16px',
                            outline: 'none',
                            transition: 'border 0.3s'
                        }}
                        onFocus={(e) => e.target.style.border = '1px solid #FF6B6B'}
                        onBlur={(e) => e.target.style.border = '1px solid #444'}
                    />
                </div>

                <div style={{ marginBottom: '30px' }}>
                    <label style={{
                        display: 'block',
                        color: '#aaa',
                        marginBottom: '8px',
                        fontSize: '14px'
                    }}>
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 15px',
                            background: '#333',
                            border: '1px solid #444',
                            borderRadius: '8px',
                            color: '#fff',
                            fontSize: '16px',
                            outline: 'none',
                            transition: 'border 0.3s'
                        }}
                        onFocus={(e) => e.target.style.border = '1px solid #FF6B6B'}
                        onBlur={(e) => e.target.style.border = '1px solid #444'}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '15px',
                        background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                    onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                    Login
                </button>
            </form>

            <div style={{
                textAlign: 'center',
                marginTop: '25px',
                color: '#666',
                fontSize: '14px'
            }}>
                Don't have an account?{' '}
                <button
                    onClick={() => navigate('/register')}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: '#4ECDC4',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                    }}
                >
                    Sign up
                </button>
            </div>

            {/* Demo credentials */}
            <div style={{
                marginTop: '30px',
                padding: '15px',
                background: 'rgba(0,0,0,0.2)',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#888'
            }}>
                <strong>Demo credentials:</strong><br />
                • Admin: admin@cinebook.com / any password<br />
                • User: user@example.com / any password
            </div>
        </div>
    );
}

export default Login;