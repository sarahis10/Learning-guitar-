import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Contact Us
          </h1>
          <p className="mt-3 text-gray-600">
            Have a question about playing the guitar? Send us a message and we’ll get back to you soon.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Contact Form */}
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell us what you need..."
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-900 transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                Learn Guitar with Lekan Shobiyi
              </h3>
              <p className="text-gray-600 mt-2">
                We can help your child play the guitar like a pro.
              </p>
            </div>

            <div>
              <p className="text-gray-700">
                📧 Email: <span className="font-medium">lekanshobiyigmail.com</span>
              </p>
              <p className="text-gray-700 mt-2">
                📞 Phone: <span className="font-medium">+44 123 456 789</span>
              </p>
            </div>

            <p className="text-gray-500 text-sm">
              Learn guitar with Lekan Shobiyi now!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;