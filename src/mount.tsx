import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { type ReactNode, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "@/components/header/header";
import { ColorThemeToggle } from "@/components/theme/mode-toggle";
import { ThemeProvider } from "@/components/theme/theme-provider";

export function mount(page: ReactNode) {
  const root = document.getElementById("root");
  if (!root) throw new Error("#root not found");
  createRoot(root).render(
    <StrictMode>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <Header />
        <ColorThemeToggle />
        {page}
      </ThemeProvider>
    </StrictMode>,
  );
}
