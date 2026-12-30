import type { Metadata, Viewport } from "next";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/gilda-display/400.css";
import "@fontsource/parisienne/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Model Manis RTL, Wig dan Aksesori Denpasar",
  description: "Wig, bunga sanggul, bros, jepit rambut, dan perhiasan di Jl. Wahidin No. 34 Denpasar. Pesan lewat WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#f4c5ce" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
