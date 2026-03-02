import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "FiggyFun | Kişiselleştirilmiş 3D Figürler",
    template: "%s | FiggyFun",
  },
  description: "Fotoğraflarınızdan kişiselleştirilmiş 3D koleksiyon figürleri oluşturun. Güvenli, dayanıklı ve eşsiz.",
  keywords: ["3D figür", "kişiselleştirilmiş oyuncak", "3D baskı", "koleksiyon", "hediye"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "FiggyFun",
    title: "FiggyFun | Kişiselleştirilmiş 3D Figürler",
    description: "Fotoğraflarınızdan kişiselleştirilmiş 3D koleksiyon figürleri oluşturun.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FiggyFun",
    description: "Fotoğraflarınızdan kişiselleştirilmiş 3D koleksiyon figürleri oluşturun.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <head>
        <meta name="google" content="notranslate" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={beVietnamPro.variable}>
        {children}
      </body>
    </html>
  );
}
