"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { CreateUserFormValues, CreateUserPayload } from "@/models/user";
import { registerUser } from "@/services/auth";

export default function SignupPage() {
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateUserFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "all",
  });

  const onSubmit = async (data: CreateUserFormValues) => {
    const payload: CreateUserPayload = {
      name: data.name,
      email: data.email,
      password: data.password,
    };

    const res = await registerUser(payload);
    if (res.success) {
      signIn(res.data.token, res.data.user);
      showToast(res.message, "success");
      router.push("/");
    } else {
      setError("email", { type: "manual", message: res.message });
    }
  };

  return (
    <>
      <h1 className="font-display text-2xl/7 lg:text-5xl/14 text-primary uppercase tracking-[0.08em]">
        Create your account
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
          })}
        />
        <Input
          label="Repeat Password"
          type="password"
          placeholder="Create new password..."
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
          Create Account
        </Button>

        <p className="text-center text-sm leading-none">
          <span className="text-foreground">Already have an account?</span>{" "}
          <Link className="text-highlight" href="/signin">
            Sign in
          </Link>
        </p>
      </form>
    </>
  );
}
