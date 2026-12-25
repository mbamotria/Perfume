import Navbar from './Navbar';

export default function Layout({
  children,
  showNavbar = true,
}: {
  children: React.ReactNode;
  showNavbar?: boolean;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-rose-800 font-body antialiased">
        {showNavbar && <Navbar />}
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}