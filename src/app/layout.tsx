import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export const metadata = {
  title: "Blue Buds School",
  description:
    "Blue Buds School - Excellence in education, innovation, leadership and holistic development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}