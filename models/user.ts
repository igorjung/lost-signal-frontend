export type User = {
  id: string;
  name: string;
  email: string;
};

export type CreateUserPayload = {
  name: string;
  email: string;
  password: string;
};

export type CreateUserFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type UpdateUserPayload = {
  name: string;
  email: string;
};

export type UpdateUserResponse = {
  user: User;
};

export type UpdateUserResult =
  | {
      success: true;
      message: string;
      data: UpdateUserResponse;
    }
  | {
      success: false;
      message: string;
      status: number;
    };

export type UpdateUserPasswordPayload = {
  oldPassword: string;
  password: string;
};

export type UpdateUserPasswordFormValues = {
  oldPassword: string;
  password: string;
  confirmPassword: string;
};
