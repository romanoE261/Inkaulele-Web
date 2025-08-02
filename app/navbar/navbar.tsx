'use client';
import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-red-700 to-yellow-500 p-4 w-full">
      <ul className="flex justify-end space-x-4">
        <li>
          <a href="#home" className="text-white hover:text-gray-300">
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="text-white hover:text-gray-300">
            About
          </a>
        </li>
        <li>
            <a href="#services" className="text-white hover:text-gray-300">
                Services 
            </a>
        </li>
        <li>
        <a href="#gallery" className="text-white hover:text-gray-300">
            Gallery
          </a>
        </li>
        <li>
          <a href="#contact" className="text-white hover:text-gray-300">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;