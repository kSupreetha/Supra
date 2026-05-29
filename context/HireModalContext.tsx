"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type HireModalContextType = {
  isOpen: boolean;
  selectedPlan: string | null;
  open: (plan?: string) => void;
  close: () => void;
};

const HireModalContext = createContext<HireModalContextType>({
  isOpen: false,
  selectedPlan: null,
  open: () => {},
  close: () => {},
});

export function HireModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const open = (plan?: string) => {
    setSelectedPlan(plan ?? null);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setSelectedPlan(null);
  };

  return (
    <HireModalContext.Provider value={{ isOpen, selectedPlan, open, close }}>
      {children}
    </HireModalContext.Provider>
  );
}

export function useHireModal() {
  return useContext(HireModalContext);
}
