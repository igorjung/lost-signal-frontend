import { UPDATE_USER_ENDPOINT, UPDATE_USER_PASSWORD_ENDPOINT } from "@/constants/endpoint";
import axiosInstance from "@/helpers/axiosInstance";
import handleError from "@/helpers/handleError";
import {
  UpdateUserPasswordPayload,
  UpdateUserPayload,
  UpdateUserResponse,
  UpdateUserResult,
} from "@/models/user";

export async function updateUser(
  id: string,
  payload: UpdateUserPayload,
): Promise<UpdateUserResult> {
  try {
    const response = await axiosInstance.put<UpdateUserResponse>(
      UPDATE_USER_ENDPOINT.replace(":id", id),
      payload,
    );

    return {
      success: true,
      message: "User updated successfully",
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

export async function updateUserPassword(
  id: string,
  payload: UpdateUserPasswordPayload,
): Promise<UpdateUserResult> {
  try {
    const response = await axiosInstance.patch<UpdateUserResponse>(
      UPDATE_USER_PASSWORD_ENDPOINT,
      payload,
    );

    return {
      success: true,
      message: "User password updated successfully",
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
