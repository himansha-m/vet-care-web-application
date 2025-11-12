import React, { useState, useEffect, useContext } from 'react';
import maleIcon from '../images/image_2.png';
import { UserContext } from '../context/UserContext';
import AccountApi from '../api/AccountApi';

function Profile() {
    const { account } = useContext(UserContext);
    const [accountForm, setAccountForm] = useState({
        id: '',
        username: '',
        email: '',
        name: '',
    });
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true); // New loading state

    useEffect(() => {
        if (account) {
            setAccountForm({
                password: account.password || '',
                id: account.id || '',
                username: account.username || '',
                email: account.email || '',
                name: account.name || '',
            });
            setIsLoading(false); // Set loading to false when account data is available
        } else {
            setIsLoading(true); // Keep loading if no account data
        }
    }, [account]); // Update when account changes

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setAccountForm((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSave = () => {
        try {
            AccountApi.updateAccount(accountForm);
            setAccountForm(accountForm);
        } catch (error) {
            console.error('Error during account update:', error);
        }

        setIsEditing(false);
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg p-8 rounded-lg max-w-lg w-full mt-16">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">My Profile</h1>
                </div>

                <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex justify-center items-center">
                        <img src={maleIcon} alt="male Icon" className="w-full h-full rounded-full" />
                    </div>
                </div>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block font-medium">Username</label>
                        <input
                            type="text"
                            id="username" // Set id for the input
                            className="border border-gray-300 rounded-md w-full px-4 py-2 mt-2"
                            name="username"
                            value={isLoading ? "Loading..." : accountForm.username} // Show loading placeholder
                            readOnly
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block font-medium">Email</label>
                        <input
                            type="email"
                            id="email" // Set id for the input
                            className="border border-gray-300 rounded-md w-full px-4 py-2 mt-2"
                            name="email"
                            value={isLoading ? "Loading..." : accountForm.email} // Show loading placeholder
                            onChange={handleInputChange}
                            readOnly={!isEditing}  
                        />
                    </div>

                    <div>
                        <label htmlFor="name" className="block font-medium">Name</label>
                        <input
                            type="text"
                            id="name" // Set id for the input
                            className="border border-gray-300 rounded-md w-full px-4 py-2 mt-2"
                            name="name"
                            value={isLoading ? "Loading..." : accountForm.name} // Show loading placeholder
                            onChange={handleInputChange}
                            readOnly={!isEditing}  
                        />
                    </div>

                    <div className="flex justify-between mt-8 ">
                        <button
                            type="button"
                            onClick={() => {
                                setIsEditing(false);
                                setAccountForm({
                                    username: account.username,
                                    email: account.email,
                                    name: account.name,
                                });
                            }}
                            className="bg-gray-400 text-black block font-bold px-4 py-2 rounded-md"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                if (isEditing) {
                                    handleSave(); 
                                }
                                setIsEditing(!isEditing); 
                            }}
                            className="bg-blue-900 bg-[#1C2B48] text-white px-4 py-2 rounded-md"
                        >
                            {isEditing ? 'Save' : 'Edit'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Profile;