import React from 'react';

const SimpleGallery = ({ images }) => {
  return (
    <div className="simple-gallery">
      {images.map((image) => (
        <img key={image.id} src={image.url} alt={image.alt} />
      ))}
    </div>
  );
};

export default SimpleGallery;
