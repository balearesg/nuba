'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { recoverAction } from '../../../app/actions/auth';
import { AtSign, Loader2, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	const handleSubmit = async (formData: FormData) => {
		setError(null);
		const email = formData.get('email') as string;

		// Validación básica del cliente
		if (!email || !email.includes('@')) {
			setError('Por favor, ingresá un email válido');
			return;
		}

		startTransition(async () => {
			await recoverAction(formData);
		});
	};

	const onBackdropClick = () => {
		router.push('/auth');
	};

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
			<div className="absolute inset-0 bg-black/40" onClick={onBackdropClick} />
			<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

			<div className="relative z-10 w-[520px] max-w-[92vw] rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-xl transition-colors">
				{/* Logo */}
				<div className="mb-3 flex justify-center">
					<Image src="/brand/logo-santillana-nuba.png" alt="Santillana Nuba" width={150} height={34} />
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
					¿Olvidaste tu contraseña?
				</h1>
				<p className="mb-6 text-sm text-zinc-600 dark:text-slate-300 transition-colors">
					Ingresá tu correo electrónico y te enviaremos un enlace para recuperar tu contraseña.
				</p>

				{/* Form */}
				<form action={handleSubmit} className="space-y-4">
					<div className="space-y-2">
						<label htmlFor="email" className="text-sm font-medium text-zinc-900 dark:text-slate-100">
							Correo electrónico
						</label>
						<div className="relative">
							<AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
							<Input
								id="email"
								name="email"
								type="email"
								placeholder="Ingresá tu correo electrónico"
								required
								disabled={isPending}
								className="pl-9"
								aria-invalid={error ? 'true' : 'false'}
								aria-describedby={error ? 'email-error' : undefined}
							/>
						</div>
						{error && (
							<p id="email-error" className="text-sm text-red-600" role="alert">
								{error}
							</p>
						)}
					</div>

					<Button className="mt-4 w-full rounded-full" type="submit" disabled={isPending}>
						{isPending ? (
							<>
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
								Enviando...
							</>
						) : (
							'Enviar enlace de recuperación'
						)}
					</Button>
				</form>
			</div>
		</div>
	);
}
