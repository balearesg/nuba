import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { getSession } from '../../../lib/auth';
import { getUserById } from '../../../lib/data';

export const dynamic = 'force-dynamic';

export default async function PerfilPage() {
	const session = await getSession();
	const user = session ? getUserById(session.userId) : undefined;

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
				<form className="space-y-4">
					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div className="space-y-2">
							<label className="text-sm font-medium text-zinc-900">
								Nombre
							</label>
							<Input
								name="name"
								defaultValue={user?.name || ''}
								className="h-10 rounded-lg border border-zinc-300 bg-zinc-50"
							/>
						</div>
						<div className="space-y-2">
							<label className="text-sm font-medium text-zinc-900">
								Apellido
							</label>
							<Input
								name="surname"
								defaultValue={user?.surname || ''}
								className="h-10 rounded-lg border border-zinc-300 bg-zinc-50"
							/>
						</div>
					</div>
					<div className="space-y-2">
						<label className="text-sm font-medium text-zinc-900">
							Contraseña
						</label>
						<Input
							name="password"
							type="password"
							placeholder="Ingresá nueva contraseña"
							className="h-10 rounded-lg border border-zinc-300 bg-zinc-50"
						/>
					</div>
					<div className="space-y-2">
						<label className="text-sm font-medium text-zinc-900">
							Reingresar contraseña
						</label>
						<Input
							name="passwordConfirm"
							type="password"
							placeholder="Volvé a ingresar tu contraseña"
							className="h-10 rounded-lg border border-zinc-300 bg-zinc-50"
						/>
					</div>
					<div className="flex items-center justify-end gap-3 pt-2">
						<Button
							variant="outline"
							type="button"
							className="rounded-lg"
						>
							Cancelar
						</Button>
						<Button type="submit" className="rounded-lg">
							Guardar
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
}


