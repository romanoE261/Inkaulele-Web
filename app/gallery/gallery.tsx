'use client';
import React, { useState } from 'react';
import Image from 'next/image';
const IMAGE_DIMENSIONS = { width: 1200, height: 800 };
const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const openModal = (image: string) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="p-8 rounded-lg bg-white flex flex-col items-center">
      <h2 className="text-4xl text-gray-800 font-bold mb-4 text-center">Gallery</h2>
      <p className="mt-4 text-gray-700 text-center">
        Each image tells a story of our community history and the beauty of our way of life. We invite you to immerse yourself in the visual journey of Emanyatta Nalepo Cultural Village.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {['/m2.jpg', '/m3.jpg', '/m4.jpg', '/m5.jpg', '/m6.jpg', '/m7.jpg'].map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`Cultural Event ${index + 1}`}
            width={IMAGE_DIMENSIONS.width}
            height={IMAGE_DIMENSIONS.height}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer"
            onClick={() => openModal(image)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
          onClick={closeModal}
        >
          <div className="relative">
            <Image
              src={selectedImage}
              alt="Selected"
              width={IMAGE_DIMENSIONS.width}
              height={IMAGE_DIMENSIONS.height}
              className="max-w-full max-h-screen rounded-lg"
            />
            <button
              className="absolute top-4 right-4 text-white text-2xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;