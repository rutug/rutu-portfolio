import localFont from 'next/font/local';
import "./globals.css";
import Cursor from "./components/Cursor";
import Footer from "./components/Footer";
import NavigationBar from "./components/NavBar";
import ProfileBar from "./components/ProfileBar";
import { SITE_URL } from "./constants";

// Kept in the project, so builds don't wait for Google Fonts or fail when it can't be reached.
const openSans = localFont({
  src: './fonts/open-sans-latin.woff2', // Open Sans (OFL licence), Latin letters, every weight
  weight: '300 800',
  display: 'swap',
});

const title = "Rutwek Hirwe | Software Developer and Consultant";
const description =
  "Rutwek Hirwe is a software developer and consultant in Pune who solves business problems with AI agents, automation and full-stack software.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: "%s | Rutwek Hirwe", default: title },
  description,
  openGraph: { title, description, url: "/", siteName: "Rutwek Hirwe", type: "website", images: ["/projects/tripper.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        <div className="relative flex flex-col min-h-dvh">
          <NavigationBar />
          <ProfileBar />
          <main className="flex flex-grow flex-col [&>*]:w-full">
            {children}
          </main>
          <Footer />
        </div>
        <Cursor />
      </body>
    </html>
  );
}