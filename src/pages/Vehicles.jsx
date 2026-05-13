import { useEffect, useState } from "react";
import axios from "axios";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [plate, setPlate] = useState("");
  const [model, setModel] = useState("");

  const API = import.meta.env.VITE_API_URL;

  const fetchVehicles = async () => {
    const response = await axios.get(`${API}/vehicles`);
    console.log(response.data);
    setVehicles(response.data);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const addVehicle = async (e) => {
    e.preventDefault();

    await axios.post(`${API}/vehicles`, {
      license_plate: plate,
      model
    });

    setPlate("");
    setModel("");

    fetchVehicles();
  };

  return (
    <div>
      <h1>Vehicle Management</h1>

      <form onSubmit={addVehicle}>
        <input
          type="text"
          placeholder="License Plate"
          value={plate}
          onChange={(e) => setPlate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <button type="submit">Add Vehicle</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Plate</th>
            <th>Model</th>
          </tr>
        </thead>

        <tbody>

  {Array.isArray(vehicles) ? (

    vehicles.map((vehicle) => (

      <tr key={vehicle[0]}>

        <td>{vehicle[0]}</td>
        <td>{vehicle[1]}</td>
        <td>{vehicle[2]}</td>

      </tr>

    ))

  ) : (

    <tr>
      <td colSpan="3">No vehicles found</td>
    </tr>

  )}

</tbody>
      </table>
    </div>
  );
}

export default Vehicles;