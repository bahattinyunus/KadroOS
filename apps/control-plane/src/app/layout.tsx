import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KadroOS — Hibrit Takım Kontrol Düzlemi",
  description:
    "10–15 kişilik takımlar için insan + AI ajan görev yönlendirme, onay merkezi ve AI FinOps kontrol düzlemi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className="min-h-screen bg-surface-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
