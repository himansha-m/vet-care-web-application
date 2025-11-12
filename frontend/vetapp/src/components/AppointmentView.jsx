import { useNavigate, useState, useEffect } from 'react';
import { useContext } from 'react';
import AppointmentApi from '../api/AppointmentApi';
import axios from 'axios';
import { UserContext } from "../context/UserContext";

function AppointmentView() {
    const { account, loading } = useContext(UserContext);

    const [appointments, setAppointments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingAppointmentId, setEditingAppointmentId] = useState(null);
    const [editableData, setEditableData] = useState({});
    const getAppointmentsByAccountId = async () => {
        if (!account || !account.id) {
            console.warn("No account ID found");
            return; 
        }
        try {
            const response = await AppointmentApi.getAllAppointment(account.id);
            setAppointments(response.data);
        } catch (error) {
            console.error("Error fetching appointments:", error);
        }
    };

    useEffect(() => {
      if (account && account.id) {
          getAppointmentsByAccountId();
      }
  }, [account]);

  const handleDelete = async (id) => {
    try {
        // Call the API to delete the appointment
        await AppointmentApi.deleteAppointment(id);
        
        // Now update the state after successful deletion
        const updatedAppointments = appointments.filter(appointment => appointment.appointmentId !== id);
        setAppointments(updatedAppointments);
        console.log("Updated Appointments After Delete: ", updatedAppointments); //
        
        console.log(`Deleted appointment with id: ${id}`);
    } catch (error) {
        console.error("Error deleting appointment:", error);
    }
};

    const handleEdit = (appointment) => {
        setEditingAppointmentId(appointment.id);
        console.log(appointment.appointmentId);
        setEditableData({ ...appointment }); // Ensure the entire appointment, including id, is in editableData
    };
    
    const handleSave = async (id) => {
        try {
            console.log(id);  
            await AppointmentApi.updateAppointment(id, editableData); 
            setAppointments(appointments.map(app => app.id === id ? { ...editableData, id } : app)); 
            setEditingAppointmentId(null); 
        } catch (error) {
            console.error("Error saving appointment:", error);
        }
    };
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditableData(prev => ({
            ...prev,
            [name]: value,
            id: editingAppointmentId,  // Ensure id stays in the editableData object
        }));
    };

    const cancelEdit = () => {
        setEditingAppointmentId(null);
    };

 

    const filteredAppointments = appointments.filter(appointment =>
        Object.values(appointment).some(value =>
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    if (loading ) {
      return <div>Loading...</div>; // Show a loading message while data is being fetched
  }

    return (
        <div className="bg-blue min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold mb-8 text-gray-800">Appointment Management</h1>

                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex mb-4">
                        <input
                            type="text"
                            placeholder="Search appointments..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-grow px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                        />
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue focus:ring-opacity-50 transition duration-150 ease-in-out">
                            Search
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Time</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Pet Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Owner Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Service</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-grey uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredAppointments.map((appointment) => (
                                    <tr key={appointment.id} className="hover:bg-gray-50" data-testid={`appointment-row-${appointment.pet.name}`}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {editingAppointmentId === appointment.id ? (
                                                <input 
                                                    type="text" 
                                                    name="date" 
                                                    value={editableData.date} 
                                                    onChange={handleChange} 
                                                    className="border px-2 py-1"
                                                />
                                            ) : (
                                                appointment.date
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {editingAppointmentId === appointment.id ? (
                                                <input 
                                                    type="text" 
                                                    name="time" 
                                                    value={editableData.time} 
                                                    onChange={handleChange} 
                                                    className="border px-2 py-1"
                                                />
                                            ) : (
                                                appointment.time
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {appointment.pet.name}
                                         
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {appointment.firstName}
                                        
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                               {appointment.appointmentType}
                                         
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            {editingAppointmentId === appointment.id ? (
                                                <button 
                                                    className="text-green-600 hover:text-green-900 mr-4" 
                                                    onClick={
                                                        () => handleSave(appointment.appointmentId)}
                                                >
                                                    Save
                                                </button>
                                            ) : (
                                                <button 
                                                    className="text-indigo hover:text-indigo-900 mr-4"
                                                    onClick={() => handleEdit(appointment)}
                                                >
                                                    Edit
                                                </button>
                                            )}
                                              {editingAppointmentId === appointment.id ? (

                                            <button 
                                                className="text-red hover:text-red-900 transition duration-150 ease-in-out"
                                                onClick={() => cancelEdit()}

                                            >
                                              Cancel
                                            </button>
                                        ) : (
                                            <button 
                                                className="text-red hover:text-red-900 transition duration-150 ease-in-out"
                                                onClick={() => handleDelete(appointment.appointmentId)}
                                            >
                                                            Cancel Appointment

                                            </button>
                                        )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppointmentView;