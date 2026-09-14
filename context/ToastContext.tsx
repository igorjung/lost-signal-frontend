"use client";

import { createContext, ReactNode, useContext } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

import Toast, { ToastType } from "@/components/ui/Toast";

interface ToastContextProps {
  showToast: (message: string, variant?: ToastType) => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const showToast = (message: string, variant: ToastType = "default") => {
    const renderToast = (content: Parameters<typeof Toast>[0]) =>
      Toast({
        ...content,
        data: { message },
      });
    const toastMethods = {
      default: toast,
      error: toast.error,
      success: toast.success,
      info: toast.info,
      warning: toast.warning,
    };
    toastMethods[variant](renderToast);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer
        position="top-center"
        autoClose={500}
        closeButton={false}
        icon={false}
        hideProgressBar
        newestOnTop
        draggable
        transition={Bounce}
        toastClassName={(context) => `custom-toast-${context?.type ?? "default"}`}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within a ToastProvider");
  return context;
}
