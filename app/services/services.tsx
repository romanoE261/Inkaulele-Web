import React from 'react';

const services = () => {
  const serviceList = [
    { title: 'Guided Cultural Tours', description: 'Explore the village with expert guides.' },
    { title: 'Cultural Performances', description: 'Join traditional Maasai warriors and women in their ceremonial dances, learning the rhythms and movements passed down through generations.' },
    { title: 'Village Life', description: 'Experience daily life in a traditional Maasai boma, understanding the customs, social structure, and values of the community.' },
    { title: 'Oral History', description: 'Listen to captivating stories and legends from Maasai elders, preserving the rich oral tradition of this ancient culture.' },
  ];

  return (
    <div className="p-8 rounded-lg bg-white flex flex-col items-center">
      <h2 className="text-4xl text-red-700 font-bold mb-4 text-center">Our Services</h2>
      <p className="text-red-600 text-center">
        At Emanyatta Nalepo Cultural Village, we offer a range of services that celebrate and promote our rich cultural heritage. From guided tours to traditional craft workshops, we invite you to experience the essence of our community.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {serviceList.map((service, index) => (
          <div
            key={index}
            className="p-4 bg-red-50 rounded-lg shadow-md flex flex-col items-center text-center"
          >
            <h3 className="text-xl font-bold text-red-700 mb-2">{service.title}</h3>
            <p className="text-red-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default services;