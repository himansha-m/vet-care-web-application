import axios from "axios";


const BASE_URL = "http://localhost:9191/api/forgotPassword";

const ForgotPasswordApi = {
    forgotPassword: async (email) => {
        email = email.email;
        console.log(email);
        try {
            const response = await axios.post(`${BASE_URL}/verifyEmail/${email}`);
            console.log(response.data);
            return response.data;
        }
        catch (error) {
            console.log("Error: ", error);
            throw new Error("Error during password reset: " + error.message);
            
        }
    },

    confirmAPI: async (load) => {
    const { otp, email } = load; // Destructure the values
    console.log("Otp: ", otp);
    try {
        const response = await axios.post(`${BASE_URL}/verifyOtp/${otp}/${email}`);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.log("Error: ", error);
        throw new Error("Error during password reset: " + error.message);
    }
},

updatePassword: async(load) => {
    const { password, repeatPassword, email} = load;

    try{
        const response = await axios.post(`${BASE_URL}/changePassword/${email}`, {
            password: password,
            repeatPassword: repeatPassword
        });
        return response.data;
    }
    catch(error){
        console.log("Error: ", error);
        throw new Error("Error during password reset: " + error.message);
    }
  }
};
export default ForgotPasswordApi;