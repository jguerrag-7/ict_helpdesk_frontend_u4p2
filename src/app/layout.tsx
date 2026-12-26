import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import { Brand } from "@/modules/brand/domain/brand";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: Brand.name, template: `%s · ${Brand.name}` },
  description: Brand.description,
  applicationName: Brand.name,
  manifest: Brand.assets.manifest,
  icons: {
    icon: [
      { url: Brand.assets.favicon, sizes: "any" },
      { url: Brand.assets.favicon16, sizes: "16x16", type: "image/png" },
      { url: Brand.assets.favicon32, sizes: "32x32", type: "image/png" },
      { url: Brand.assets.favicon48, sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: Brand.assets.appleTouchIcon, sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: Brand.themeColor,
};

/** Estructura base de todas las páginas de la aplicación. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={poppins.variable}>
      <body className="min-h-screen bg-pagina font-sans text-sm text-cuerpo">
        <a href="#main-content" className="absolute -top-25 left-4 z-10 rounded-boton bg-superficie px-4 py-2.5 font-semibold text-marino underline focus:top-4">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
