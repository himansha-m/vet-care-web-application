import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import femaleIcon from '../images/image_8.png';
import maleIcon from '../images/image_2.png';
import AccountApi from '../api/AccountApi'; // Import the API functions
import { UserContext } from "../context/UserContext";

function Registration() {

    const navigate = useNavigate();
    const { setAccount,account } = useContext(UserContext);
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault(); // Prevent default form submission
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        try {
            // Use the API function for registration
            const response = await AccountApi.registerAccount({
                name: formData.name,
                email: formData.email,
                username: formData.username,
                password: formData.password,
            });
            console.log(response); // Success message
            alert('Registration successful!');
            setAccount(response);
            navigate('/')
        } catch (error) {
            console.error('Error during registration:', error);
            alert('Registration failed. Please try again.');
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8 bg-blue">
            <main className="flex flex-col items-center w-full max-w-4xl bg-white p-10 rounded-lg shadow-lg">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Register your Account</h1>
                
                <div className="flex justify-center space-x-4 mb-8"> {/* Flexbox container for icons */}
                    <img src={femaleIcon} alt="Female Icon" className="w-22 h-22" />
                    <img src={maleIcon} alt="Male Icon" className="w-22 h-22" />
                </div>

                <form className="flex flex-col items-center w-full space-y-4 mt-4" onSubmit={handleRegister}> {/* Center all input divs */}
                    
                    <div className="flex flex-col items-start w-[500px] space-y-2"> {/* Container for text and input */}
                        <label htmlFor="name" className="text-lg font-bold">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your full name..."
                            onChange={handleChange} // Added onChange
                            className="w-full h-12 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        />
                    </div>

                    <div className="flex flex-col items-start w-[500px] space-y-2"> {/* Container for text and input */}
                        <label htmlFor="username" className="text-lg font-bold">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username..."
                            onChange={handleChange} // Added onChange
                            className="w-full h-12 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        />
                    </div>

                    <div className="flex flex-col items-start w-[500px] space-y-2"> {/* Container for text and input */}
                        <label htmlFor="email" className="text-lg font-bold">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email address..."
                            onChange={handleChange} // Added onChange
                            className="w-full h-12 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        />
                    </div>

                    <div className="flex flex-col items-start w-[500px] space-y-2"> {/* Container for text and input */}
                        <label htmlFor="password" className="text-lg font-bold">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password..."
                            onChange={handleChange} // Added onChange
                            className="w-full h-12 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        />
                    </div>

                    <div className="flex flex-col items-start w-[500px] space-y-2"> {/* Container for text and input */}
                        <label htmlFor="confirmPassword" className="text-lg font-bold">Confirm Password</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            onChange={handleChange} // Added onChange
                            className="w-full h-12 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        />
                    </div>
                    <div>
                        <p className="font-bold"> Already have an account? <Link to="/login"> <span className="underline">Sign in</span></Link></p>
                    </div>
                    <div className="flex space-x-9">
                        <button className="bg-[#6f6d6d] text-white font-bold w-[105px] h-[42px] rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg ">Back</button>
                        <button type="submit" className="bg-[#1C2B48] text-white font-bold w-[105px] h-[42px] rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg">Register</button>
                    </div>
                </form>
            </main>
        </div>
    );
}

export default Registration;