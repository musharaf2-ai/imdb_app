import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "IMDB Clone",
  description: "Movie Database built with Next.js 14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto px-4">{children}</main>
      </body>
    </html>
  );
}
