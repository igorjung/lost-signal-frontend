"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { UpdateUserPayload } from "@/models/user";
import { updateUser } from "@/services/user";

export default function ProfilePage() {
  const { user, updateLocalUser } = useAuth();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateUserPayload>({
    defaultValues: {
      name: "",
      email: "",
    },
    mode: "all",
  });

  const onSubmit = async (data: UpdateUserPayload) => {
    const res = await updateUser(user?.id || "", data);
    if (res.success) {
      updateLocalUser(res.data.user);
      showToast(res.message, "success");
    } else {
      setError("email", { type: "manual", message: res.message });
    }
  };

  useEffect(() => {
    if (user?.email) setValue("email", user.email);
    if (user?.name) setValue("name", user.name);
  }, [setValue, user]);

  return (
    <>
      <h1 className="font-sans font-bold text-2xl/7 lg:text-3xl/9 text-white uppercase tracking-[0.08em]">
        Edit Profile
      </h1>

      <form
        className="w-full max-w-100 flex flex-col items-center justify-center gap-4 mt-12"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          label="Name"
          placeholder="Enter your name..."
          error={errors.name?.message}
          autoComplete="name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must have at least 2 characters",
            },
          })}
        />
        <Input
          label="E-mail"
          type="email"
          placeholder="Enter your mail..."
          error={errors.email?.message}
          autoComplete="email"
          {...register("email", {
            required: "E-mail is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid e-mail",
            },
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
