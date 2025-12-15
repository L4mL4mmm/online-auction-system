import axios from "axios";
import { mockContactResponse } from "./mock/data";

const VITE_API = import.meta.env.VITE_API;
const useMock = import.meta.env.VITE_USE_MOCK === "true";
const mockDelay = async (value) => value;

export const sendMessage = async (formData) => {
  try {
    if (useMock) return mockDelay(mockContactResponse);

    const res = await axios.post(`${VITE_API}/contact`, formData);
    return res.data;
  } catch (error) {
    console.log(error?.response?.data?.error || "Something went wrong");
    throw error;
  }
};