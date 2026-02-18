import React from "react";
import Image6 from "../assets/image 6.jpeg";

const About = () => {
  return (
    <div className="bg-white min-h-screen px-6 py-12">
      {/* Container */}
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          About Us
        </h1>
        <p className="text-gray-600 text-center mb-10">
          Learn more about who he is and what he do
        </p>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Who Is He Are
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
Lekan Shobiyi is a talented guitarist, producer, and artist from Lagos, Nigeria, who has made a significant impact in the music industry.  
            </p>
            <p className="text-gray-600 leading-relaxed">
             He has been nominated for two BEFFTA Awards as Best UK Base Afro Act & Best Producer and has performed live with his band, Ladafidi Band. Lekan's debut album, "Far From Home," showcases his versatility and fresh approach to music, blending Jazz, Afro-beat, Pop, RnB, and World music. He has worked and toured with various artists and bands, including King Wasiu Ayinde (K1), Ladysmith Black Mambazo, and Tony Tetuila. Lekan's work is characterized by a rhythmic flavor that combines percussion rhythms with his guitar skills, contributing to his unique sound. 
            </p>
            <p className="text-gray-600 leading-relaxed">
            </p>
          </div>

          {/* Image / Placeholder */}
          <div className="bg-orange-100 rounded-4xl h-64 flex items-center justify-center">
            <span className="text-orange-600 font-semibold">
            <img src={Image6} alt=""className="w-64 h-64 rounded-full" />  
            </span>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Lekan Shobiyi Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
           His misson is to teach kids or adults to play the guitar.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;