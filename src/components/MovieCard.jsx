// src/components/MovieCard.jsx - CLEAN VERSION
import React from 'react';

function MovieCard({ movie }) {
    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80';

    return (
        <div style={{
            background: '#1E1E1E',
            borderRadius: '15px',
            overflow: 'hidden',
            width: '300px',
            border: '1px solid #333',
            transition: 'transform 0.3s'
        }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>

            {/* Movie Image */}
            <div style={{
                height: '250px',
                background: `url(${imageUrl}) center/cover`
            }}>
                {/* Rating Badge */}
                <div style={{
                    background: 'rgba(0,0,0,0.7)',
                    color: '#FFD700',
                    padding: '5px 10px',
                    position: 'absolute',
                    margin: '10px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                   
                </div>
            </div>

            {/* Movie Info */}
            <div style={{ padding: '20px' }}>
                <h3 style={{
                    color: '#fff',
                    margin: '0 0 10px 0',
                    fontSize: '20px',
                    minHeight: '60px'
                }}>
                    {movie.title}
                </h3>

                {/* Genres */}
                <p style={{
                    color: '#aaa',
                    fontSize: '14px',
                    marginBottom: '20px',
                    minHeight: '40px'
                }}>
                    {movie.genre_ids?.slice(0, 2).map(id => {
                        const genres = {
                            28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
                            80: 'Crime', 18: 'Drama', 10751: 'Family', 14: 'Fantasy',
                            27: 'Horror', 10749: 'Romance', 878: 'Sci-Fi', 53: 'Thriller'
                        };
                        return genres[id] || '';
                    }).filter(Boolean).join(' • ')}
                </p>

                {/* Book Now Button */}
                <button style={{
                    background: '#FF6B6B',
                    color: 'white',
                    border: 'none',
                    padding: '12px',
                    borderRadius: '8px',
                    width: '100%',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                }}>
                    Book Now
                </button>
            </div>
        </div>
    );
}

export default MovieCard;