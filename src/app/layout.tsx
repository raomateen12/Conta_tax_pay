import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryProvider } from '@/components/providers/query-provider';
import '@/styles/globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Contataxpay - Modern Accounting, Automated and Ready for the World',
  description:
    'Contataxpay is your digital platform for seamless accounting in 50+ countries. Automate invoices, track finances, and stay compliant.',
  authors: [{ name: 'Contataxpay' }],
  openGraph: {
    title: 'Contataxpay - Modern Accounting Platform',
    description:
      'Seamless accounting in all European and non-European countries. Automate invoices, track finances, and stay compliant.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Contataxpay',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={plusJakartaSans.className}>
        <QueryProvider>
          <TooltipProvider>
            {children}
            <Toaster />
            <Sonner />
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
