"use client";

import Image from "next/image";
import {
  type ChangeEventHandler,
  type FocusEventHandler,
  forwardRef,
  useId,
  useState,
} from "react";

type InputProps = {
  label: string;
  error?: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  autoComplete?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    type = "text",
    placeholder,
    value,
    defaultValue,
    name,
    autoComplete,
    onChange,
    onBlur,
  },
  ref,
) {
  const id = useId();
  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <label className="w-full flex flex-col text-left gap-2">
      <span className="text-xl/7 lg:text-2xl/8 text-foreground">{label}</span>
      <div className="relative">
        <input
          ref={ref}
          autoComplete={autoComplete}
          className={`h-10 w-full max-w-100 rounded-lg border bg-foreground px-4 text-base text-black outline-none transition-colors placeholder:text-gray focus:border-highlight ${
            error ? "border-error" : "border-border"
          } ${isPassword ? "pr-10" : ""}`}
          defaultValue={defaultValue}
          id={id}
          name={name}
          onBlur={onBlur}
          onChange={onChange}
          placeholder={placeholder}
          type={inputType}
          value={value}
        />
        {isPassword ? (
          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-3 flex items-center justify-center cursor-pointer"
            onClick={() => setShowPassword((current) => !current)}
            type="button"
          >
            <Image
              alt=""
              aria-hidden="true"
              className="size-3.5"
              src={`/icons/${showPassword ? "lock-open" : "lock"}.svg`}
              width={14}
              height={14}
            />
          </button>
        ) : null}
      </div>
      {error ? <span className="mt-1 block text-sm text-error">{error}</span> : null}
    </label>
  );
});

export default Input;
