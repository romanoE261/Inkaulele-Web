import React from 'react';

const Hero = () => {
  return (
    <div
      className="hero bg-gradient-to-r from-red-700 to-yellow-500 text-white p-8 rounded-lg shadow-lg h-screen w-full"
      style={{
        backgroundImage: "url('/img 1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className=" p-8 rounded-lg h-full flex flex-col justify-center items-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Inkaulele Sidan Cultural Village</h1>
        <p className="text-lg mb-6">
          Experience the rich heritage and vibrant culture of our community.
        </p>
        
      </div>
    </div>
  );
};

export default Hero;