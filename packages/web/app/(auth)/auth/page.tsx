import AuthCard from '../../../components/auth/auth-card';
import PageTransition from '../../../components/ui/page-transition';

export const metadata = {
	title: 'Ingresar o Registrarme – Nuba',
};

export default function AuthPage() {
	return (
		<PageTransition>
			<AuthCard />
		</PageTransition>
	);
}


