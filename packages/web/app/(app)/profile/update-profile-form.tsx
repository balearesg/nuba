'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { updateProfileAction } from '../../actions/auth';
import { Loader2, Eye, EyeOff, Lock } from 'lucide-react';
import { PasswordRequirements } from '../../../components/ui/password-requirements';

interface UpdateProfileFormProps {
	defaultName: string;
	defaultSurname: string;
}

export default function UpdateProfileForm({ defaultName, defaultSurname }: UpdateProfileFormProps) {
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);
	const [showCurrentPassword, setShowCurrentPassword] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
	const [currentPassword, setCurrentPassword] = useState('');
	const [password, setPassword] = useState('');
	const [passwordConfirm, setPasswordConfirm] = useState('');
	const [changePassword, setChangePassword] = useState(false);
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
			</div>

			{/* Sección de cambio de contraseña */}
			<div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
				<div className="flex items-center justify-between">
					<label className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
						Cambiar contraseña
					</label>
					<button
						type="button"
						onClick={() => {
							setChangePassword(!changePassword);
							if (changePassword) {
								setCurrentPassword('');
								setPassword('');
								setPasswordConfirm('');
							}
						}}
						className="text-sm text-brand hover:text-brand-600 transition-colors"
						disabled={isPending}
					>
						{changePassword ? 'Cancelar' : 'Cambiar'}
					</button>
				</div>

				{changePassword && (
					<div className="space-y-4">
						<div className="space-y-2">
							<label htmlFor="currentPassword" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
								Contraseña actual
							</label>
							<div className="relative">
								<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
								<Input
									id="currentPassword"
									name="currentPassword"
									type={showCurrentPassword ? 'text' : 'password'}
									placeholder="Ingresá tu contraseña actual"
									required={changePassword}
									disabled={isPending}
									value={currentPassword}
									onChange={(e) => setCurrentPassword(e.target.value)}
									className="rounded-[8px] pl-9 pr-9"
								/>
								<button
									type="button"
									onClick={() => setShowCurrentPassword(!showCurrentPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-slate-500 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
									aria-label={showCurrentPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
								>
									{showCurrentPassword ? (
										<EyeOff className="h-4 w-4" />
									) : (
										<Eye className="h-4 w-4" />
									)}
								</button>
							</div>
						</div>

						<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
							<div className="space-y-2">
								<label htmlFor="password" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
									Nueva contraseña
								</label>
								<div className="relative">
									<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
									<Input
										id="password"
										name="password"
										type={showPassword ? 'text' : 'password'}
										placeholder="Ingresá nueva contraseña"
										required={changePassword}
										disabled={isPending}
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										className="rounded-[8px] pl-9 pr-9"
										aria-describedby={error ? 'password-error' : undefined}
									/>
									<button
										type="button"
										onClick={() => setShowPassword(!showPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-slate-500 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
										aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
									>
										{showPassword ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								</div>
								{password && <PasswordRequirements password={password} />}
							</div>
							<div className="space-y-2">
								<label htmlFor="passwordConfirm" className="text-sm font-medium text-zinc-900 dark:text-slate-100 transition-colors">
									Reingresar contraseña
								</label>
								<div className="relative">
									<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
									<Input
										id="passwordConfirm"
										name="passwordConfirm"
										type={showPasswordConfirm ? 'text' : 'password'}
										placeholder="Volvé a ingresar tu contraseña"
										required={changePassword}
										disabled={isPending}
										value={passwordConfirm}
										onChange={(e) => setPasswordConfirm(e.target.value)}
										className="rounded-[8px] pl-9 pr-9"
										aria-describedby={error ? 'password-error' : undefined}
									/>
									<button
										type="button"
										onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-slate-500 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
										aria-label={showPasswordConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
									>
										{showPasswordConfirm ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								</div>
								{passwordConfirm && password !== passwordConfirm && (
									<p className="text-xs text-red-600 dark:text-red-400">
										Las contraseñas no coinciden
									</p>
								)}
							</div>
						</div>
					</div>
				)}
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

