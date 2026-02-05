// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    const [showGenres, setShowGenres] = useState(false);

    const genres = [
        "Action", "Comedy", "Drama", "Horror",
        "Sci-Fi", "Romance", "Thriller", "Animation"
    ];

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px 7.5%',
            background: '#121212',
            color: 'white',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
        }}>
            {/* Logo */}
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#FF6B6B', cursor: 'pointer' }}>
                🎬 Cinebook
            </div>

            {/* Menu Links */}
            <ul style={{
                display: 'flex',
                gap: '25px',
                listStyle: 'none',
                alignItems: 'center',
                margin: 0,
                padding: 0
            }}>
                <li>
                    <Link to="/movies" style={{ textDecoration: 'none', color: 'white', fontWeight: 500, fontSize: '16px' }}>
                        Movies
                    </Link>
                </li>

                <li style={{ position: 'relative' }}>
                    <button
                        onClick={() => setShowGenres(!showGenres)}
                        style={{
                            background: 'transparent',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 500,
                            fontSize: '16px'
                        }}
                    >
                        Category ▾
                    </button>

                    {showGenres && (
                        <div style={{
                            position: 'absolute',
                            top: '30px',
                            left: 0,
                            background: '#222',
                            borderRadius: '12px',
                            padding: '10px 0',
                            width: '180px',
                            boxShadow: '0 8px 16px rgba(0,0,0,0.4)',
                            border: '1px solid #333'
                        }}>
                            {genres.map(genre => (
                                <div key={genre} style={{
                                    padding: '10px 20px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    transition: '0.2s'
                                }}
                                    onMouseEnter={(e) => e.target.style.background = '#FF6B6B'}
                                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                                >
                                    {genre}
                                </div>
                            ))}
                        </div>
                    )}
                </li>

                <li>
                    <Link to="/genre" style={{ textDecoration: 'none', color: 'white', fontWeight: 500, fontSize: '16px' }}>
                        Genre
                    </Link>
                </li>

                <li>
                    <Link to="/contact" style={{ textDecoration: 'none', color: 'white', fontWeight: 500, fontSize: '16px' }}>
                        Contact
                    </Link>
                </li>

                <li>
                    <Link to="/login" style={{ textDecoration: 'none', color: 'white', fontWeight: 500, fontSize: '16px' }}>
                        Login
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
