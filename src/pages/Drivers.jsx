import { useEffect, useState } from "react";
import axios from "axios";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [name, setName] = useState("");
  const [licenseType, setLicenseType] = useState("");

  const API = import.meta.env.VITE_API_URL;

  const fetchDrivers = async () => {
    const response = await axios.get(`${API}/drivers`);
    console.log(response.data);
    setDrivers(response.data);
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const addDriver = async (e) => {
    e.preventDefault();

    await axios.post(`${API}/drivers`, {
      name,
      license_type: licenseType,
      vehicle_id: null
    });

    setName("");
    setLicenseType("");

    fetchDrivers();
  };

  const deleteDriver = async (id) => {
    await axios.delete(`${API}/drivers/${id}`);
    fetchDrivers();
  };

  return (
    <div>
      <h1>Driver Management</h1>

      <form onSubmit={addDriver}>
        <input
          type="text"
          placeholder="Driver Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="License Type"
          value={licenseType}
          onChange={(e) => setLicenseType(e.target.value)}
        />

        <button type="submit">Add Driver</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>License Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

  {Array.isArray(drivers) ? (

    drivers.map((driver) => (

      <tr key={driver[0]}>

        <td>{driver[0]}</td>
        <td>{driver[1]}</td>
        <td>{driver[2]}</td>

        <td>
          <button onClick={() => deleteDriver(driver[0])}>
            Delete
          </button>
        </td>

      </tr>

    ))

  ) : (

    <tr>
      <td colSpan="4">No drivers found</td>
    </tr>

  )}

</tbody>
      </table>
    </div>
  );
}

export default Drivers;