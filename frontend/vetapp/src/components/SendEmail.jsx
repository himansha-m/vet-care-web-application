import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import loginicon from '../images/loginicon.png';
import ForgotPasswordApi from '../api/ForgotPasswordApi';
import { UserContext } from '../context/UserContext';


function SendEmail() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { setUserEmail } = useContext(UserContext);

    const handleSendEmail = async (e) => {
        e.preventDefault();
        console.log("Email: ", email);
        setUserEmail(email); // Set user email in context

        try {
            const response = await ForgotPasswordApi.forgotPassword({ email });

            if (response) {
                console.log(response);
                alert('Email sent successfully');
                navigate('/verify-otp');
                 // Navigate after setting email
            }
        } catch (error) {
            console.error('Error during email sending:', error);
            setErrorMessage('Email sending failed. Please try again.');
        }

        
    };

    const handleChange = (e) => {
        const { value } = e.target;
        console.log("Value: ", value);
        setEmail(value);
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8 bg-blue">
            <main className="flex flex-col items-center w-full max-w-lg bg-white p-10 rounded-lg shadow-lg">
                <img src={loginicon} alt="loginicon" className="w-32 h-32 mb-8" />
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Reset Your Password</h1>
                <form onSubmit={handleSendEmail} className="w-full">
                    <div className="w-full mb-6">
                        <input 
                            type="email" 
                            id="username"
                            placeholder="Email" 
                            className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            onChange={handleChange}
                        />
                    </div>
                    <button type="submit" className="bg-black text-white font-bold w-full h-16 rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg">Send One Time Password</button>
                </form>
                {errorMessage && <p className="text-red text-lg mt-4">{errorMessage}</p>}
                <div className="flex flex-col items-center mt-8">
                    <p className="text-lg text-gray-600">Don't have an account?</p>
                    <Link to="/registration" className="text-blue-600 underline text-lg mt-1">Sign up</Link>
                </div>
            </main>
        </div>
    );
}

export default SendEmail;
