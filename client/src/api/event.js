import { API_BASE_URL } from "../config/connections";

const getRandomEvent = async (limit) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/events/random?limit=${limit}`,
      {
        credentials: "include",
      },
    );
    const events = await response.json();
    return events;
  } catch (error) {
    console.log("Error fetching random event data:", error);
  }
};

export { getRandomEvent };
