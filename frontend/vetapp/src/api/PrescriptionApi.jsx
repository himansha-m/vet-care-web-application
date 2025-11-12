import axios from "axios";



const BASE_URL = "http://localhost:9191/api/prescriptions";
const PrescriptionApi = {

createPrescription: async (prescriptionData) => {
    try {
        const response = await axios.post(BASE_URL, prescriptionData);
        return response.data;
    } catch (error) {
        throw new Error("Error during adding prescription: " + error.message);
    }
},

findPrescriptionByPetId: async (petID) => {
    try {
        const response = await axios.get(`${BASE_URL}/pet/${petID}`)
        return response
    } catch (error) {
        throw new Error("Invalid response "+ error)
    }
},




};
export default PrescriptionApi
