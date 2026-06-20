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
  const previousUserScore = await getScore();
  if (
    previousUserScore.score === null ||
    previousUserScore.score === undefined ||
    previousUserScore.score < score
  ) {
    const response = await fetch(`${API_BASE_URL}/v1/users/score`, {
      method: "PATCH",
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ score: score }),
    });

    if (!response.ok) {
      throw new Error("Failed to set score");
    }
    return response.json();
  }

  return;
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

export { getRanking, getScore, getUserInfo, logIn, logOut, setScore };
