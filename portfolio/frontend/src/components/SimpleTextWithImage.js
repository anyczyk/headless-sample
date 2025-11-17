import React from 'react';

const SimpleTextWithImage = ({ text, imageUrl, imageAlt }) => {
  return (
    <div className="simple-text-with-image">
      <p>{text}</p>
      <img src={imageUrl} alt={imageAlt} />
    </div>
  );
};

export default SimpleTextWithImage;
