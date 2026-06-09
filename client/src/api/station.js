import { API_BASE_URL } from "../config/connections";

const getStation = async (stationId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/stations/${stationId}`, {
      credentials: "include",
    });
    const station = await response.json();
    return station;
  } catch (error) {
    console.log("Error fetching station data:", error);
  }
};

export { getStation };
