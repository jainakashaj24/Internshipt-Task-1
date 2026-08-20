import "./globals.css";

export const metadata = {
  title: "Your Name — Full-Stack Developer Portfolio",
  description:
    "Personal portfolio showcasing full-stack projects, skills, and contact information.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-dark text-gray-100 antialiased">{children}</body>
    </html>
  );
}
