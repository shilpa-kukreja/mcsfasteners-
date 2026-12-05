import { archivo, inter, jetbrainsMono } from '@/lib/fonts';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';
import FloatingEnquiryWidget from '@/components/enquiry/FloatingEnquiryWidget';

export const metadata = {
  title: 'MCS Fasteners — Precision Fasteners Since 1993',
  description:
    'Automotive fasteners manufacturer since 1993. Standard and custom fasteners from Jhajjar and Manesar, India.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <FloatingEnquiryWidget/>
        <Footer />
      </body>
    </html>
  );
}