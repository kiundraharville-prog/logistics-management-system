import { useEffect, useState } from "react";
import axios from "axios";

function Routes() {

  const API = import.meta.env.VITE_API_URL;

  const [routes, setRoutes] = useState([]);
  const [serviceZone, setServiceZone] = useState("");
  const [routeDate, setRouteDate] = useState("");

  const fetchRoutes = async () => {

    const response = await axios.get(`${API}/routes`);

    setRoutes(response.data);
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const addRoute = async (e) => {

    e.preventDefault();

    if (!serviceZone || !routeDate) {
      alert("All fields required");
      return;
    }

    await axios.post(`${API}/routes`, {
      service_zone: serviceZone,
      route_date: routeDate
    });

    setServiceZone("");
    setRouteDate("");

    fetchRoutes();
  };

  return (
    <div>

      <h1>Route Management</h1>

      <form onSubmit={addRoute}>

        <input
          type="text"
          placeholder="Service Zone"
          value={serviceZone}
          onChange={(e) => setServiceZone(e.target.value)}
        />

        <input
          type="date"
          value={routeDate}
          onChange={(e) => setRouteDate(e.target.value)}
        />

        <button type="submit">
          Add Route
        </button>

      </form>

      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Service Zone</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {Array.isArray(routes) && routes.map((route) => (

            <tr key={route[0]}>

              <td>{route[0]}</td>
              <td>{route[1]}</td>
              <td>{route[2]}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Routes;