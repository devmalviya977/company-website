import React from 'react';
import helpimg from '../Assets/HelpSection/helpPath.png'; // Replace with the correct path to your help image
import img1 from '../Assets/HelpSection/Advice_image1.png';
import img2 from '../Assets/HelpSection/Research_image2.png';
import img3 from '../Assets/HelpSection/Team_image3.png';
import img4 from '../Assets/HelpSection/planing_image4.png';

const HelpSection = () => {
  return (
    <div className=" text-center py-16 lg:py-20  sm:px-8 px-14 md:px-20 lg:px28">
      {/* Heading Section */}
      <h2 className="text-3xl sm:text-3xl lg:text-4xl font-bold mb-6">
        We can help you at every stage!
      </h2>
      <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-12">
        Whether you're just starting with a concept or looking to refine and
        expand an existing project, our team is here to support you. From
        creative design to seamless development and beyond, we provide tailored
        solutions that bring your vision to life, ensuring success at every step
        of the way.
      </p>

      {/* Help Process Illustration */}
      <div className="flex justify-center items-center mb-16">
        <img
          src={helpimg}
          alt="Help process illustration"
          className="w-full max-w-sm sm:max-w-md lg:max-w-lg"
        />
      </div>

      {/* Services Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Service 1: Expert Advice */}
        <div className="text-center">
          <img
            src={img1}
            alt="Expert Advice Icon"
            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4"
          />
          <h3 className="font-bold text-lg sm:text-xl mb-2">Expert Advice</h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Navigating complexities with precision. We provide expert advice for
            informed and strategic decision-making.
          </p>
        </div>

        {/* Service 2: Result Based */}
        <div className="text-center">
          <img
            src={img2}
            alt="Result Based Icon"
            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4"
          />
          <h3 className="font-bold text-lg sm:text-xl mb-2">Result Based</h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Transforming aspirations into achievements. We are result-based for
            tangible and impactful outcomes.
          </p>
        </div>

        {/* Service 3: Professional Team */}
        <div className="text-center">
          <img
            src={img3}
            alt="Professional Team Icon"
            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4"
          />
          <h3 className="font-bold text-lg sm:text-xl mb-2">Professional Team</h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Empowering your goals with expertise, our professional IT team
            delivers innovative solutions tailored to your success.
          </p>
        </div>

        {/* Service 4: Optimal Planning */}
        <div className="text-center">
          <img
            src={img4}
            alt="Optimal Planning Icon"
            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4"
          />
          <h3 className="font-bold text-lg sm:text-xl mb-2">Optimal Planning</h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Strategize for success with us, offering optimal planning to
            navigate complexities and drive efficiency.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HelpSection;
