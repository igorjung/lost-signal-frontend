"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type ModalContextType = {
  isOpen: boolean;
  content: ReactNode | null;
  closeOnClickOutside: boolean;
  openModal: ({
    content,
    closeOnClickOutside,
  }: {
    content: ReactNode;
    closeOnClickOutside?: boolean;
  }) => void;
  closeModal: () => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState<ReactNode | null>(null);
  const [closeOnClickOutside, setCloseOnClickOutside] = useState(true);

  const openModal = ({
    content: modalContent,
    closeOnClickOutside = true,
  }: {
    content: ReactNode;
    closeOnClickOutside?: boolean;
  }) => {
    setCloseOnClickOutside(closeOnClickOutside);
    setContent(modalContent);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => setContent(null), 200);
  };

  return (
    <ModalContext.Provider value={{ isOpen, content, openModal, closeModal, closeOnClickOutside }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within a ModalProvider");
  return ctx;
};
