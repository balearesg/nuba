import { Instagram, Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { socialLinks } from '../../lib/social';

export default function Footer() {
	return (
		<footer className='relative z-10 border-t border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900 transition-colors'>
			<div className='container'>
				{/* Contenido principal - Desktop: logo izquierda, redes/soporte derecha | Mobile: todo centrado */}
				<div className='flex flex-col items-center gap-6 py-6 md:flex-row md:items-center md:justify-between md:py-8'>
					{/* Logo */}
					<div className='flex justify-center md:justify-start'>
						<Image
							src='/brand/logo-santilla.png'
							alt='Santillana'
							width={140}
							height={28}
							className='h-7 w-auto'
						/>
					</div>
					{/* Redes sociales y soporte */}
					<div className='flex flex-col items-center gap-3 md:items-end md:gap-2'>
						<div className='flex items-center gap-4'>
							<Link
								href={socialLinks.instagram}
								aria-label='Instagram'
								target='_blank'
								rel='noopener noreferrer'
								className='text-zinc-400 dark:text-slate-500 hover:text-brand transition-colors'
							>
								<Instagram
									className='h-5 w-5'
									strokeWidth={1.5}
								/>
							</Link>
							<Link
								href={socialLinks.linkedin}
								aria-label='LinkedIn'
								target='_blank'
								rel='noopener noreferrer'
								className='text-zinc-400 dark:text-slate-500 hover:text-brand transition-colors'
							>
								<Linkedin
									className='h-5 w-5'
									strokeWidth={1.5}
								/>
							</Link>
						</div>
						<div className='text-sm text-zinc-500 dark:text-slate-400'>
							Soporte:{' '}
							<a
								className='text-brand hover:underline'
								href='mailto:nuba@santillana.com'
							>
								nuba@santillana.com
							</a>
						</div>
					</div>
				</div>
				{/* Copyright - separado abajo */}
				<div className='border-t border-zinc-100 dark:border-zinc-800 py-3 text-center transition-colors'>
					<p className='text-sm text-zinc-500 dark:text-slate-500'>© Santillana.</p>
				</div>
			</div>
		</footer>
	);
}
