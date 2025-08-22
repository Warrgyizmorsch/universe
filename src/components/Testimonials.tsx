import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Beverly Hills, CA",
      rating: 5,
      text: "Universe Landscaping transformed our backyard into an absolute paradise! The attention to detail and professionalism was outstanding. Our pool area and garden design exceeded all expectations.",
      project: "Pool & Garden Design",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      location: "Santa Monica, CA",
      rating: 5,
      text: "From concept to completion, the team was incredible. They listened to our vision and brought it to life with their expertise. The hardscaping work is flawless and has increased our home value significantly.",
      project: "Complete Hardscaping",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      location: "West Hollywood, CA",
      rating: 5,
      text: "The AI visualization tool was amazing! Being able to see different design options before construction began gave us so much confidence. The final result was even better than the renderings.",
      project: "Modern Garden Design",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "David Thompson",
      location: "Los Angeles, CA",
      rating: 5,
      text: "Outstanding service from start to finish. The team was punctual, professional, and went above and beyond. Our commercial property looks amazing and our tenants love the new landscape design.",
      project: "Commercial Landscaping",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Lisa Park",
      location: "Malibu, CA",
      rating: 5,
      text: "I couldn't be happier with the results! The maintenance package has kept our landscape looking perfect year-round. It's wonderful to have such reliable and skilled professionals taking care of our property.",
      project: "Landscape Maintenance",
      image: "https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Clients
            <span className="block text-green-400">Are Saying</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say 
            about their experience with Universe Landscaping.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="flex items-center mb-6">
              <Quote className="h-12 w-12 text-green-400 mr-4" />
              <div className="flex space-x-1">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            
            <blockquote className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
              "{testimonials[currentTestimonial].text}"
            </blockquote>
            
            <div className="flex items-center">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full mr-4 object-cover"
              />
              <div>
                <div className="text-lg font-semibold text-white">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-gray-400">
                  {testimonials[currentTestimonial].location}
                </div>
                <div className="text-green-400 text-sm">
                  {testimonials[currentTestimonial].project}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-green-600 hover:bg-green-700 p-3 rounded-full transition-colors duration-200"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-green-600 hover:bg-green-700 p-3 rounded-full transition-colors duration-200"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentTestimonial ? 'bg-green-400' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid md:grid-cols-4 gap-8 text-center">
          <div className="border-l-4 border-green-400 pl-6">
            <div className="text-4xl font-bold text-green-400 mb-2">4.9/5</div>
            <div className="text-gray-300">Average Rating</div>
          </div>
          <div className="border-l-4 border-blue-400 pl-6">
            <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
            <div className="text-gray-300">Happy Clients</div>
          </div>
          <div className="border-l-4 border-purple-400 pl-6">
            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
            <div className="text-gray-300">Satisfaction Rate</div>
          </div>
          <div className="border-l-4 border-yellow-400 pl-6">
            <div className="text-4xl font-bold text-yellow-400 mb-2">15+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
        </div>

        {/* Review Platforms */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Find us on these platforms:</p>
          <div className="md:flex justify-center md:space-x-8">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">⭐</div>
              <span className="text-gray-300">Google Reviews</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-2xl">👍</div>
              <span className="text-gray-300">Facebook</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🏠</div>
              <span className="text-gray-300">Houzz</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-2xl">⭐</div>
              <span className="text-gray-300">Yelp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;