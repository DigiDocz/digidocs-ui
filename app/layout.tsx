import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppThemeProvider from "./providers/AppThemeProvider";
import ThemeRegistry from "./providers/ThemeRegistry";
import LanguageProvider from "./providers/LanguageProvider";
import AuthProvider from "./providers/AuthProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DigiDocs — Smart Document Reader",
  description:
    "The modern document reader that transforms how you interact with your files. Upload, preview, translate, and organize — all in one beautiful workspace.",
  keywords: "document reader, PDF viewer, file manager, upload, preview, translate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased">
        <AppThemeProvider>
          <ThemeRegistry>
            <LanguageProvider>
              <AuthProvider>{children}</AuthProvider>
            </LanguageProvider>
          </ThemeRegistry>
        </AppThemeProvider>
      </body>
    </html>
  );
}
