import React, { useState } from 'react';
import { Upload, Camera, Sparkles, Download, RefreshCw } from 'lucide-react';

const AITool = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesigns, setGeneratedDesigns] = useState<string[]>([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateDesigns = () => {
    setIsGenerating(true);
    // Simulate AI processing time
    setTimeout(() => {
      setGeneratedDesigns([
        'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        'https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
      ]);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <section id="ai-tool" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="h-4 w-4" />
            <span>FREE AI-Powered Tool</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visualize Your Dream
            <span className="block text-green-600">Landscape</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Upload a photo of your outdoor space and let our AI generate stunning landscape design ideas instantly. 
            See your transformation before it happens!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Upload Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Upload Your Space</h3>
            
            {!selectedImage ? (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-green-500 transition-colors duration-300">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="bg-green-100 p-4 rounded-full">
                      <Upload className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">Upload a photo</p>
                    <p className="text-gray-600">JPG, PNG up to 10MB</p>
                  </div>
                  <label className="cursor-pointer">
                    <span className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200 inline-block">
                      Choose File
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                  <div className="flex items-center justify-center space-x-2 text-gray-500">
                    <span>or</span>
                  </div>
                  <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 mx-auto">
                    <Camera className="h-5 w-5" />
                    <span>Take Photo</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Uploaded landscape"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Design Preferences</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <select className="border border-gray-300 rounded-lg px-3 py-2">
                      <option>Modern Style</option>
                      <option>Traditional</option>
                      <option>Mediterranean</option>
                      <option>Contemporary</option>
                    </select>
                    <select className="border border-gray-300 rounded-lg px-3 py-2">
                      <option>Medium Budget</option>
                      <option>Budget Friendly</option>
                      <option>Premium</option>
                      <option>Luxury</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="eco-friendly" className="rounded" />
                    <label htmlFor="eco-friendly" className="text-gray-700">Eco-friendly plants</label>
                  </div>
                  
                  <button
                    onClick={generateDesigns}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-5 w-5 animate-spin" />
                        <span>Generating Designs...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        <span>Generate AI Designs</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">AI-Generated Designs</h3>
            
            {generatedDesigns.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Sparkles className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Upload an image to see AI-generated designs</p>
                <p className="text-sm">Our AI will create multiple design options for your space</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid gap-4">
                  {generatedDesigns.map((design, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={design}
                        alt={`AI Generated Design ${index + 1}`}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors duration-300"></div>
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button className="bg-white/90 hover:bg-white p-2 rounded-full shadow-lg">
                          <Download className="h-4 w-4 text-gray-700" />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded text-sm font-medium">
                        Design Option {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold">
                    Request Quote for This Design
                  </button>
                  <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-3 px-6 rounded-xl font-semibold transition-colors duration-200">
                    Generate More Options
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered</h4>
            <p className="text-gray-600 text-sm">Advanced algorithms create realistic design options</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Instant Results</h4>
            <p className="text-gray-600 text-sm">Get multiple design options in seconds</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Download className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Download & Share</h4>
            <p className="text-gray-600 text-sm">Save and share your favorite designs</p>
          </div>
          <div className="text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="h-8 w-8 text-orange-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Free to Use</h4>
            <p className="text-gray-600 text-sm">No cost to visualize your dream landscape</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITool;