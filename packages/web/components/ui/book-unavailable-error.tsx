'use client';

import { BookOpen, Home } from 'lucide-react';
import Link from 'next/link';

interface BookUnavailableErrorProps {
	message: string;
}

export default function BookUnavailableError({
	message,
}: BookUnavailableErrorProps) {
	return (
		<div className='flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12'>
			<div className='w-full max-w-md'>
				<div className='rounded-2xl bg-white dark:bg-[rgb(28_30_40/0.8)] p-8 shadow-lg border border-zinc-200 dark:border-zinc-700'>
					{/* Icon Container */}
					<div className='flex justify-center mb-6'>
						<div className='relative'>
							<div className='absolute inset-0 bg-amber-100 dark:bg-amber-900/30 rounded-full blur-xl opacity-50' />
							<div className='relative bg-amber-50 dark:bg-amber-900/20 rounded-full p-4'>
								<BookOpen className='h-12 w-12 text-amber-500 dark:text-amber-400' />
							</div>
						</div>
					</div>

					{/* Content */}
					<div className='text-center space-y-4'>
						<div className='space-y-2'>
							<h2 className='text-2xl font-bold text-zinc-900 dark:text-slate-100'>
								Libro desactivado
							</h2>
						</div>

						<p className='text-base leading-relaxed text-zinc-600 dark:text-zinc-300'>
							{message ? (
								message.includes('Santillana Nuba') ? (
									<>
										{message.split('Santillana Nuba')[0]}
										<strong>Santillana Nuba</strong>
										{message.split('Santillana Nuba')[1]}
									</>
								) : (
									message
								)
							) : (
								<>
									El contenido del libro que seleccionaste ya
									no se encuentra disponible. Gracias por
									elegir <strong>Santillana Nuba</strong>.
								</>
							)}
						</p>

						{/* Action Button */}
						<div className='pt-4'>
							<Link
								href='/dashboard'
								className='inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-600 text-white font-medium rounded-lg transition-colors shadow-sm hover:shadow-md'
							>
								<Home className='h-4 w-4' />
								<span>Volver al inicio</span>
							</Link>
						</div>
					</div>
				</div>

				{/* Additional Info */}
				<p className='mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400'>
					Si creés que esto es un error, por favor, escribí a{' '}
					<a
						href='mailto:nuba@santillana.com'
						className='text-brand hover:underline font-medium'
					>
						nuba@santillana.com
					</a>
				</p>
			</div>
		</div>
	);
}
