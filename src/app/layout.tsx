import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from '@/components/Providers'
import { ThemeProviders } from '@/components/ThemeProvider'
import Header from '@/components/Header'
import AuthWrapper from '@/components/AuthWrapper'

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bella Vista Restaurant",
  description: "Experience fine dining with our exquisite menu and talented chefs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProviders>
          <Providers>
            <AuthWrapper>
              <Header />
              <main>{children}</main>
            </AuthWrapper>
          </Providers>
        </ThemeProviders>
      </body>
    </html>
  );
}
