"use client";

import { FavoritesProvider } from "@/context/FavoritesContext";
import { Toaster } from "react-hot-toast";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <FavoritesProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.08)",
          },
        }}
      />
    </FavoritesProvider>
  );
};
