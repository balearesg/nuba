import { getSession } from '../../../lib/auth';
import { getUserById } from '../../../lib/data';
import UpdateProfileForm from './update-profile-form';
import { redirect } from 'next/navigation';
import PageTransition from '../../../components/ui/page-transition';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
	const session = await getSession();
	if (!session) {
		redirect('/auth');
	}

	const user = getUserById(session.userId);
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
					<UpdateProfileForm defaultName={user.name} defaultSurname={user.surname} />
				</div>
			</div>
		</PageTransition>
	);
}

