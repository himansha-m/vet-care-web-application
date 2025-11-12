import dogpfp from "../images/dogpfp.png";
import { useContext, useEffect, useState } from "react";
import PetApi from "../api/PetApi";
import { UserContext } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import petProfile from './petProfile';
import {imageDb} from './Firebase/Config';
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { v4 } from "uuid";
import dogImage from '../images/dogImage.png';
// import { UserContext } from "../context/UserContext";


function PetManagement() {
  const navigate = useNavigate();

  const [img, setImg] = useState('');
  const [imgUrl, setImgUrl] = useState([]);
  const { account, loading } = useContext(UserContext);
  
  const [petData, setPetData] = useState({
    name: '',
    age: 0,
    weight: 0,
    breed: '',
    dateOfBirth: '',
    account_ID: 0,
  });

  const [imageFile, setImageFile] = useState(null); // Add state for image file
  const [userPetData, setUserPetData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
const [refreshPets, setRefreshPets] = useState(false);
  const handleChange = (e) => {
    const { id, value } = e.target;
    setPetData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  const handleImageChange = (e) => {
    if(img !== null){
      const imageRef = ref(imageDb, `images/${petData.name}/${v4()}`);
      uploadBytes(imageRef, img).then(value => {
        console.log(value);
        getDownloadURL(imageRef).then(url => {
          console.log(url);
          setImgUrl(data => [...data, url]);
      }
      )}
      )
    }
  };
  useEffect(() => {
    if (refreshPets) {
      getPetbyUserID(account.id);
      setRefreshPets(false); // Reset after fetching
    }
  }, [refreshPets, account]);


  useEffect(() => {
    if (account) {
      console.log(account.id);
      getPetbyUserID(account.id);
    } else {
      navigate('/login');
    }
  }, [account]);

  const addPet = async (e) => {
    console.log("E value: ", e);
    // e.preventDefault();

    const formData = new FormData();
    handleImageChange();
    console.log("Pet Data: ", petData);
    // Assuming you want to wait for the image URL before sending pet data
    const imageRef = ref(imageDb, `images/${petData.name}/${v4()}`);
    await uploadBytes(imageRef, img);
    const urlImg = await getDownloadURL(imageRef);
    

    try {
      const response = await PetApi.createPet({
        name: petData.name,
        breed: petData.breed,
        weight: petData.weight,
        age: petData.age,
        dateOfBirth: petData.dateOfBirth,
        account: account,
        imageUrl: urlImg
      });
      console.log(response.data);
      alert('Pet added successfully!');
      setRefreshPets(true); // Reset after fetching

      setIsModalOpen(false);
    } catch (error) {
      console.error('Error during adding pet:', error);
      alert('Failed to add pet. Please try again.');
    }
  };

  const getPetbyUserID = async (userID) => {
    try {
      const response = await PetApi.getUserPets(userID);
      setUserPetData(response.data);
      console.log(userPetData);
    } catch (error) {
      
    }
  };

  
  return (
    <main className="relative flex flex-col min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-200">
  {/* Watermarked Background Image */}
  <div className="absolute inset-0 opacity-10 pointer-events-none flex justify-center items-center">
    <img src={dogImage} alt="Watermark" className="w-1/2 h-auto" />
  </div>

  {/* Pets List */}
  <div className="flex flex-col items-center gap-6 mt-8 px-14">
    {userPetData.length > 0 ? (
      userPetData.map((pet) => (
        <section className="w-full" key={pet.id}>
          <div className="border-2 border-gray-300 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 w-full h-96">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-8">{pet.name}</h1>
            <div className="flex items-center mb-4">
              <img
                src={pet.imageUrl}
                alt="peticon"
                className="rounded-full w-24 h-24 object-cover mr-4"
              />
              <div className="flex flex-col">
                <p className="text-lg text-gray-600 mb-2">{pet.breed}</p>
              </div>
            </div>
            <div className="max-w-full flex justify-center">
              <button className="mt-4 w-48 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-bold py-2 px-4 rounded">
                <Link to={`/petprofile/${pet.id}`}>View Profile</Link>
              </button>
            </div>
          </div>
        </section>
      ))
    ) : (
      <div className="flex flex-col items-center opacity-50">
        <img src={dogImage} alt="No pets" className="w-1/2 h-auto" />
        <p className="text-xl text-gray-700 mt-4">No pets found.</p>
      </div>
    )}

    {/* Centered Add New Pet Button (underneath pet cards if any exist) */}
    <div className={`mt-8 ${userPetData.length === 0 ? 'absolute inset-0 flex items-center justify-center' : ''}`}>
      <button
        className="bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 
                   text-black font-bold py-3 px-8 rounded-full shadow-md 
                   hover:shadow-xl transition-transform transform hover:scale-105"
        onClick={() => setIsModalOpen(true)}
      >
        Add New Pets
      </button>
    </div>
  </div>

  {/* Add Pet Modal */}
  {isModalOpen && (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-20">
      <div className="bg-white p-8 rounded-xl w-1/3 shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-black">Add New Pet</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addPet(); // Call the function to add a new pet
            setIsModalOpen(false); // Close the modal
          }}
        >
          {['name', 'age', 'breed', 'weight', 'dateOfBirth'].map((field) => (
            <div className="mb-4" key={field}>
              <label className="block mb-1 font-semibold" htmlFor={field}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field === 'age' || field === 'weight' ? 'number' : field === 'dateOfBirth' ? 'date' : 'text'}
                id={field}
                value={petData[field]}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          ))}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Pet Image</label>
            <input type="file" onChange={(e) => setImg(e.target.files[0])} className="w-full p-2 border border-gray-300 rounded" />
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="bg-gray-500 text-black px-4 py-2 rounded"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="bg-indigo-600 text-black px-4 py-2 rounded">
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  )}
</main>


  );
  }

export default PetManagement;
