import "./globals.css";

export const metadata = { title: "Adagu Kadai - அடகு கடை", description: "Pawn shop management system" };

export default function RootLayout({ children }) {
  return (
    <html lang="ta">
      <body>{children}</body>
    </html>
  );
}
