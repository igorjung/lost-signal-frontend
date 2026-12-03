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
      <span className="text-white font-pixel text-lg/7">{label}</span>
      <div className="relative">
        <input
          ref={ref}
          autoComplete={autoComplete}
          className={`h-10 w-full rounded-xs border-2 bg-background px-4 text-base text-white transition-colors placeholder:text-gray-100 hover:border-highlight focus:border-highlight active:border-highlight ${
            error ? "border-danger" : "border-gray-100"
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
              className="size-6"
              src={`/icons/${showPassword ? "visible" : "invisible"}.svg`}
              width={24}
              height={24}
            />
          </button>
        ) : null}
      </div>
      {error ? <span className="text-danger font-sans font-bold block">{error}</span> : null}
    </label>
  );
});

export default Input;
