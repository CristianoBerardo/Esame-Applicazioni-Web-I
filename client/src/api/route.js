import { API_BASE_URL } from "../config/connections";

const getRoutes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/routes`, {
      credentials: "include",
    });
    const routes = await response.json();
    if (response.ok) {
      return routes;
    } else {
      throw routes.error;
    }
  } catch (error) {
    console.log("Error fetching routes data:", error);
  }
};

export { getRoutes };
