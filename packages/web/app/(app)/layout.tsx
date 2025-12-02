import { getSession } from '../../lib/auth';
import { getUserById } from '../../lib/data';
import AppHeader from '../../components/site/app-header';
import Footer from '../../components/site/footer';
import PageTransition from '../../components/ui/page-transition';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
	const session = await getSession();
	const user = session ? getUserById(session.userId) : undefined;
	const userName = user ? `${user.name} ${user.surname}` : 'Usuario';

	return (
		<>
			<AppHeader userName={userName} />
			<main className="container pt-24 pb-12 md:pt-28 md:pb-16">
				<PageTransition className="-mt-24">
					{children}
				</PageTransition>
			</main>
			<Footer />
		</>
	);
}

