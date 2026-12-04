import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanya Fontanilla — Full-Stack Developer",
  description:
    "Full-stack developer from Samal Island building useful web apps with Next.js, TypeScript, and Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
