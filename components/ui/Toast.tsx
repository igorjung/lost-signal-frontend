"use client";

import Image from "next/image";
import { ToastContentProps } from "react-toastify";

type ToastData = {
  message: string;
};

export type ToastType = "error" | "success" | "default" | "info" | "warning";

const variantClasses: Record<ToastType, string> = {
  error: "text-white",
  success: "text-highlight",
  default: "text-white",
  info: "text-black",
  warning: "text-black",
};

const Toast = ({ data, toastProps, closeToast }: ToastContentProps) => {
  const { message } = data as ToastData;
  const variant = toastProps.type;

  return (
    <div className="flex items-center h-full w-full justify-between px-6 py-4 rounded-lg gap-4">
      <span className={`${variantClasses[variant]}`}>{message}</span>
      <button type="button" className="h-4 w-4 cursor-pointer" onClick={closeToast}>
        <Image src="/icons/xmark.svg" alt="Close" width={16} height={16} />
      </button>
    </div>
  );
};

export default Toast;
