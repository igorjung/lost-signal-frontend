import {
  CANCEL_MATCH_ENDPOINT,
  CREATE_MATCH_ENDPOINT,
  JOIN_MATCH_ENDPOINT,
} from "@/constants/endpoint";
import axiosInstance from "@/helpers/axiosInstance";
import handleError from "@/helpers/handleError";
import {
  CancelMatchResult,
  CreateMatchResponse,
  CreateMatchResult,
  JoinMatchResponse,
  JoinMatchResult,
} from "@/models/match";

export async function createMatch(): Promise<CreateMatchResult> {
  try {
    const response = await axiosInstance.post<CreateMatchResponse>(CREATE_MATCH_ENDPOINT);

    return {
      success: true,
      message: "Match created successfully",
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

export async function joinMatch(matchId: string): Promise<JoinMatchResult> {
  try {
    const response = await axiosInstance.post<JoinMatchResponse>(
      JOIN_MATCH_ENDPOINT.replace(":id", matchId),
    );

    return {
      success: true,
      message: "Match joined successfully",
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

export async function cancelMatch(matchId: string): Promise<CancelMatchResult> {
  try {
    const response = await axiosInstance.patch<{ message: string }>(
      CANCEL_MATCH_ENDPOINT.replace(":id", encodeURIComponent(matchId)),
    );
    return { success: true, message: response.data.message, status: response.status };
  } catch (error: unknown) {
    const { message, status } = handleError(error);
    return { success: false, message, status };
  }
}
