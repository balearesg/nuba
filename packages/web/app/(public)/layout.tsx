import Header from '../../components/site/header';
import Footer from '../../components/site/footer';
import PageTransition from '../../components/ui/page-transition';

export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<Header />
			<main className="container pt-24 pb-12 md:pt-28 md:pb-16">
				<PageTransition className='-mt-20 pt-16'>
					{children}
				</PageTransition>
			</main>
			<Footer />
		</>
	);
}
