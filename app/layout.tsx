import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlowCapture",
  description: "Le formulaire qui transforme un visiteur en prospect qualifié, appel réservé ou client payant.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
