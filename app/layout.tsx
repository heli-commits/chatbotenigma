import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chatpod AI – תמחור",
  description: "בחר את התוכנית המתאימה לעסק שלך. צ'אטבוט AI לחנויות אונליין.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
