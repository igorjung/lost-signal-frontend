import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "link";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
  isLoading?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-foreground hover:opacity-80 focus-visible:outline-primary",
  secondary: "bg-secondary text-foreground hover:opacity-80 focus-visible:outline-primary",
  link: "bg-transparent p-0 text-highlight hover:text-foreground focus-visible:outline-primary",
};

const Button = ({
  className = "",
  children,
  type = "button",
  variant = "secondary",
  isLoading = false,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`inline-flex h-10 items-center justify-center rounded-lg px-4 text-lg/6 lg:text-xl/7 font-semibold leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer ${variantClasses[variant]} ${className}`}
      type={type}
      {...props}
    >
      {isLoading ? (
        <div className="size-5 animate-spin rounded-full border-3 border-white border-t-transparent"></div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
