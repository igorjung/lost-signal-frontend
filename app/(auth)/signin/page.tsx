"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { SigninPayload } from "@/models/auth";
import { login } from "@/services/auth";

export default function SigninPage() {
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = useForm<SigninPayload>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "all",
  });

  const onSubmit = async (data: SigninPayload) => {
    const res = await login(data);
    if (res.success) {
      signIn(res.data.token, res.data.user);
      showToast(res.message, "success");
      router.push("/");
    } else {
      setError("email", { type: "manual", message: res.message });
      setError("password", { type: "manual", message: res.message });
    }
  };

  return (
    <>
      <Image src="/logos/logo_sm.png" alt="Logo" width={193} height={120} />
      <h1 className="w-full text-white font-sans text-4xl font-bold text-center">LOG IN</h1>
      <form
        className="w-full max-w-100 mx-auto flex flex-col items-center justify-center gap-6 mt-12"
        onSubmit={handleSubmit(onSubmit)}
      >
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
          })}
        />
        <div className="flex flex-col w-full gap-3">
          <Button
            className="w-full"
            disabled={isSubmitting || !isValid}
            type="submit"
            isLoading={isSubmitting}
          >
            SUBMIT
          </Button>
          <p className="text-white font-sans text-sm text-center">
            <span className="text-foreground">New here?</span>{" "}
            <Link className="text-highlight font-bold" href="/signup">
              Create an account
            </Link>
          </p>
        </div>
      </form>
    </>
  );
}
