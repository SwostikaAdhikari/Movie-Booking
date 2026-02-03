function SeatMap() {
    const rows = ['A', 'B', 'C', 'D', 'E'];

    return (
        <div style={{
            background: '#1E1E1E',
            padding: '30px',
            borderRadius: '10px',
            textAlign: 'center'
        }}>
            <h3 style={{ color: '#fff', marginBottom: '30px' }}>Select Your Seats</h3>
            <div style={{ marginBottom: '20px' }}>
                <div style={{
                    background: '#333',
                    width: '60%',
                    margin: '0 auto 30px',
                    padding: '10px',
                    borderRadius: '5px',
                    color: '#aaa'
                }}>
                    SCREEN
                </div>

                {rows.map(row => (
                    <div key={row} style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '10px',
                        marginBottom: '15px'
                    }}>
                        <span style={{ color: '#fff', width: '20px', marginRight: '10px' }}>{row}</span>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(seat => (
                            <button
                                key={seat}
                                style={{
                                    width: '35px',
                                    height: '35px',
                                    borderRadius: '5px',
                                    background: Math.random() > 0.3 ? '#2E7D32' : '#757575',
                                    border: 'none',
                                    color: '#fff',
                                    cursor: 'pointer'
                                }}
                            >
                                {seat}
                            </button>
                        ))}
                    </div>
                ))}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginTop: '20px',
                fontSize: '14px',
                color: '#aaa'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '15px', height: '15px', background: '#2E7D32', borderRadius: '3px' }}></div>
                    <span>Available</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '15px', height: '15px', background: '#757575', borderRadius: '3px' }}></div>
                    <span>Booked</span>
                </div>
            </div>
        </div>
    );
}

export default SeatMap;