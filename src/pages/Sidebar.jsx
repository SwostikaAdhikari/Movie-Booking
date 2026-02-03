import React from 'react';

function Sidebar() {
    return (
        <div style={{ width: '250px', background: '#1E1E1E', height: '100vh', padding: '20px' }}>
            <h3 style={{ color: '#FF6B6B' }}>Sidebar</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '15px' }}><a href="/" style={{ color: '#aaa' }}>Home</a></li>
                <li style={{ marginBottom: '15px' }}><a href="/movies" style={{ color: '#aaa' }}>Movies</a></li>
                <li style={{ marginBottom: '15px' }}><a href="/dashboard" style={{ color: '#aaa' }}>Dashboard</a></li>
            </ul>
        </div>
    );
}

export default Sidebar;