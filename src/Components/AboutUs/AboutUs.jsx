import React from 'react';

/**
 * AboutUs Component - Displays information about the Grossy grocery store
 * Features:
 * - Company mission and values
 * - Team information
 * - Store history and philosophy
 * - Responsive design
 */
const AboutUs = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-orange-500 mb-4">About Grossy</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for fresh, high-quality groceries delivered right to your doorstep
            lo
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6">
              At Grossy, we believe that everyone deserves access to fresh, nutritious, and affordable groceries. 
              Our mission is to make grocery shopping convenient, enjoyable, and accessible for everyone.
            </p>
            <p className="text-lg text-gray-600">
              We work directly with local farmers and trusted suppliers to bring you the best quality products 
              while supporting sustainable farming practices and local communities.
            </p>
          </div>
          <div className="bg-orange-100 rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl text-orange-500 mb-4">🌱</div>
              <h3 className="text-xl font-semibold text-gray-800">Fresh & Local</h3>
              <p className="text-gray-600">Supporting local farmers since 2020</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-4xl text-orange-500 mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every product is carefully selected and inspected.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-4xl text-orange-500 mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your groceries delivered within hours, not days. Freshness guaranteed.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-4xl text-orange-500 mb-4">💚</div>
              <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                Eco-friendly packaging and support for sustainable farming practices.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍💼</span>
              </div>
              <h3 className="font-semibold text-gray-800">YASH JOSHI</h3>
              <p className="text-orange-500">Founder & CEO</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍🍳</span>
              </div>
              <h3 className="font-semibold text-gray-800">KHUSH JOSHI</h3>
              <p className="text-orange-500">Head of Operations</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍🍳</span>
              </div>
              <h3 className="font-semibold text-gray-800">AMIT JOSHI</h3>
              <p className="text-orange-500">Quality Control</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👩‍🍳</span>
              </div>
              <h3 className="font-semibold text-gray-800">KEYUR PATEL</h3>
              <p className="text-orange-500">Customer Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
