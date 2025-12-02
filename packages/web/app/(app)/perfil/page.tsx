import { getSession } from '../../../lib/auth';
import { getUserById } from '../../../lib/data';
import UpdateProfileForm from './update-profile-form';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function PerfilPage() {
	const session = await getSession();
	if (!session) {
		redirect('/auth');
	}

	const user = getUserById(session.userId);
	if (!user) {
		redirect('/auth');
	}

	return (
		<div className="pt-24 space-y-6">
			<div className="space-y-1">
				<div className="text-xs leading-[17px] text-zinc-400">
					<span className="text-zinc-500">Mi Nuba</span>{' '}
					<span className="text-zinc-400">|</span>{' '}
					<span className="text-[#2e7dd3]">Mi perfil</span>
				</div>
			</div>
			<div className="mx-auto max-w-xl rounded-lg bg-white p-6 shadow-card">
				<h1 className="mb-6 text-xl font-bold leading-[28px] text-zinc-900">
					Actualizá tu perfil
				</h1>
				<UpdateProfileForm defaultName={user.name} defaultSurname={user.surname} />
			</div>
		</div>
	);
}


