export const metadata = {
  title: "Susu Platform",
  description: "Susu SaaS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
