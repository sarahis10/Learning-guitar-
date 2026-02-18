const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">


      {/* Hero Section */}
      <section className="bg-orange-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Learning guitar with Lekan Shobiyi
          </h2>
          <p className="max-w-2xl mx-auto text-lg mb-8">
            He can teach your child how to play the guitar
          </p>

          <div className="flex justify-center gap-4">
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Get Started
            </button>
            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">
          Our Features
        </h3>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center">
            <h4 className="text-xl font-semibold mb-3">
              Professional Guitar Lessons
            </h4>

            <p className="text-gray-600 mb-6">
              Our lessons are taught by skilled guitarists who guide students step-by-step, from basic chords to advanced techniques. Suitable for beginners and intermediate players.
            </p>

            <button className="px-5 py-2 text-sm font-semibold text-orange-600 border border-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition">
              Learn More
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center">
            <h4 className="text-xl font-semibold mb-3">
              Flexible Learning Options
            </h4>

            <p className="text-gray-600 mb-6">
              We offer flexible class schedules, one-on-one and group lessons, so students can learn comfortably without pressure. Perfect for kids, teens, and adults.
            </p>

            <button className="px-5 py-2 text-sm font-semibold text-orange-600 border border-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition">
              Learn More
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center">
            <h4 className="text-xl font-semibold mb-3">
              Practical & Fun Learning
            </h4>

            <p className="text-gray-600 mb-6">
              Students practice with popular songs and hands-on exercises that make learning fun, engaging, and confidence-building.
            </p>

            <button className="px-5 py-2 text-sm font-semibold text-orange-600 border border-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-indigo-100">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to get started?
          </h3>
          <p className="mb-6 text-gray-700">
            Start playing guitar with Lekan Shobiyi today!
          </p>
          <button className="px-4 py-2 border bg-orange-400 border-white text-white rounded-lg hover:bg-white hover:text-orange-500">
            Contact us
          </button>
        </div>
      </section>
    </div>
  );
};

export default Index;
