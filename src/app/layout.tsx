import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaNYAbaNi. - Fullstack Developer",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Fonts used in the Figma file: Jaro (nav/logo), Chathura (all labels), Instrument Serif (name + CV button) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Chathura&family=Chela+One&family=Instrument+Serif&family=Jaro:opsz@6..72&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
