import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

export const metadata = {
  title: {
    default: "Auralis Travel Studio",
    template: "%s | Auralis Travel Studio"
  },
  description:
    "A premium bilingual travel agency demo for study abroad, tourism, visas, flights, hotels, Hajj and Omra from Algiers.",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
