import { isAxiosError } from "axios";

import {
  GENERIC_ERROR_MESSAGE,
  GENERIC_ERROR_STATUS,
  UNAUTHORIZED_ERROR_STATUS,
} from "@/constants/error";
import { AUTH_KEY } from "@/constants/localStorage";

const handleError = (err: unknown) => {
  if (isAxiosError(err)) {
    if (err?.status === UNAUTHORIZED_ERROR_STATUS) localStorage.removeItem(AUTH_KEY);

    return {
      message: err.response?.data.message || GENERIC_ERROR_MESSAGE,
      status: err.response?.data.statusCode || GENERIC_ERROR_STATUS,
    };
  }

  return {
    message: GENERIC_ERROR_MESSAGE,
    status: GENERIC_ERROR_STATUS,
  };
};

export default handleError;
