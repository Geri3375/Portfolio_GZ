import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata: Metadata = { title: "Gerold Zbinden", description: "Senior UX Designer" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("theme");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch { /* Use the system preference when storage is unavailable. */ }
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
