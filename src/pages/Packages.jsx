import { useEffect, useState } from "react";
import axios from "axios";

function Packages() {

  const API = import.meta.env.VITE_API_URL;

  const [packages, setPackages] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [description, setDescription] = useState("");
  const [weight, setWeight] = useState("");
  const [routeId, setRouteId] = useState("");

  const fetchPackages = async () => {

    const response = await axios.get(`${API}/packages`);

    setPackages(response.data);
  };

  const fetchRoutes = async () => {

    const response = await axios.get(`${API}/routes`);

    setRoutes(response.data);
  };

  useEffect(() => {

    fetchPackages();
    fetchRoutes();

  }, []);

  const addPackage = async (e) => {

    e.preventDefault();

    if (!description || !weight || !routeId) {
      alert("All fields required");
      return;
    }

    await axios.post(`${API}/packages`, {
      description,
      weight,
      route_id: routeId
    });

    setDescription("");
    setWeight("");
    setRouteId("");

    fetchPackages();
  };

  return (
    <div>

      <h1>Package Management</h1>

      <form onSubmit={addPackage}>

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <select
          value={routeId}
          onChange={(e) => setRouteId(e.target.value)}
        >

          <option value="">
            Select Route
          </option>

          {Array.isArray(routes) && routes.map((route) => (

            <option
              key={route[0]}
              value={route[0]}
            >
              Route #{route[0]}
            </option>

          ))}

        </select>

        <button type="submit">
          Add Package
        </button>

      </form>

    </div>
  );
}

export default Packages;