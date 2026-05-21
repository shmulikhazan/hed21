import type { Metadata } from "next";
import { Noto_Sans_Hebrew } from "next/font/google";
import "./globals.css";

const font = Noto_Sans_Hebrew({
  subsets: ["hebrew"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "הד | טכנאי תקשורת ורשתות | שרון, מרכז וצפון",
  description:
    "הד — טכנאי תקשורת ורשתות עם 15 שנות ניסיון, 10 מהן בסלקום. אינטרנט, WiFi, נקודות רשת, סיבים אופטיים. זמינות גבוהה — מהיום להיום.",
  keywords: [
    "טכנאי אינטרנט",
    "טכנאי רשתות",
    "התקנת נקודות רשת",
    "פתרון בעיות WiFi",
    "ארון תקשורת",
    "טכנאי תקשורת עצמאי",
    "סיבים אופטיים",
    "טכנאי תקשורת שרון",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${font.className} antialiased`}>{children}</body>
    </html>
  );
}
