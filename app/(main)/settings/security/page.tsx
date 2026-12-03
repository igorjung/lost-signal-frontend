"use client";

import { useForm } from "react-hook-form";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { UpdateUserPasswordFormValues, UpdateUserPasswordPayload } from "@/models/user";
import { updateUserPassword } from "@/services/user";

export default function SecurityPage() {
  const { user, updateLocalUser } = useAuth();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateUserPasswordFormValues>({
    defaultValues: {
      oldPassword: "",
      password: "",
    },
    mode: "all",
  });

  const onSubmit = async (data: UpdateUserPasswordFormValues) => {
    const payload: UpdateUserPasswordPayload = {
      oldPassword: data.oldPassword,
      password: data.password,
    };

    const res = await updateUserPassword(user?.id || "", payload);
    if (res.success) {
      updateLocalUser(res.data.user);
      showToast(res.message, "success");
      reset();
    } else {
      setError("oldPassword", { type: "manual", message: res.message });
    }
  };

  return (
    <>
      <h1 className="font-sans font-bold text-2xl/7 lg:text-3xl/9 text-white uppercase tracking-[0.08em]">
        Security
      </h1>

      <form
        className="w-full max-w-100 flex flex-col items-center justify-center gap-4 mt-12"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          label="Old Password"
          type="password"
          placeholder="Enter your old password..."
          error={errors.oldPassword?.message}
          autoComplete="new-password"
          {...register("oldPassword", {
            required: "Old password is required",
          })}
        />
        <Input
          label="Password"
          type="password"
          placeholder="Create new password..."
          error={errors.password?.message}
          autoComplete="new-password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must have at least 6 characters",
            },
            maxLength: {
              value: 30,
              message: "Password must have at most 30 characters",
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W+).{6,30}$/,
              message:
                "Password must contain at least one lowercase letter, one uppercase letter, one digit, one special character and have between 6 and 30 characters",
            },
            validate: (value) =>
              value !== getValues("oldPassword") ||
              "New password must be different from old password",
          })}
        />
        <Input
          label="Repeat Password"
          type="password"
          placeholder="Confirm new password..."
          error={errors.confirmPassword?.message}
          autoComplete="new-password"
          {...register("confirmPassword", {
            required: "Confirm password is required",
            validate: (value) => value === getValues("password") || "Passwords must match",
          })}
        />

        <Button
          className="mt-4 w-full"
          disabled={isSubmitting || !isValid}
          type="submit"
          isLoading={isSubmitting}
        >
          Submit
        </Button>
      </form>
    </>
  );
}
