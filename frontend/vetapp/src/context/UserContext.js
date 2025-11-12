// src/context/UserContext.js

import React, { createContext, useState, useEffect } from 'react';
import AccountApi from '../api/AccountApi';

// Create the UserContext
const UserContext = createContext();

// Create a provider component
const UserProvider = ({ children }) => {
  const [username, setUsername] = useState(null);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');  // Default as empty string

  useEffect(() => {
    const fetchAccount = async () => {
      setLoading(true);
      const storedUsername = localStorage.getItem('username');
      
      if (storedUsername) {
        setUsername(storedUsername);
        try {
          const response = await AccountApi.getAccountByUsername(storedUsername);
          if (response) {
            setAccount(response);
          }
        } catch (error) {
          console.error("Error fetching account data:", error);
        }
      }
      setLoading(false);
    };

    fetchAccount();
  }, []);

  return (
    <UserContext.Provider value={{ username, account, setUsername, loading, setAccount, userEmail, setUserEmail }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
