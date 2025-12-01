import './globals.css';
import type { Metadata } from 'next';
import Header from '../components/site/header';
import Footer from '../components/site/footer';
import { Inter, Poppins, Montserrat } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins' });
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-heading' });

export const metadata: Metadata = {
	title: 'Santillana Nuba',
	description: 'Tu biblioteca educativa en la nube',
	icons: {
		icon: [
			{ url: '/brand/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
			{ url: '/brand/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
			{ url: '/brand/icons/favicon.ico', rel: 'icon' },
		],
		shortcut: '/brand/icons/favicon.ico',
		apple: '/brand/icons/apple-touch-icon.png',
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es" className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}>
			<body className="min-h-screen bg-[#f7faf9] text-zinc-900 antialiased">
				<Header />
				<main className="container pt-24 pb-8">{children}</main>
				<Footer />
			</body>
		</html>
	);
}


