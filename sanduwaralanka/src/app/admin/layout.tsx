import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel | Sanduwara Lanka",
  description: "Content management for Sanduwara Lanka website",
  robots: "noindex, nofollow",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="min-h-screen bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}