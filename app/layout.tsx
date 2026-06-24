import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jihed Hassine | Portfolio",
  description: "Computer Science Student at ISSAT Sousse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" style={{ overflowY: 'auto' }}>
      <body style={{ minHeight: '100vh', overflowY: 'auto', overflowX: 'hidden', backgroundColor: '#010e16', color: 'white' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}