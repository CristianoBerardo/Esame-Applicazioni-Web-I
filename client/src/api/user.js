import { API_BASE_URL } from "../config/connections";

const logIn = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/v1/sessions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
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

export { getUserInfo, logIn, logOut };
