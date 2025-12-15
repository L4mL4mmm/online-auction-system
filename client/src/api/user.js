import axios from "axios";
import { mockLoginHistory } from "./mock/data";

const VITE_API = import.meta.env.VITE_API;
const useMock = import.meta.env.VITE_USE_MOCK === "true";
const mockDelay = async (value) => value;

export const changePassword = async (formData) => {
  try {
    if (useMock) return mockDelay({ message: "Password updated (mock)" });

    const res = await axios.patch(`${VITE_API}/user`, formData, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log(error?.response?.data?.error || "Can't update password");
    throw error;
  }
};


export const loginHistory = async () => {
  try {
    if (useMock) return mockDelay(mockLoginHistory);

    const res = await axios.get(`${VITE_API}/user/logins`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log(error?.response?.data?.error || "Can't show login history");
    throw error;
  }
};