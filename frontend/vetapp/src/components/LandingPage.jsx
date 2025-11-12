import { Facebook, Instagram, Pinterest, Youtube, Star } from 'lucide-react';
import dog from '../images/dog.png';
import cat from '../images/cat.png';
import cat2 from '../images/cat2.png';
import logo from '../images/logo.png';
import doctor from '../images/doctor.png';
import doctor1 from '../images/doctor1.png';
import arrow from '../images/arrow.png';
import React, { useState, useEffect } from 'react';

const useInView = (options) => {
  const [ref, setRef] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      options
    );
    observer.observe(ref);
    return () => observer.unobserve(ref);
  }, [ref, options]);

  return [setRef, isVisible];
};
function LandingPage(){

  const [setDoctorsRef, doctorsInView] = useInView({ threshold: 0.3 });
  const [setFeaturesRef, featuresInView] = useInView({ threshold: 0.3 });
  const [setNewsletterRef, newsletterInView] = useInView({ threshold: 0.3 });
  const [setReviewesRef, reviewsInView] = useInView({ threshold: 0.3 });


  const ReviewCard = ({ content, author, rating, size }) => (
    <div className={`bg-white  p-6 ${size} shadow rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105`}>
      <div className="flex items-center mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "text-yellow fill-yellow" : "text-gray-300"}
            fill={i < rating ? "currentColor" : "none"}
          />
        ))}
      </div>
      <p className="text-sm font-semibold mb-4">{content}</p>
      <p className="text-xs text-right">- {author}</p>
    </div>
  );

  const reviews = [
    { content: "Scheduling appointments has never been easier, we never miss a check-up!", author: "Sarah K.", rating: 5, size: "w-48 h-48" },
    { content: "The 24/7 support is fantastic. We had an emergency late at night, and VetCare helped us find the nearest clinic immediately.", author: "James T.", rating: 4, size: "w-64 h-64" },
    { content: "I love how I can manage my pets' medication and appointments all in one place. The app makes everything so convenient, and my vet can easily update my pet's medical records!", author: "Lisa M.", rating: 5, size: "w-96 h-96" },
    { content: "VetCare's app is user-friendly, and the customer service is top-notch. I highly recommend it to any pet owner.", author: "Dave P.", rating: 4, size: "w-64 h-64" },
    { content: "The health reminders help me keep track of all my pets' needs.", author: "Emily R.", rating: 5, size: "w-48 h-48" },
  ];







  
  return (
<div className="flex flex-col min-h-screen">


  <main className="flex-grow ">
  <section className="bg-blue p-8">

 
              <div className="flex items-start mb-4">
      <div className="flex flex-col">
        <h1 className="text-7xl font-bold mb-4 text-darkblue">All-In-One Pet Wellness<br></br>

        Book, Manage, Learn, and Refill</h1>
        <p className = "font-size text-xl text-darkblue">Because Pet Care Should Be Pawsitively Easy</p>
        
      </div>
    </div>
  </section>
  <section className="relative bg-blue p-8 flex justify-end">
  {/* Background Colors */}
  <div className="absolute inset-0 flex flex-col">
    <div className="bg-blue w-full h-3/4"></div>
    <div className="bg-white w-full h-1/4"></div>
  </div>
  
  {/* Image */}
  <img
    src={cat2}
    alt="cat"
    className="relative z-10 w-full max-w-[800px] object-cover rounded-3xl translate-y-[-40px] md:max-w-[1000px] lg:max-w-[1200px]"
  />
</section>


<section
          ref={setDoctorsRef}
          className={`py-16 bg-white transform text-centertransition-all duration-700 ${
            doctorsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >          <h2 className="text-2xl font-bold mb-4 flex justify-center ">See Our Doctors Nearby</h2>
             <div className="text-center flex flex-wrap justify-center items-center space-x-2">
  <div className="relative w-60 h-80 mb-2">
    <img 
      src={doctor1} 
      alt="doctor" 
      className="transition-all duration-500 bg-lightblue rounded-3xl bg-opacity-30 object-cover w-full h-full"
    />
    <button 
      className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue text-white rounded-lg shadow-lg z-10"
    >
      Learn More
    </button>
  </div>
  <div className="relative w-60 h-80 mb-2">
    <img 
      src={doctor} 
      alt="doctor" 
      className="transition-all duration-500 bg-lightblue rounded-3xl bg-opacity-30 object-cover w-full h-full"
    />
    <button 
      className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue text-white rounded-lg shadow-lg z-10"
    >
      Learn More
    </button>
  </div>
  <div className="relative w-60 h-80 mb-2">
    <img 
      src={doctor1} 
      alt="doctor" 
      className="transition-all duration-500 bg-lightblue rounded-3xl bg-opacity-30 object-cover w-full h-full"
    />
    <button 
      className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue text-white rounded-lg shadow-lg z-10"
    >
      Learn More
    </button>
  </div>
  <div className="relative w-60 h-80 mb-2">
    <img 
      src={doctor1} 
      alt="doctor" 
      className="transition-all duration-500 bg-lightblue rounded-3xl bg-opacity-30 object-cover w-full h-full"
    />
    <button 
      className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue text-white rounded-lg shadow-lg z-10"
    >
      Learn More
    </button>
  </div>
</div>
        </section>

        <section
          ref={setFeaturesRef}
          className={`bg-blue py-16 transform transition-all duration-700 ${
            featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >          <h2 className="text-2xl font-bold mb-4 flex justify-center">Key Features</h2>
          <div className="grid grid-cols-3 gap-4 bg-blue">
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">Appointment Scheduling</h3>
                <p>Easy Book appointment with our expert veterinarians at your convenience</p>
                
              </div>
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">Appointment Scheduling</h3>
                <p>Easy Book appointment with our expert veterinarians at your convenience</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">Medical News</h3>
                <p>Stay up to date with the most recent breakthroughs in vetinary care</p>
                
              </div>
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">Medication Management</h3>
                <p>Easily track and manage your pet's medications and prescriptions</p>
                
              </div>
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">Health Reminders</h3>
                <p>Never miss an appointment or prescription with our automated reminder system</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">24/7 Support</h3>
                <p>Connect with our team of expert veterinarians anytime, anywhere</p>
                
              </div>

        
          </div>
        </section>

        <section
  ref={setNewsletterRef}
  className={`bg-blue py-16 transform transition-all duration-700 ${
    newsletterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
  }`}
>
  <h2 className="text-5xl font-bold mb-4 flex justify-center">Signup For Our Newsletter</h2>
  <p className="flex justify-center text-xl w-full">Stay up to date with our latest veterinary news, promotions, and offers</p>
  <form className="flex justify-center w-full max-w-xl mx-auto">
    <input
      type="email"
      placeholder="Enter your email"
      className="flex-grow p-2 border rounded-xl"
    />
    <button
      type="submit"
      className="bg-blue-500 text-white px-4 py-2 rounded-r flex items-center"
    >
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </button>
  </form>
</section>

<section
 ref={setReviewesRef}
          className={`bg-blue py-16 transform transition-all duration-700 ${
            reviewsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >   
          <div className="max-w-full flex items-center justify-between px-8 mb-8">
            <div className="flex-1 flex flex-col items-end pr-8">
              <p className="text-lg font-semibold">Latest Reviews From Our Customers</p>
              <div className="flex items-center mt-2">
                <span className="text-sm text-grey mr-2">28 reviews</span>
                <div className="flex items-center">
                  <span className="text-sm font-medium text-yellow mr-1">4.8</span>
                  <Star className="w-4 h-4 text-yellow fill-yellow" />
                </div>
              </div>
            </div>
            <div className="h-[100px] w-0.5 bg-black"></div>
            <div className="flex-1 flex items-center justify-start pl-8">
              <button className="bg-darkblue text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors duration-300">Leave us a review</button>
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

//testing

export default LandingPage;