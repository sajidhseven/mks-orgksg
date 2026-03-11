import React, { useState, useMemo } from 'react';
import './Gallery.css';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const dummyImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1605379399642-870262d3d051', event: 'Navratri', year: '2023', title: 'Garba Night' },
    { id: 2, src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87', event: 'Holi', year: '2024', title: 'Color Celebration' },
    { id: 3, src: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40', event: 'Diwali', year: '2023', title: 'Festival of Lights' },
    { id: 4, src: 'https://images.unsplash.com/photo-1593113630400-ea4288922497', event: 'Ugadi', year: '2024', title: 'New Year' },
    { id: 5, src: 'Our-Story1.png', event: 'Independence Day', year: '2023', title: 'Flag Hoisting' },
    { id: 6, src: 'Our-Story2.png', event: 'Navratri', year: '2024', title: 'Dandiya Event' },
    { id: 7, src: 'Our-Story3.png', event: 'Diwali', year: '2024', title: 'Community Dinner' },
    { id: 8, src: 'Our-Story4.png', event: 'Holi', year: '2023', title: 'Community Celebration' },
    { id: 9, src: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e', event: 'Ugadi', year: '2023', title: 'Cultural Dance' },
    { id: 10, src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205', event: 'Independence Day', year: '2024', title: 'Kids Performance' },
];

const Gallery = () => {
    const [activeEvent, setActiveEvent] = useState('All');
    const [activeYear, setActiveYear] = useState('All');
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const events = ['All', ...new Set(dummyImages.map(img => img.event))];
    const years = ['All', ...new Set(dummyImages.map(img => img.year))].sort((a, b) => b - a);

    const filteredImages = useMemo(() => {
        return dummyImages.filter(img => {
            const matchEvent = activeEvent === 'All' || img.event === activeEvent;
            const matchYear = activeYear === 'All' || img.year === activeYear;
            return matchEvent && matchYear;
        });
    }, [activeEvent, activeYear]);

    const openLightbox = (index) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);

    const showPrev = (e) => {
        e.stopPropagation();
        setLightboxIndex(prev => (prev === 0 ? filteredImages.length - 1 : prev - 1));
    };

    const showNext = (e) => {
        e.stopPropagation();
        setLightboxIndex(prev => (prev === filteredImages.length - 1 ? 0 : prev + 1));
    };

    // const handleBulkUpload = () => {
    //     alert("Bulk upload feature will be implemented later with the backend.");
    // };

    return (
        <div className="gallery-page-container">
            <h1 className="gallery-page-title">Photo Gallery</h1>

            <div className="gallery-controls">
                <div className="gallery-filters">
                    {events.map(event => (
                        <button
                            key={event}
                            className={activeEvent === event ? 'active' : ''}
                            onClick={() => setActiveEvent(event)}
                        >
                            {event}
                        </button>
                    ))}

                    <select
                        value={activeYear}
                        onChange={(e) => setActiveYear(e.target.value)}
                        className="year-filter"
                    >
                        {years.map(year => (
                            <option key={year} value={year}>{year === 'All' ? 'All Years' : year}</option>
                        ))}
                    </select>
                </div>

                {/* <button className="admin-upload-btn" onClick={handleBulkUpload}>
                    <FaUpload /> Bulk Upload Option (Admin)
                </button> */}
            </div>

            <div className="masonry-grid">
                {filteredImages.length > 0 ? (
                    filteredImages.map((img, index) => (
                        <div key={img.id} className="masonry-item" onClick={() => openLightbox(index)}>
                            <img src={img.src} alt={img.title} loading="lazy" />
                            <div className="masonry-overlay">
                                <h4>{img.title}</h4>
                                <p>{img.event} • {img.year}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>No images found for the selected filters.</p>
                )}
            </div>

            {lightboxIndex !== null && (
                <div className="lightbox-overlay" onClick={closeLightbox}>
                    <div className="lightbox-content" onClick={e => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={closeLightbox}><FaTimes /></button>
                        <button className="lightbox-nav prev" onClick={showPrev}><FaChevronLeft /></button>
                        <img src={filteredImages[lightboxIndex].src} alt={filteredImages[lightboxIndex].title} />
                        <button className="lightbox-nav next" onClick={showNext}><FaChevronRight /></button>
                        <div className="lightbox-caption">
                            {filteredImages[lightboxIndex].title} - {filteredImages[lightboxIndex].event} {filteredImages[lightboxIndex].year}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;