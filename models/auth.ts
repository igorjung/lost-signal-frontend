import { User } from "./user";

export type SigninPayload = {
  email: string;
  password: string;
};

export type SigninResponse = {
  user: User;
  token: string;
};

export type SigninResult =
  | {
      success: true;
      message: string;
      data: SigninResponse;
    }
  | {
      success: false;
      message: string;
      status: number;
    };
