import { LOGIN_ENDPOINT, REGISTER_ENDPOINT } from "@/constants/endpoint";
import axiosInstance from "@/helpers/axiosInstance";
import handleError from "@/helpers/handleError";
import { SigninPayload, SigninResponse, SigninResult } from "@/models/auth";
import { CreateUserPayload } from "@/models/user";

export async function registerUser(payload: CreateUserPayload): Promise<SigninResult> {
  try {
    const response = await axiosInstance.post<SigninResponse>(REGISTER_ENDPOINT, payload);

    return {
      success: true,
      message: "User created successfully",
      data: response.data,
    };
  } catch (error: unknown) {
    const { message, status } = handleError(error);

    return {
      success: false,
      message,
      status,
    };
  }
}

export async function login(payload: SigninPayload): Promise<SigninResult> {
  try {
    const response = await axiosInstance.post<SigninResponse>(LOGIN_ENDPOINT, payload);

    return {
      success: true,
      message: "Welcome back!",
      data: response.data,
    };
  } catch (error: unknown) {
    const { message, status } = handleError(error);

    return {
      success: false,
      message,
      status,
    };
  }
}
