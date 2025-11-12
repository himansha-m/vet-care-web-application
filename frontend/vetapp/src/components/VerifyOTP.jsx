// src/components/VerifyOTP.jsx

import React, { useState, useContext, useEffect } from 'react';
import loginicon from '../images/loginicon.png';
import ForgotPasswordApi from '../api/ForgotPasswordApi';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

function VerifyOTP() {
    const [otp, setOtp] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { userEmail } = useContext(UserContext);  // Get email from context

    const navigate = useNavigate();

    useEffect(() => {
        console.log("Received User Email: ", userEmail);  // Log email to confirm
    }, [userEmail]);

    const handleSendOTP = async (e) => {
        e.preventDefault();
        console.log("OTP: ", otp);

        try {
            const response = await ForgotPasswordApi.confirmAPI({
                email: userEmail,  // Use email from context
                otp
            });

            if (response) {
                alert('OTP verified successfully!');
                navigate('/reset-password');  
                
                // Redirect or perform further actions on success
            }
        } catch (error) {
            console.error('Error verifying OTP:', error);
            setErrorMessage('OTP verification failed. Please try again.');
        }
    };

    const handleChange = (e) => {
        setOtp(e.target.value);  // Update OTP state
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8 bg-blue">
            <main className="flex flex-col items-center w-full max-w-lg bg-white p-10 rounded-lg shadow-lg">
                <img src={loginicon} alt="login icon" className="w-32 h-32 mb-8" />
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
                    Verify Your OTP
                </h1>
                <form onSubmit={handleSendOTP} className="w-full">
                    <div className="w-full mb-6">
                        <input
                            type="text"
                            placeholder="One-Time Password"
                            className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            onChange={handleChange}
                            value={otp}
                        />
                    </div>
                    <button type="submit" className="bg-black text-white font-bold w-full h-16 rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg">
                        Verify One-Time Password
                    </button>
                </form>
                {errorMessage && <p className="text-red text-lg mt-4">{errorMessage}</p>}
            </main>
        </div>
    );
}

export default VerifyOTP;
