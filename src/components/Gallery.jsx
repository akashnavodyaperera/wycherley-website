import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800", title: "Modern Facilities" },
    { url: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800", title: "Science Laboratory" },
    { url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", title: "Library" },
    { url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800", title: "Sports Activities" },
    { url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800", title: "Classrooms" },
    { url: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800", title: "Students Learning" }
  ];

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Campus Life</span>
          <h2>Our Facilities & Campus</h2>
          <p>Take a glimpse into our world-class facilities and vibrant campus life</p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div
              key={index}
              className="gallery-item"
              onClick={() => openLightbox(image)}
            >
              <img src={image.url} alt={image.title} />
              <div className="gallery-overlay">
                <h4>{image.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <FaTimes />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
