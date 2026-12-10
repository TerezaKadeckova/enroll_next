import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css"; // Tady se načítá váš Tailwind

export const metadata = {
  title: "Enroll CZ",
  description: "Enroll CZ spol. s r.o.",
  icons: {
    icon: "/images/favicon_enroll.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body className="min-h-screen bg-brand-primary text-brand-light flex flex-col w-full antialiased">
        
        {/* Horní navigační lišta */}
        <Navbar />

        {/* Hlavní obsah stránek – nahrazuje starý Outlet */}
        <main className="flex-grow w-full flex flex-col justify-center">
          {children}
        </main>

        {/* Patička webu */}
        <Footer />

      </body>
    </html>
  );
}