// src/components/Navbar.jsx
import React, { useState } from 'react';

function Navbar() {
    const [search, setSearch] = useState("");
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

            {/* Center Section: Search & Categories */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 0.8, justifyContent: 'center' }}>

                {/* Categories Dropdown */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setShowGenres(!showGenres)}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            color: 'white',
                            border: '1px solid rgba(255,255,255,0.2)',
                            padding: '10px 15px',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '14px'
                        }}
                    >
                        📂 Categories ▾
                    </button>

                    {showGenres && (
                        <div style={{
                            position: 'absolute',
                            top: '45px',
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
                </div>

                {/* Search Bar */}
                <div style={{ position: 'relative', width: '60%' }}>
                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '10px 20px',
                            borderRadius: '25px',
                            border: 'none',
                            outline: 'none',
                            background: '#2a2a2a',
                            color: 'white',
                            fontSize: '14px'
                        }}
                    />
                    <button style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                        🔍
                    </button>
                </div>
            </div>

            {/* Right Side Icons */}
            <div style={{ display: 'flex', gap: '25px', fontSize: '20px', alignItems: 'center' }}>
                <span title="Home" style={{ cursor: 'pointer', opacity: 0.8 }}>🏠</span>
                <span title="My Movies" style={{ cursor: 'pointer', opacity: 0.8 }}>🍿</span>
                <span title="Notifications" style={{ cursor: 'pointer', opacity: 0.8 }}>🔔</span>
            </div>
        </nav>
    );
}

export default Navbar;