'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { updateProfileAction } from '../../../app/actions/auth';
import { Loader2 } from 'lucide-react';

interface UpdateProfileFormProps {
	defaultName: string;
	defaultSurname: string;
}

export default function UpdateProfileForm({ defaultName, defaultSurname }: UpdateProfileFormProps) {
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);
	const router = useRouter();

	const handleSubmit = async (formData: FormData) => {
		setError(null);
		setSuccess(false);

		startTransition(async () => {
			const result = await updateProfileAction(formData);
			if (result?.error) {
				setError(result.error);
			} else {
				setSuccess(true);
				// Redirigir al dashboard después de guardar exitosamente
				setTimeout(() => {
					router.push('/dashboard');
				}, 500);
			}
		});
	};

	return (
		<form action={handleSubmit} className="space-y-6">
			{error && (
				<div className="rounded-lg bg-red-50 border border-red-200 p-3" role="alert">
					<p className="text-sm text-red-600">{error}</p>
				</div>
			)}
			{success && (
				<div className="rounded-lg bg-green-50 border border-green-200 p-3" role="alert">
					<p className="text-sm text-green-600">¡Perfil actualizado correctamente!</p>
				</div>
			)}

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="space-y-2">
					<label htmlFor="name" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
						Nombre
					</label>
					<Input
						id="name"
						name="name"
						defaultValue={defaultName}
						required
						disabled={isPending}
						className="rounded-[8px]"
					/>
				</div>
				<div className="space-y-2">
					<label htmlFor="surname" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
						Apellido
					</label>
					<Input
						id="surname"
						name="surname"
						defaultValue={defaultSurname}
						required
						disabled={isPending}
						className="rounded-[8px]"
					/>
				</div>
				<div className="space-y-2">
					<label htmlFor="password" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
						Contraseña
					</label>
					<Input
						id="password"
						name="password"
						type="password"
						placeholder="Ingresá nueva contraseña"
						required
						disabled={isPending}
						minLength={6}
						className="rounded-[8px]"
						aria-describedby={error ? 'password-error' : undefined}
					/>
				</div>
				<div className="space-y-2">
					<label htmlFor="passwordConfirm" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
						Reingresar contraseña
					</label>
					<Input
						id="passwordConfirm"
						name="passwordConfirm"
						type="password"
						placeholder="Volvé a ingresar tu contraseña"
						required
						disabled={isPending}
						minLength={6}
						className="rounded-[8px]"
						aria-describedby={error ? 'password-error' : undefined}
					/>
				</div>
			</div>
			<div className="flex items-center justify-end gap-3 pt-4">
				<Button
					variant="outline"
					type="button"
					onClick={() => {
						if (window.history.length > 1) {
							router.back();
						} else {
							router.push('/dashboard');
						}
					}}
					className="rounded-[8px]"
					disabled={isPending}
				>
					Cancelar
				</Button>
				<Button type="submit" className="rounded-[8px]" disabled={isPending}>
					{isPending ? (
						<>
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							Guardando...
						</>
					) : (
						'Guardar'
					)}
				</Button>
			</div>
		</form>
	);
}

