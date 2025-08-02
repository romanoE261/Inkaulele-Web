import React from 'react'

const contact = () => {
  return (
    <div className="p-8 rounded-lg bg-gradient-to-r from-red-700 to-yellow-500 flex flex-col items-center">
      <h2 className="text-4xl text-white font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-white text-center">
        We would love to hear from you! Whether you have questions about our services, want to book a tour, or just want to learn more about our cultural village, feel free to reach out.
      </p>
      <p className="text-white text-center mt-4">
      Email: <a href="mailto:inkaulelevillage@gmail.com" className="underline hover:text-yellow-300">inkaulelevillage@gmail.com</a>
      </p>
        <p className="text-white text-center mt-2">
        Phone: <a href="tel:+254 722 987697" className="underline hover:text-yellow-300">+254 722 987697</a>
      </p>
      <p className="text-white text-center mt-2">
        Address:Inkaulele Sidan Cultural Village,Ongata Rongai,Tuala, Empakasi , Kenya
      </p>
      <p className="text-white text-center mt-4">
        We look forward to connecting with you!
      </p>
    </div>
    
  )
}

export default contact