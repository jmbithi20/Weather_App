import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  timeout: 12000,
});

function messageFromError(error) {
  return (
    error.response?.data?.error?.message ||
    error.message ||
    "Unable to reach the weather service."
  );
}

async function request(path, params) {
  try {
    const response = await api.get(path, { params });
    return response.data;
  } catch (error) {
    throw new Error(messageFromError(error));
  }
}

export const weatherApi = {
  current(city) {
    return request("/weather", { city });
  },
  forecast(city) {
    return request("/forecast", { city });
  },
  insights(city) {
    return request("/insights", { city });
  },
  search(city) {
    return request("/search", { city });
  },
};
