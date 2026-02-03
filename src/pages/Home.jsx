// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import MovieCard from '../components/MovieCard';

function Home() {
    const [movies, setMovies] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollRef = useRef(null);

    // Carousel images
    const carouselImages = [
        "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=1600&q=80",
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&q=80",
        "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=1600&q=80"
    ];

    useEffect(() => {
        // Fetch movies from API
        fetch('https://api.themoviedb.org/3/discover/movie?api_key=80d491707d8cf7b38aa19c7ccab0952f')
            .then(res => res.json())
            .then(data => setMovies(data.results.slice(0, 10)))
            .catch(() => setMovies([]));

        // Auto slide carousel every 5 seconds
        const carouselInterval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % carouselImages.length);
        }, 5000);

        // Auto slide movies every 3 seconds
        const movieInterval = setInterval(() => {
            if (scrollRef.current) {
                const scrollAmount = 300;
                const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;

                if (scrollRef.current.scrollLeft + scrollRef.current.clientWidth >= maxScroll - 10) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                }
            }
        }, 3000);

        return () => {
            clearInterval(carouselInterval);
            clearInterval(movieInterval);
        };
    }, []);

    const nextSlide = () => {
        setCurrentSlide(prev => (prev + 1) % carouselImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide(prev => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <div style={{ maxWidth: '85%', margin: '0 auto' }}>
            {/* Welcome to Cinebook Carousel */}
            <div style={{
                position: 'relative',
                height: '500px',
                borderRadius: '20px',
                overflow: 'hidden',
                marginBottom: '60px',
                marginTop: '20px'
            }}>
                <img
                    src={carouselImages[currentSlide]}
                    alt="Cinema"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                    padding: '60px',
                    color: 'white'
                }}>
                    <h1 style={{
                        fontSize: '56px',
                        fontWeight: '800',
                        marginBottom: '15px',
                        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Welcome to Cinebook
                    </h1>
                    <p style={{
                        fontSize: '20px',
                        color: 'rgba(255,255,255,0.9)',
                        marginBottom: '40px',
                        maxWidth: '600px'
                    }}>
                        Book movies instantly. Experience cinema like never before.
                    </p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <button style={{
                            background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
                            color: 'white',
                            border: 'none',
                            padding: '18px 45px',
                            borderRadius: '50px',
                            fontSize: '18px',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}>
                            🎟️ Book Now
                        </button>
                        <button style={{
                            background: 'rgba(255,255,255,0.15)',
                            color: 'white',
                            border: '2px solid rgba(255,255,255,0.5)',
                            padding: '18px 45px',
                            borderRadius: '50px',
                            fontSize: '18px',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}>
                            📍 Set Location
                        </button>
                    </div>
                </div>

                {/* Carousel Left Button */}
                <button
                    onClick={prevSlide}
                    style={{
                        position: 'absolute',
                        left: '25px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'rgba(0,0,0,0.6)',
                        color: 'white',
                        border: 'none',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        fontSize: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    ←
                </button>

                {/* Carousel Right Button */}
                <button
                    onClick={nextSlide}
                    style={{
                        position: 'absolute',
                        right: '25px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'rgba(0,0,0,0.6)',
                        color: 'white',
                        border: 'none',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        fontSize: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    →
                </button>

                {/* Carousel Indicators */}
                <div style={{
                    position: 'absolute',
                    bottom: '30px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '10px'
                }}>
                    {carouselImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                border: 'none',
                                background: index === currentSlide ? '#FF6B6B' : 'rgba(255,255,255,0.5)',
                                cursor: 'pointer'
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Popular Movies Section */}
            <div style={{ marginBottom: '80px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '40px'
                }}>
                    <h2 style={{
                        color: '#fff',
                        fontSize: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px'
                    }}>
                        <span style={{
                            color: '#FF6B6B',
                            fontSize: '40px'
                        }}>
                            🎬
                        </span>
                        Popular Movies
                    </h2>

                    {/* Slide Buttons */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={scrollLeft}
                            style={{
                                background: '#FF6B6B',
                                color: 'white',
                                border: 'none',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                cursor: 'pointer',
                                fontSize: '18px'
                            }}
                        >
                            ←
                        </button>
                        <button
                            onClick={scrollRight}
                            style={{
                                background: '#FF6B6B',
                                color: 'white',
                                border: 'none',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                cursor: 'pointer',
                                fontSize: '18px'
                            }}
                        >
                            →
                        </button>
                    </div>
                </div>

                {/* Movies Container */}
                <div
                    ref={scrollRef}
                    style={{
                        display: 'flex',
                        gap: '30px',
                        overflowX: 'auto',
                        padding: '20px 10px',
                        scrollbarWidth: 'none'
                    }}
                >
                    {movies.length > 0 ? (
                        movies.map(movie => (
                            <div key={movie.id} style={{ minWidth: '300px', flex: '0 0 auto' }}>
                                <MovieCard movie={movie} />
                            </div>
                        ))
                    ) : (
                        <p style={{ color: '#aaa', textAlign: 'center', width: '100%' }}>Loading movies...</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;