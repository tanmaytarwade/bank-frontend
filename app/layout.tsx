// app/layout.tsx
import './globals.css';  // optional: your global css import

export const metadata = {
  title: 'Bank Management System',
  description: 'Manage customers and more',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* You can put meta tags here or use Next.js Head component */}
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}