'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '../../../../components/ui/button';
import { Mail, ArrowLeft } from 'lucide-react';
import PageTransition from '../../../../components/ui/page-transition';

export default function EmailSentPage() {
	const router = useRouter();

	return (
		<PageTransition>
			<div className="flex min-h-[60vh] items-center justify-center">
				<div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-8 shadow-card text-center transition-colors">
					{/* Icon */}
					<div className="mb-6 flex justify-center">
						<div className="rounded-full bg-brand/10 p-4">
							<Mail className="h-8 w-8 text-brand" />
						</div>
					</div>

					{/* Title */}
					<h1 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-slate-100 transition-colors">
						Revisá tu correo
					</h1>

					{/* Message */}
					<p className="mb-8 text-zinc-600 dark:text-slate-300 transition-colors">
						Te enviamos un enlace para recuperar tu contraseña a tu correo electrónico.
						Por favor, revisá tu bandeja de entrada y seguí las instrucciones.
					</p>

					{/* Actions */}
					<div className="flex flex-col gap-3">
						<Button
							onClick={() => router.push('/auth')}
							className="w-full rounded-full"
						>
							Volver a ingresar
						</Button>
						<button
							type="button"
							onClick={() => router.push('/')}
							className="flex items-center justify-center gap-2 text-sm text-zinc-600 dark:text-slate-300 hover:text-zinc-900 dark:hover:text-slate-100 transition-colors"
						>
							<ArrowLeft className="h-4 w-4" />
							Volver al inicio
						</button>
					</div>
				</div>
			</div>
		</PageTransition>
	);
}

