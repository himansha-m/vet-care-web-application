import React, { useState, useEffect, useContext } from 'react';
import logo from '../images/logo.png';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);
  const { account, setAccount } = useContext(UserContext); // Destructure setAccount from context

  const handleMouseEnter = () => {
    if (timeoutId) {
      clearTimeout(timeoutId); // Clear the timeout if user hovers back
      setTimeoutId(null);
    }
    
    if (account) { // Open dropdown only if the user is logged in (account exists)
      setDropdownOpen(true);
    }  
  };

  useEffect(() => {
    console.log('Account state changed:', account); // Check if this logs correctly
    
  }, [account]);

  const handleMouseLeave = () => {
    const id = setTimeout(() => {
      setDropdownOpen(false); 
    }, 300); 
    setTimeoutId(id);
  };

  const handleLogout = () => {
    setAccount(null); // Clear account from context, which will log the user out
    setDropdownOpen(false); // Ensure the dropdown closes on logout
    localStorage.removeItem('username'); // Remove the username from local storage
  };

  return (
    <header className="bg-[#1C2B48] py-4 max-w-full">
      <div className="flex items-center"> {/* Changed justify-between to justify-start */}
        <img src={logo} alt="VetCare Logo" className="pl-2 w-32 h-auto" /> {/* Adjusted the logo's height */}
        <nav className="flex ml-auto space-x-8 pr-4 text-lg"> {}
          <Link to="/" className="bg-[#1C2B48] text-white px-4 py-2 rounded-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">Home</Link>
          <Link to="/services" className="bg-[#1C2B48] text-white px-4 py-2 rounded-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">Services</Link>
          <Link to="/about" className="bg-[#1C2B48] text-white px-4 py-2 rounded-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">About Us</Link>
          <Link to="/emergency" className="bg-[#1C2B48] text-white px-4 py-2 rounded-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">Emergency</Link>

          <div 
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave} 
            className="relative"
          >

              {account ? (
                <div className="text-white px-4 py-2 rounded-full max-w-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">
                  {account.name}
                </div>
              ) : (
                <Link to="/login" className="bg-[#1C2B48]">

                <div className="text-white px-4 py-2 rounded-full transition duration-200 hover:bg-[#ffffff9d] hover:text-black">
                  Login/SignUp
                </div>
                </Link>

              )}
            {/* Dropdown menu */}
            {dropdownOpen && account && (
              <div 
                id="dropdownHover" 
                className="absolute top-full right-1  z-10 mt-2 bg-[#1C2B48] divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700"
              >
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <Link to="/account" className="block px-4 py-2 hover:bg-gray-100   text-white dark:hover:bg-white dark:hover:text-black">My Profile</Link>
                  </li>
                  <li>
                    <Link to="/appointment-management" className="block px-4 py-2 hover:bg-gray-100   text-white dark:hover:bg-white dark:hover:text-black">Schedule Appointment</Link>
                  </li>
                  <li>
                    <Link to="/pet" className="block px-4 py-2 hover:bg-gray-100 text-white dark:hover:bg-white dark:hover:text-black">My Pets</Link>
                  </li>
                  <li>
                    <Link to="/prescription" className="block px-4 py-2 hover:bg-gray-100  text-white dark:hover:bg-white dark:hover:text-black">Prescriptions</Link>
                  </li>
                  <li>
                    <button onClick={handleLogout} className="block px-4 py-2 hover:bg-gray-100 w-full text-left text-white dark:hover:bg-white dark:hover:text-black">Sign out</button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;