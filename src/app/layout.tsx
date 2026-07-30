import type { Metadata } from "next";

import { AppSidebar } from "@/components/dashboard/app-sidebar";

import { Providers } from "./providers";

import "./globals.css";

export const metadata: Metadata = {
  title: "Comité | Brel",
  description: "Módulo de Comité — gestión de casos, sesiones y participantes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-background text-foreground antialiased">
        <Providers>
          <div className="flex h-screen overflow-hidden">
            <AppSidebar />
            <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
