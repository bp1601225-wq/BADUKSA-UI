import axios from "axios";
import { toast } from "sonner";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
  withCredentials: true,
  timeout:10000
});


// Request interceptor
API.interceptors.request.use(
(config) => {

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// Response interceptor
API.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    return Promise.reject(error);
  }
);



export const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error("Axios Error:", error.response?.data);

    const errorData = error.response?.data;

    // Handle Joi validation errors
    if (Array.isArray(errorData?.errors) && errorData.errors.length > 0) {
      errorData.errors.forEach((message: string) => {
        toast.error(message);
      });

      return errorData;
    }

    // Handle other API errors
    toast.error(
      errorData?.message ||
      errorData?.error ||
      errorData?.res ||
      error.message ||
      "Something went wrong."
    );

    return errorData;
  }

  console.error("Unexpected Error:", error);

  toast.error(
    error instanceof Error
      ? error.message
      : "An unexpected error occurred."
  );

  return null;
};

export default API;