import { getSession } from '../../../lib/auth';
import UpdateProfileForm from './update-profile-form';
import { redirect } from 'next/navigation';
import PageTransition from '../../../components/ui/page-transition';
import { serverRequest } from '../../../lib/api/server-client';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
	const session = await getSession();
	if (!session) {
		redirect('/auth');
	}

	// Obtener datos del usuario desde el endpoint /me
	let user;
	try {
		const response = await serverRequest<{
			user: {
				id: string;
				email: string;
				names: string;
				lastNames?: string;
				[key: string]: unknown;
			};
		}>('/api/v1/auth/user/me', {
			method: 'GET',
		});
		user = response.user;
	} catch (error) {
		console.error('Error fetching user:', error);
		redirect('/auth');
	}

	if (!user) {
		redirect('/auth');
	}

	return (
		<PageTransition>
			<div className="pt-24 md:pt-16 space-y-6">
				<div className="space-y-2">
					<div className="text-xs leading-[17px] text-zinc-400 dark:text-slate-400">
						<span className="text-zinc-500 dark:text-slate-500">Mi Nuba</span>{' '}
						<span className="text-zinc-400 dark:text-slate-600">|</span>{' '}
						<span className="text-[#00AEB6]">Mi perfil</span>
					</div>
					<h1 className="text-xl font-bold leading-[28px] text-zinc-900 dark:text-slate-100 transition-colors">
						Actualizá tu perfil
					</h1>
				</div>
				<div className="w-full p-6 md:p-6">
					<UpdateProfileForm defaultName={user.names || ''} defaultSurname={user.lastNames || ''} />
				</div>
			</div>
		</PageTransition>
	);
}

