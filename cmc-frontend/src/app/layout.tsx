import type React from "react";
import type { Metadata } from "next";
import "../styles/globals.scss";

export const metadata: Metadata = {
  title: "Colegio Médico de Corrientes",
  description: "Servicios de alta calidad para y por los médicos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
