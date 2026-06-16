import { API_BASE_URL } from "../config/connections";

const logIn = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/v1/sessions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
};

const logOut = async () => {
  const response = await fetch(`${API_BASE_URL}/v1/sessions`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }
};

// ! Da capire se serva o meno
const getUserInfo = async () => {
  const response = await fetch(`${API_BASE_URL}/v1/sessions`, {
    credentials: "include",
  });
  const user = await response.json();
  if (response.ok) {
    return user;
  } else {
    throw user.error;
  }
};

const getRanking = async () => {
  const response = await fetch(`${API_BASE_URL}/v1/users/rank`, {
    credentials: "include",
  });
  const ranking = await response.json();
  if (response.ok) {
    return ranking;
  } else {
    throw ranking.error;
  }
};

const setScore = async ({ score }) => {
  const previousUserScore = await getUserInfo().then((user) => user.score);
  const newScore = score + previousUserScore;
  console.log("Setting new score:", newScore);
  const response = await fetch(`${API_BASE_URL}/v1/users/score`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ score: newScore }),
  });

  if (!response.ok) {
    throw new Error("Failed to set score");
  }
  console.log("Score updated successfully");
  return response.json();
};

const getScore = async () => {
  const response = await fetch(`${API_BASE_URL}/v1/users/score`, {
    credentials: "include",
    cache: "no-store", 
  });
  const score = await response.json();
  if (response.ok) {
    return score;
  } else {
    throw score.error;
  }
};

export { getRanking, getUserInfo, logIn, logOut, setScore, getScore };
