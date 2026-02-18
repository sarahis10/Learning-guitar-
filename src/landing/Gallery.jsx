import React from "react";
import image1 from "../assets/Image 1.jpg";
import image2 from "../assets/image 2.jpg";
import image3 from "../assets/image 3.jpg";
import image4 from "../assets/image 4.jpg";

const images = [image1, image2, image3, image4];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-15">
      <h1 className="mb-10 text-center text-3xl font-bold text-gray-800">
        Photo Gallery
      </h1>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-md transition-shadow duration-300 hover:shadow-xl"
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="h-64 w-60 object-c transition-transform duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;