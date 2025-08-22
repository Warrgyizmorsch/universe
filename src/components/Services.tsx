import React, { useState } from 'react';
import { 
  Hammer, 
  Waves, 
  Scissors, 
  Mountain, 
  Home, 
  Lightbulb, 
  PenTool, 
  Truck, 
  Snowflake,
  ArrowRight 
} from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: <Hammer className="h-8 w-8" />,
      title: "Hardscaping",
      description: "Transform your outdoor space with durable and beautiful hardscape elements.",
      details: "Custom patios, walkways, retaining walls, driveways, and outdoor kitchens. We use premium materials including natural stone, pavers, and concrete to create lasting structures that enhance your property's value and functionality.",
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Waves className="h-8 w-8" />,
      title: "Pools & Ponds",
      description: "Create stunning water features that become the centerpiece of your landscape.",
      details: "Custom swimming pools, natural ponds, water gardens, fountains, and waterfalls. Our aquatic specialists design and build water features that blend seamlessly with your landscape while providing years of enjoyment.",
      image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Scissors className="h-8 w-8" />,
      title: "Maintenance",
      description: "Keep your landscape looking its best year-round with our comprehensive maintenance.",
      details: "Weekly lawn care, pruning, fertilization, pest control, irrigation management, and seasonal cleanups. Our maintenance programs are tailored to your specific landscape needs and budget requirements.",
      image: "https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Mountain className="h-8 w-8" />,
      title: "Interlock & Stonework",
      description: "Precision stonework and interlocking pavers for lasting beauty and durability.",
      details: "Interlocking driveways, pathways, pool decks, and decorative stonework. We specialize in both traditional and contemporary designs using premium materials that withstand the test of time.",
      image: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Decks & Railings",
      description: "Custom-built decks and railings that extend your living space outdoors.",
      details: "Composite and wood decking, custom railings, pergolas, and outdoor structures. We create functional outdoor living spaces perfect for entertaining and relaxation.",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Lightscaping",
      description: "Illuminate your landscape with professional outdoor lighting design.",
      details: "LED pathway lighting, accent lighting, security lighting, and architectural illumination. Our lighting designs enhance safety, security, and ambiance while highlighting your landscape's best features.",
      image: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <PenTool className="h-8 w-8" />,
      title: "Design & Planning",
      description: "Professional landscape design services from concept to completion.",
      details: "3D design renderings, planting plans, irrigation design, and project management. Our certified landscape designers work closely with you to create spaces that reflect your style and meet your needs.",
      image: "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Excavation",
      description: "Professional excavation services for all your landscaping projects.",
      details: "Site preparation, grading, drainage solutions, and utility installation. Our experienced operators handle projects of all sizes with precision and efficiency.",
      image: "https://images.pexels.com/photos/1078884/pexels-photo-1078884.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Snowflake className="h-8 w-8" />,
      title: "Snow Removal",
      description: "Reliable snow removal services to keep your property accessible all winter.",
      details: "Residential and commercial snow plowing, salting, and ice management. 24/7 emergency service ensures your driveways and walkways stay clear throughout the winter season.",
      image: "https://images.pexels.com/photos/1626481/pexels-photo-1626481.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    }
  ];

  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Complete Landscaping
            <span className="block text-green-600">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From initial design to ongoing maintenance, we offer comprehensive landscaping services 
            to transform and maintain your outdoor spaces throughout every season.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Service List */}
          <div className="lg:col-span-1 space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeService === index
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-white text-gray-800 hover:bg-green-50 hover:shadow-md'
                }`}
                onClick={() => setActiveService(index)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`${activeService === index ? 'text-white' : 'text-green-600'}`}>
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className={`text-sm ${activeService === index ? 'text-green-100' : 'text-gray-600'}`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={services[activeService].image}
                alt={services[activeService].title}
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    {services[activeService].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {services[activeService].title}
                  </h3>
                </div>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {services[activeService].details}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={scrollToQuote}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Get Quote for This Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200">
                    View Portfolio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Packages */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Flexible Service Packages</h3>
            <p className="text-lg text-gray-600">Choose the perfect package for your needs and budget</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Essential</h4>
                <p className="text-gray-600">Perfect for basic maintenance</p>
                <div className="text-4xl font-bold text-green-600 mt-4">$299<span className="text-lg text-gray-500">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Weekly lawn care</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Basic trimming & pruning</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Seasonal cleanup</span>
                </li>
              </ul>
              <button className="w-full bg-gray-100 hover:bg-green-600 hover:text-white text-gray-800 py-3 rounded-full font-semibold transition-colors duration-200">
                Choose Essential
              </button>
            </div>

            <div className="bg-green-600 text-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold mb-2">Professional</h4>
                <p className="text-green-100">Complete care solution</p>
                <div className="text-4xl font-bold mt-4">$599<span className="text-lg text-green-200">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Everything in Essential</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Fertilization program</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Pest control</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Irrigation maintenance</span>
                </li>
              </ul>
              <button className="w-full bg-white text-green-600 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors duration-200">
                Choose Professional
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Premium</h4>
                <p className="text-gray-600">Full-service luxury care</p>
                <div className="text-4xl font-bold text-green-600 mt-4">$999<span className="text-lg text-gray-500">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Everything in Professional</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Monthly design updates</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Priority emergency service</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Annual hardscape maintenance</span>
                </li>
              </ul>
              <button className="w-full bg-gray-100 hover:bg-green-600 hover:text-white text-gray-800 py-3 rounded-full font-semibold transition-colors duration-200">
                Choose Premium
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;