import type { Metadata } from "next";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phan Hoàng Minh — Vận tải đường bộ & Cung ứng vật liệu",
  description: "Hơn 10 năm vận tải đường bộ, cung ứng nguyên vật liệu cho các dự án trọng điểm như Sân bay quốc tế Long Thành.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
