import type { Metadata } from "next";
import { Chathura, Instrument_Serif, Jaro } from "next/font/google";
import "./globals.css";

const chathura = Chathura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-titles",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const jaro = Jaro({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jaro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanya Fontanilla | Portfolio",
  description:
    "Full-stack developer from Samal Island building useful web apps with Next.js, TypeScript, and Supabase.",
  openGraph: {
    title: "Tanya Fontanilla | Portfolio",
    description:
      "Full-stack developer from Samal Island building useful web apps with Next.js, TypeScript, and Supabase.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${chathura.variable} ${instrumentSerif.variable} ${jaro.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.dataset.theme='dark'}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
