import Header from '../../components/site/header';
import Footer from '../../components/site/footer';
import PageTransition from '../../components/ui/page-transition';

export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen flex-col">
			<Header />
			<main className="container flex-1 pt-24 pb-12 md:pt-28 md:pb-16">
				<PageTransition className='-mt-20 pt-16'>
					{children}
				</PageTransition>
			</main>
			<Footer />
		</div>
	);
}
