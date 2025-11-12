import axios from "axios";

const BASE_URL = "http://localhost:9191/api/appointments";


const AppointmentApi = {
    setAppointment: async (appointmentData) => {
        try {
          console.log("data",appointmentData);
            const response = await axios.post(BASE_URL, appointmentData);
            return response.data;
        } catch (error) {
            throw new Error("Error during adding appointment: " + error.message);
        }
    },

    getAllAppointment: async (id) => {
        try {
            const response = await axios.get(`${BASE_URL}/all/${id}`)
            return response
        } catch (error) {
            throw new Error("Invalid response "+ error)
        }
    },

    getAppointmentByPetId: async (petID) => {
        try {
            const response = await axios.get(`${BASE_URL}/pet/${petID}`)
            return response
        } catch (error) {
            throw new Error("Invalid response "+ error)
        }
    },
    getAppointmentByAccountId: async (accountID) => {
        try {
            const response = await axios.get(`${BASE_URL}/account/${accountID}`)
            return response
        } catch (error) {
            throw new Error("Invalid response "+ error)
        }
    },

    updateAppointment: async (id,appointmentData) => {
        try {
            const response = await axios.put(`${BASE_URL}/${id}`, appointmentData);
            return response.data;
        } catch (error) {
            throw new Error("Error during updating appointment: " + error.message);
        }
    },

    deleteAppointment: async (id) => {
        try {
            const response = await axios.delete(`${BASE_URL}/${id}`);
            return response.data;
        } catch (error) {
            throw new Error("Error during deleting appointment: " + error.message);
        }
    }
};


export default AppointmentApi;