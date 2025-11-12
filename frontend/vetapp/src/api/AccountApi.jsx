import axios from 'axios';

 const BASE_URL = "http://localhost:9191/api/accounts";
 const BASE_URL_LOGIN = "http://localhost:9191/api/accounts/login";
 const BASE_URL_ACCOUNT = "http://localhost:9191/api/accounts/username";



const AccountApi = {
    registerAccount: async (accountData) => {
        try {
          console.log(accountData);
            const response = await axios.post(BASE_URL, accountData);
            return response.data;
        } catch (error) {
            throw new Error("Error during registration: " + error.message);
        }
    },
    loginAccount: async (loginData) => {
      try {
         console.log(loginData);
         const response = await axios.post(BASE_URL_LOGIN, loginData);
         return response.data;
      } catch (error) {
         if (error.response) {
            // Server responded with a status other than 2xx
            console.error('Server error:', error.response.data);
            throw new Error("Error during login: " + error.response.data.message || error.message);
         } else if (error.request) {
            // No response from the server
            console.error('No response from server:', error.request);
            throw new Error("No response from the server. Please try again later.");
         } else {
            // Something else went wrong
            console.error('Error:', error.message);
            throw new Error("Error during login: " + error.message);
         }
      }
    },

   getAccountByUsername: async (username) => {
      try {
        const response = await axios.get(`${BASE_URL_ACCOUNT}/${username}`);
        return response.data;
  }

  catch (error) { 
    if (error.response) {
      // Server responded with a status other than 2xx
      console.error('Server error:', error.response.data);
      throw new Error("Error fetching account: " + error.response.data.message || error.message);
    }
   }
},

updateAccount: async (accountData) => {
  try {
    const response = await axios.put(`${BASE_URL}/${accountData.id}`, accountData);
    return response.data;
  } catch (error) {
    throw new Error("Error during updating account: " + error.message);
  }
}
}




export default AccountApi;