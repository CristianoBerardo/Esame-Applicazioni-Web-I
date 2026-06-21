import { API_BASE_URL } from "../config/connections";

const getGame = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/game/start`, {
      credentials: "include",
    });

    if (!response.ok) {
      console.log("Error fetching game data");
    }

    return response.json();
  } catch (error) {
    console.log("Error fetching game data:", error);
  }
};

export { getGame };
