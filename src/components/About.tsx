import React from 'react';
import { Users, Target, Heart, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Precision & Quality",
      description: "Every project is executed with meticulous attention to detail and the highest quality standards."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Customer First",
      description: "We prioritize your vision and satisfaction, ensuring every project exceeds expectations."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Environmental Care",
      description: "Sustainable practices and eco-friendly solutions are at the heart of everything we do."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Innovation",
      description: "We stay ahead with the latest techniques, tools, and technologies in landscaping."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Crafting Beautiful
              <span className="block text-green-600">Outdoor Spaces</span>
              <span className="block">Since 2008</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Universe Landscaping has been transforming outdoor spaces across the region for over 15 years. 
              What started as a passion project has grown into a full-service landscaping company that combines 
              traditional craftsmanship with cutting-edge technology.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of certified professionals brings decades of combined experience to every project, 
              from intimate residential gardens to large commercial developments. We believe that every 
              outdoor space has the potential to become something extraordinary.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-green-100 px-4 py-2 rounded-full">
                <span className="text-green-800 font-semibold">Licensed & Insured</span>
              </div>
              <div className="bg-blue-100 px-4 py-2 rounded-full">
                <span className="text-blue-800 font-semibold">Award Winning</span>
              </div>
              <div className="bg-purple-100 px-4 py-2 rounded-full">
                <span className="text-purple-800 font-semibold">Eco-Friendly</span>
              </div>
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200">
              Learn More About Our Process
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Our landscaping team at work"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-green-600 text-white p-6 rounded-2xl shadow-xl z-20">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;