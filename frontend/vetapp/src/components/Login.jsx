import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext'; // Import UserContext
import AccountApi from '../api/AccountApi';
import loginicon from '../images/loginicon.png';

function Login() {
  const navigate = useNavigate();
  const { setAccount,account } = useContext(UserContext); // Use the context here
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const fetchAccount = async () => {
    const storedUsername = localStorage.getItem('username');
    
    if (storedUsername) {
      try {
        const response = await AccountApi.getAccountByUsername(storedUsername);
        if (response) {
          setAccount(response);
        }
      } catch (error) {
        console.error("Error fetching account data:", error);
      }
    }
  };

  

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    try {
      const response = await AccountApi.loginAccount({
        username: formData.username,
        password: formData.password
      });

      if (response) { // If the response is valid
        console.log(response);
        
        // Update the context with the account data
        localStorage.setItem('username', formData.username);
        await fetchAccount();
        
        // Optionally store the username in local storage
        navigate('/');
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('Login failed. Please try again.');
      setErrorMessage('Login failed. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8 bg-blue">
      <main className="flex flex-col items-center w-full max-w-lg bg-white p-10 rounded-lg shadow-lg">
        <img src={loginicon} alt="loginicon" className="w-32 h-32 mb-8" />
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Sign In to Your Vetcare Account</h1>
        <form onSubmit={handleLogin} className="w-full">
          <div className="w-full mb-6">
            <input 
              type="text" 
              id="username"
              placeholder="Username" 
              className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              onChange={handleChange}
            />
          </div>
          <div className="w-full mb-8">
            <input 
              type="password" 
              id="password"
              placeholder="Password" 
              className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-center">
              <Link to="/forgot-password" className="text-blue-600 text-lg mb-4">Forgot your password?</Link>
          </div>
          <button type="submit" className="bg-black text-white font-bold w-full h-16 rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg">Sign In</button>
        </form>
        {errorMessage && (
          <p className="text-red text-lg mt-4">{errorMessage}</p>
        )}
        <div className="flex flex-col items-center mt-8">
          <p className="text-lg text-gray-600">Don't have an account?</p>
          <Link to="/registration" className="text-blue-600 underline text-lg mt-1">Sign up</Link>
        </div>
      </main>
    </div>
  );
}

export default Login;