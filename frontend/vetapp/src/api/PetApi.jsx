import axios from "axios";

const BASE_URL = "http://localhost:9191/api/pets";


const PetApi = {
    createPet: async (petData) => {
        try {
          console.log(petData);
            const response = await axios.post(BASE_URL, petData);
            return response.data;
        } catch (error) {
            throw new Error("Error during adding pet: " + error.message);
        }
    },

    getUserPets: async (userID) =>{
        try {
            const response = await axios.get(`${BASE_URL}/all/${userID}`)
            return response
        } catch (error) {
            throw new Error("Invalid response "+ error)
        }
    },

    getSinglePet: async (petID) =>{
        try {
            const response = await axios.get(`${BASE_URL}/${petID}`)
            return response
        } catch (error) {
            throw new Error("Invalid response "+ error)
        }
    }
}

export default PetApi;