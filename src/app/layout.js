import "./globals.css";

export const metadata = {
  title: "Aryana Ashraya | Empowering Lives",
  description:
    "Empowering children and underprivileged communities through education and social welfare.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}