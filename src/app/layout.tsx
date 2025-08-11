import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppProvider } from '@/context/app-context';
import { LanguageProvider } from '@/hooks/use-language';
import { AuthProvider } from '@/context/auth-context';

export const metadata: Metadata = {
  title: 'AI ChatBuilder',
  description: 'Build, train, and deploy your custom chatbot.',
};

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { [key: string]: string | string[] | undefined };
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <AppProvider>
            <LanguageProvider>
              {children}
              <Toaster />
            </LanguageProvider>
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
