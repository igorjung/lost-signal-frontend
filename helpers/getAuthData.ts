/* eslint-disable unused-imports/no-unused-vars */
import { AUTH_KEY } from "@/constants/localStorage";

const getAuthData = () => {
  try {
    const authData = localStorage.getItem(AUTH_KEY);
    const { accessToken, user } = JSON.parse(authData || "");
    if (accessToken && user) return { accessToken, user };
    return null;
  } catch (err) {
    return null;
  }
};

export default getAuthData;
