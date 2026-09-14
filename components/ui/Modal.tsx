"use client";

import { useEffect, useState } from "react";

import { useModal } from "@/context/ModalContext";

const Modal = () => {
  const { isOpen, content, closeOnClickOutside, closeModal } = useModal();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 flex items-end md:items-center justify-center ${
        isOpen ? "z-4" : "-z-1"
      }`}
    >
      <div
        onClick={() => closeOnClickOutside && closeModal()}
        className={`fixed inset-0 bg-gray-900/60 transition-opacity duration-200 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`relative w-full max-w-95 h-fit rounded-xl py-8 px-6 bg-border ${
          isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  );
};

export default Modal;
