import React from 'react';

function LogoutConfirmationModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div style={{
                background: '#1E1E1E',
                padding: '40px',
                borderRadius: '15px',
                width: '400px',
                maxWidth: '90%',
                border: '1px solid #333',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
                <div style={{
                    fontSize: '48px',
                    textAlign: 'center',
                    marginBottom: '20px',
                    color: '#FF6B6B'
                }}>
                    ⚠️
                </div>
                <h2 style={{
                    textAlign: 'center',
                    color: '#fff',
                    marginBottom: '15px'
                }}>
                    Confirm Logout
                </h2>
                <p style={{
                    textAlign: 'center',
                    color: '#aaa',
                    marginBottom: '30px'
                }}>
                    Are you sure you want to logout from Cinebook?
                </p>
                <div style={{
                    display: 'flex',
                    gap: '15px',
                    justifyContent: 'center'
                }}>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'transparent',
                            border: '1px solid #666',
                            color: '#aaa',
                            padding: '12px 30px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            flex: 1,
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#333';
                            e.target.style.color = '#fff';
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        style={{
                            background: '#FF6B6B',
                            border: 'none',
                            color: '#fff',
                            padding: '12px 30px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            flex: 1,
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => e.target.style.background = '#ff5252'}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LogoutConfirmationModal;