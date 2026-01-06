import Link from 'next/link';
import { Button } from '../components/ui/button';
import { Logo } from '../components/ui/logo';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function NotFound() {
	return (
		<section className='flex min-h-[60vh] flex-col items-center justify-center py-16'>
			<div className='mb-6'>
				<Logo
					variant='combined'
					width={180}
					height={40}
					className='h-10 w-auto'
					priority
				/>
			</div>
			<div className='w-full max-w-xl rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-8 text-center shadow-card transition-colors'>
				<div className='mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand'>
					<span className='text-xl font-bold'>404</span>
				</div>
				<h1 className='mb-2 font-[var(--font-heading)] text-2xl font-bold text-[#363150] dark:text-slate-100 transition-colors'>
					Página no encontrada
				</h1>
				<p className='mb-6 text-sm text-zinc-600 dark:text-slate-300 transition-colors'>
					La nube no pudo encontrar el recurso solicitado. Es posible
					que el enlace haya cambiado o que la página ya no esté
					disponible.
				</p>
				<div className='flex items-center justify-center gap-3'>
					<Link href='/'>
						<Button variant='outline' className='rounded-full'>
							Ir al inicio
						</Button>
					</Link>
					<Link href='/dashboard'>
						<Button className='rounded-full'>
							Ir a mis libros
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}
