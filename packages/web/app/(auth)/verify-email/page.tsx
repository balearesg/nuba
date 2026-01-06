'use client';

import { useState, useEffect, useTransition, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { resetPasswordAction } from '../../actions/auth';
import { Lock, Loader2, ArrowLeft, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { Logo } from '../../../components/ui/logo';
import { login } from '../../../lib/api/auth-browser';
import { logout } from '../../../lib/api/auth-browser';

function VerifyEmailForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [isPending, startTransition] = useTransition();
	
	const token = searchParams?.get('token') || null;
	const email = searchParams?.get('email') || null;

	const [formData, setFormData] = useState({
		password: '',
		passwordConfirm: '',
	});
	const [errors, setErrors] = useState<{
		password?: string;
		passwordConfirm?: string;
	}>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [isSuccess, setIsSuccess] = useState(false);
	const [showPassword, setShowPassword] = useState<{ password: boolean; passwordConfirm: boolean }>({
		password: false,
		passwordConfirm: false,
	});

	useEffect(() => {
		if (!token) {
			setSubmitError('El enlace de recuperación es inválido. Por favor, solicita uno nuevo.');
		}
	}, [token]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		// Clear error when user starts typing
		if (errors[name as keyof typeof errors]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
		setSubmitError(null);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitError(null);
		setErrors({});

		if (!token) {
			setSubmitError('El enlace de recuperación es inválido. Por favor, solicita uno nuevo.');
			return;
		}

		// Validate passwords match
		if (formData.password !== formData.passwordConfirm) {
			setErrors({
				passwordConfirm: 'Las contraseñas no coinciden',
			});
			return;
		}

		const formDataObj = new FormData();
		formDataObj.append('token', token);
		formDataObj.append('password', formData.password);
		formDataObj.append('passwordConfirm', formData.passwordConfirm);

		startTransition(async () => {
			const result = await resetPasswordAction(formDataObj);
			
			if (result.success) {
				setIsSuccess(true);
				
				// Clear any old cookies and localStorage before auto-login
				await logout();
				
				// Auto-login with the new password if email is available
				if (email) {
					try {
						// Small delay to ensure password is fully updated in database
						await new Promise((resolve) => setTimeout(resolve, 500));
						
						await login({
							email,
							password: formData.password,
						});
						
						// Redirect to dashboard
						setTimeout(() => {
							router.push('/dashboard');
							router.refresh();
						}, 1500);
					} catch (loginError: any) {
						// If auto-login fails, redirect to login page
						console.error('Auto-login failed:', loginError);
						setTimeout(() => {
							router.push('/auth');
						}, 2000);
					}
				} else {
					// If no email, redirect to login
					setTimeout(() => {
						router.push('/auth');
					}, 2000);
				}
			} else {
				setSubmitError(result.error || 'Error al restablecer la contraseña');
			}
		});
	};

	const onBackdropClick = () => {
		router.push('/auth');
	};

	// Success state
	if (isSuccess) {
		return (
			<div
				className="fixed inset-0 z-50"
				style={{
					position: 'fixed',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<div className="absolute inset-0 bg-slate-950/40" onClick={onBackdropClick} />
				<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

				<div className="relative z-10 w-[520px] max-w-[92vw] rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-xl transition-colors">
					{/* Logo */}
					<div className="mb-3 flex justify-center">
						<Logo variant="nuba" width={150} height={34} />
					</div>

					<div className="text-center">
						{/* Success Icon */}
						<div className="mb-6 flex justify-center">
							<div className="rounded-full bg-green-100 dark:bg-green-900/20 p-4">
								<CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
							</div>
						</div>

						{/* Title */}
						<h1 className="mb-2 text-xl font-bold leading-[28px] text-zinc-900 dark:text-slate-100 transition-colors">
							Contraseña restablecida
						</h1>
						<p className="mb-6 text-sm text-zinc-600 dark:text-slate-300 transition-colors">
							{email 
								? 'Tu contraseña ha sido restablecida. Iniciando sesión...'
								: 'Tu contraseña ha sido restablecida exitosamente.'}
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div
			className="fixed inset-0 z-50"
			style={{
				position: 'fixed',
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div className="absolute inset-0 bg-slate-950/40" onClick={onBackdropClick} />
			<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

			<div className="relative z-10 w-[520px] max-w-[92vw] rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-xl transition-colors">
				{/* Logo */}
				<div className="mb-3 flex justify-center">
					<Logo variant="nuba" width={150} height={34} />
				</div>

				{/* Back button */}
				<button
					type="button"
					onClick={() => router.push('/auth')}
					className="mb-4 flex items-center gap-2 text-sm text-zinc-600 dark:text-slate-300 hover:text-zinc-900 dark:hover:text-slate-100 transition-colors"
				>
					<ArrowLeft className="h-4 w-4" />
					Volver a ingresar
				</button>

				{/* Title */}
				<h1 className="mb-2 text-xl font-bold leading-[28px] text-zinc-900 dark:text-slate-100 transition-colors">
					Restablecer contraseña
				</h1>
				<p className="mb-6 text-sm text-zinc-600 dark:text-slate-300 transition-colors">
					Ingresá tu nueva contraseña. Debe tener al menos 8 caracteres, incluir mayúsculas, minúsculas y números.
				</p>

				{/* Form */}
				<form onSubmit={handleSubmit} className="space-y-4">
					{submitError && (
						<div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-600 p-3 text-sm text-red-600 dark:text-red-400">
							{submitError}
						</div>
					)}

					<div className="space-y-2">
						<label htmlFor="password" className="text-sm font-medium text-zinc-900 dark:text-slate-100">
							Nueva contraseña
						</label>
						<div className="relative">
							<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
							<Input
								id="password"
								name="password"
								type={showPassword.password ? 'text' : 'password'}
								autoComplete="new-password"
								placeholder="Ingresá tu nueva contraseña"
								required
								value={formData.password}
								onChange={handleChange}
								disabled={isPending || !token}
								className="pl-9 pr-9"
								aria-invalid={errors.password ? 'true' : 'false'}
								aria-describedby={errors.password ? 'password-error' : undefined}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((prev) => ({ ...prev, password: !prev.password }))}
								className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
								aria-label={showPassword.password ? 'Ocultar contraseña' : 'Mostrar contraseña'}
							>
								{showPassword.password ? (
									<EyeOff className="h-4 w-4" />
								) : (
									<Eye className="h-4 w-4" />
								)}
							</button>
						</div>
						{errors.password && (
							<p id="password-error" className="text-sm text-red-600 dark:text-red-400" role="alert">
								{errors.password}
							</p>
						)}
					</div>

					<div className="space-y-2">
						<label htmlFor="passwordConfirm" className="text-sm font-medium text-zinc-900 dark:text-slate-100">
							Confirmar contraseña
						</label>
						<div className="relative">
							<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
							<Input
								id="passwordConfirm"
								name="passwordConfirm"
								type={showPassword.passwordConfirm ? 'text' : 'password'}
								autoComplete="new-password"
								placeholder="Confirmá tu nueva contraseña"
								required
								value={formData.passwordConfirm}
								onChange={handleChange}
								disabled={isPending || !token}
								className="pl-9 pr-9"
								aria-invalid={errors.passwordConfirm ? 'true' : 'false'}
								aria-describedby={errors.passwordConfirm ? 'password-confirm-error' : undefined}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((prev) => ({ ...prev, passwordConfirm: !prev.passwordConfirm }))}
								className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
								aria-label={showPassword.passwordConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
							>
								{showPassword.passwordConfirm ? (
									<EyeOff className="h-4 w-4" />
								) : (
									<Eye className="h-4 w-4" />
								)}
							</button>
						</div>
						{errors.passwordConfirm && (
							<p id="password-confirm-error" className="text-sm text-red-600 dark:text-red-400" role="alert">
								{errors.passwordConfirm}
							</p>
						)}
					</div>

					<Button className="mt-4 w-full rounded-full" type="submit" disabled={isPending || !token}>
						{isPending ? (
							<>
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
								Restableciendo...
							</>
						) : (
							'Restablecer contraseña'
						)}
					</Button>

					<div className="text-center">
						<button
							type="button"
							onClick={() => router.push('/auth')}
							className="text-sm text-brand hover:underline"
						>
							Volver a ingresar
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}

export default function VerifyEmailPage() {
	return (
		<Suspense fallback={
			<div
				className="fixed inset-0 z-50"
				style={{
					position: 'fixed',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<div className="absolute inset-0 bg-slate-950/40" />
				<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />
				<div className="relative z-10 w-[520px] max-w-[92vw] rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-xl transition-colors">
					<div className="mb-3 flex justify-center">
						<Logo variant="nuba" width={150} height={34} />
					</div>
					<div className="flex items-center justify-center py-8">
						<Loader2 className="h-6 w-6 animate-spin text-brand" />
					</div>
				</div>
			</div>
		}>
			<VerifyEmailForm />
		</Suspense>
	);
}

