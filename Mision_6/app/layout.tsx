import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FavoritesProvider } from "@/components/games/favorites-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MiiWii — Enciclopedia de Nintendo Wii",
    template: "%s | MiiWii",
  },
  description:
    "Una enciclopedia digital dedicada a los videojuegos de Nintendo Wii.",
  applicationName: "MiiWii",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <FavoritesProvider>
          <div className="site-shell">
            <SiteHeader />
            <main className="site-main">{children}</main>
            <SiteFooter />
          </div>
        </FavoritesProvider>
      </body>
    </html>
  );
}
