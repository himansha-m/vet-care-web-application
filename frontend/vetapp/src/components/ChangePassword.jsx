import React, { useState, useEffect, useContext } from 'react';
import loginicon from '../images/loginicon.png';
import AccountApi from '../api/AccountApi';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import ForgotPasswordApi from '../api/ForgotPasswordApi';

function ChangePassword() {
    const [errorMessage, setErrorMessage] = useState('');
    const [otp, setOtp] = useState(''); // Track OTP input
    const navigate = useNavigate();
    const { userEmail } = useContext(UserContext); // Use context to get user details
    const [details, setDetails] = useState({
        password: '',
        confirmPassword: '',
    });

    // console.log("UseData: ", details);

    const handleUpdatePassword = async (e) => {
        e.preventDefault(); // Prevent default form submission
        try {
            const response = await ForgotPasswordApi.updatePassword (
                {
                    email: userEmail, 
                    password: details.password, 
                    repeatPassword: details.confirmPassword     
                }
            )
            console.log("Response: ", response.success);
            if (response) {
                console.log("Password updated successfully");
                alert('Password updated successfully');
                navigate('/'); // Redirect on success
            } else {
                setErrorMessage('Invalid OTP. Please try again.');
            }
        } catch (error) {
            setErrorMessage('An error occurred. Please try again.');
        }
    };

    const handleChangePassword = (e) => {
        setDetails((prevDetails) => ({
            ...prevDetails,
            password: e.target.value,
        }));
    };

    const handleChangeResetOPassword = (e) => {
        setDetails((prevDetails) => ({
            ...prevDetails,
            confirmPassword: e.target.value,
        }));
    };
    

    console.log("Details: ", details);

    return (
        <div>
            <main className="flex flex-col items-center w-full max-w-lg bg-white p-10 rounded-lg shadow-lg">
                <img src={loginicon} alt="login icon" className="w-32 h-32 mb-8" />
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
                    Update Your Password
                </h1>
                <form onSubmit={handleUpdatePassword} className="w-full">
                    <div className="w-full mb-6">
                    <input
                        type="text"
                        placeholder="Password"
                        className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        onChange={handleChangePassword}
                        value={details.password}
                    />
                    </div>
                    <div className="w-full mb-6">   
                    <input
                        type="text"
                        placeholder="Confirm Password"
                        className="w-full h-16 px-6 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        onChange={handleChangeResetOPassword}
                        value={details.confirmPassword}
                        />
                    </div>
                    <button type="submit" className="bg-black text-white font-bold w-full h-16 rounded-lg shadow-md hover:bg-gray-800 transition duration-300 text-lg">
                        Update Password
                    </button>
                </form>
                {errorMessage && <p className="text-red text-lg mt-4">{errorMessage}</p>}
            </main>
        </div>
    );
}

export default ChangePassword;
