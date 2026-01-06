'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../../components/site/app-header';
import Footer from '../../components/site/footer';
import PageTransition from '../../components/ui/page-transition';
import Spinner from '../../components/ui/spinner';
import { useAuth } from '../../hooks/useAuth';

export default function AppLayout({ children }: { children: React.ReactNode }) {
	const { user, loading } = useAuth();
	const router = useRouter();

	// Redirigir a /auth si no hay usuario autenticado
	useEffect(() => {
		if (!loading && !user) {
			router.push('/auth');
		}
	}, [user, loading, router]);

	const userName = user 
		? `${user.names || ''} ${user.lastNames || ''}`.trim() || 'Usuario'
		: 'Usuario';

	// Mostrar loading mientras se verifica la autenticación
	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-950">
				<div className="flex flex-col items-center justify-center">
					<Spinner size="lg" />
				</div>
			</div>
		);
	}

	// No renderizar nada si no hay usuario (se redirigirá)
	if (!user) {
		return null;
	}

	return (
		<div className="flex min-h-screen flex-col">
			<AppHeader userName={userName} />
			<main className="container flex-1 pt-20 pb-12 md:pt-20 md:pb-16">
				<PageTransition>
					{children}
				</PageTransition>
			</main>
			<Footer />
		</div>
	);
}

