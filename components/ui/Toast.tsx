"use client";

import Image from "next/image";
import { ToastContentProps } from "react-toastify";

type ToastData = {
  message: string;
};

export type ToastType = "error" | "success" | "default" | "info" | "warning";

const Toast = ({ data, closeToast }: ToastContentProps) => {
  const { message } = data as ToastData;

  return (
    <div className="flex items-center h-full w-full justify-between px-6 py-4 rounded-lg gap-4">
      <span className="text-black">{message}</span>
      <button type="button" className="size-auto cursor-pointer" onClick={closeToast}>
        <Image src="/icons/close-dark.svg" alt="Close" width={24} height={24} />
      </button>
    </div>
  );
};

export default Toast;
