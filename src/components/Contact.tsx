import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-1 sm:px-2 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
            <span className="block text-green-600">With Our Team</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to start your landscaping project? We'd love to hear from you. 
            Reach out through any of the channels below and let's make your outdoor dreams come true.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-green-50 rounded-2xl py-8 px-2 md:p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-3 rounded-full">
                    <MapPin className="md:h-6 md:w-6 h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Our Location</h4>
                    <p className="text-gray-600">
                      123 Garden Lane<br />
                      Green Valley, CA 90210<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-3 rounded-full">
                    <Phone className="md:h-6 md:w-6 h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Phone Numbers</h4>
                    <p className="text-gray-600">
                      Main: <a href="tel:+15551234567" className="hover:text-green-600">+1 (555) 123-4567</a><br />
                      Emergency: <a href="tel:+15559876543" className="hover:text-green-600">+1 (555) 987-6543</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-3 rounded-full">
                    <Mail className="md:h-6 md:w-6 h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Email Addresses</h4>
                    <p className="text-gray-600">
                      General: <a href="mailto:info@universelandscaping.com" className="hover:text-green-600">info@universelandscaping.com</a><br />
                      Quotes: <a href="mailto:quotes@universelandscaping.com" className="hover:text-green-600">quotes@universelandscaping.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-3 rounded-full">
                    <Clock className="md:h-6 md:w-6 h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Business Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 7:00 AM - 6:00 PM<br />
                      Saturday: 8:00 AM - 4:00 PM<br />
                      Sunday: Emergency calls only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Areas</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Primary Areas</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Los Angeles</li>
                    <li>• Beverly Hills</li>
                    <li>• Santa Monica</li>
                    <li>• West Hollywood</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Extended Areas</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Malibu</li>
                    <li>• Pasadena</li>
                    <li>• Manhattan Beach</li>
                    <li>• Culver City</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Don't see your area listed? Contact us anyway - we may be able to help!
              </p>
            </div>
          </div>

          {/* Map and Social */}
          <div className="space-y-8">
            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-gray-600 mb-2">Interactive Map</h4>
                <p className="text-gray-500">
                  Visit us at our Green Valley location<br />
                  or schedule an on-site consultation
                </p>
                <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200">
                  Get Directions
                </button>
              </div>
            </div>

            {/* Social Media & Reviews */}
            <div className="bg-gray-900 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Follow Us Online</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <a 
                  href="#" 
                  className="bg-blue-600 hover:bg-blue-700 p-4 rounded-xl flex items-center space-x-3 transition-colors duration-200"
                >
                  <Facebook className="md:h-6 md:w-6 h-3 w-3" />
                  <div>
                    <div className="font-semibold">Facebook</div>
                    <div className="text-sm opacity-80">2.5K followers</div>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="bg-pink-600 hover:bg-pink-700 p-4 rounded-xl flex items-center space-x-3 transition-colors duration-200"
                >
                  <Instagram className="md:h-6 md:w-6 h-3 w-3" />
                  <div>
                    <div className="font-semibold">Instagram</div>
                    <div className="text-sm opacity-80">3.2K followers</div>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="bg-blue-400 hover:bg-blue-500 p-4 rounded-xl flex items-center space-x-3 transition-colors duration-200"
                >
                  <Twitter className="md:h-6 md:w-6 h-3 w-3" />
                  <div>
                    <div className="font-semibold">Twitter</div>
                    <div className="text-sm opacity-80">1.8K followers</div>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="bg-blue-800 hover:bg-blue-900 p-4 rounded-xl flex items-center space-x-3 transition-colors duration-200"
                >
                  <Linkedin className="md:h-6 md:w-6 h-3 w-3" />
                  <div>
                    <div className="font-semibold">LinkedIn</div>
                    <div className="text-sm opacity-80">850 connections</div>
                  </div>
                </a>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h4 className="font-semibold mb-3">Find Our Reviews On:</h4>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">⭐ Google Reviews (4.9/5)</span>
                  <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">🏠 Houzz (4.8/5)</span>
                  <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">⭐ Yelp (4.7/5)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Services */}
        <div className="mt-16 bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-red-800 mb-4">Emergency Landscaping Services</h3>
          <p className="text-red-700 mb-4">
            Storm damage? Irrigation emergency? We're available 24/7 for urgent landscaping needs.
          </p>
          <a 
            href="tel:+15559876543"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
          >
            <Phone className="h-5 w-5" />
            <span>Emergency Hotline: (555) 987-6543</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;