import axios from "axios";

import getAuthData from "@/helpers/getAuthData";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const authData = getAuthData();
      if (authData?.accessToken) {
        config.headers["Authorization"] = `Bearer ${authData?.accessToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
