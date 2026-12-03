import type { ButtonHTMLAttributes, ReactNode } from "react";

import { LoadingSpinner } from "./Loading";

type ButtonVariant = "primary" | "danger";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
  isLoading?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-highlight font-sans text-black hover:opacity-80 focus-visible:outline-primary",
  danger: "bg-danger font-sans text-white hover:opacity-80 focus-visible:outline-primary",
};

const Button = ({
  className = "",
  children,
  type = "button",
  variant = "primary",
  isLoading = false,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`w-full max-w-100 h-10 flex items-center justify-center rounded-xs text-lg font-bold transition-colors disabled:cursor-not-allowed
 disabled:bg-gray-100 disabled:text-600 disabled:opacity-20 cursor-pointer uppercase ${variantClasses[variant]} ${className}`}
      type={type}
      {...props}
    >
      {isLoading ? <LoadingSpinner /> : children}
    </button>
  );
};

export default Button;
