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
        Phone: <a href="tel:+254 722 987697" className="underline hover:text-yellow-300">0791903176, 0748960783, 0711188202</a>
      </p>
      <p className="text-white text-center mt-2">
        Instagram: <a href="https://www.instagram.com/emanyatta_nalepo_cultural_village/" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-300">@emanyatta_nalepo</a>
      </p>
      <p className="text-white text-center mt-2">
        Address: Emanyatta Nalepo Cultural Village, Ongata Rongai, Tuala, Kitengela glass road, Kenya
      </p>
      <p className="text-white text-center mt-4">
        We look forward to connecting with you!
      </p>

      <div className="mt-6 w-full max-w-3xl overflow-hidden rounded-lg shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!4v1784893811433!6m8!1m7!1sRTFnl3LT3DavrKywN33CaA!2m2!1d-1.391947681063594!2d36.82194954917575!3f50.51021!4f0!5f0.7820865974627469"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-[300px] sm:h-[400px]"
        />
      </div>
    </div>
    
  )
}

export default contact