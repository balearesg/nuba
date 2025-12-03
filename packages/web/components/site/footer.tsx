import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Linkedin } from 'lucide-react';
import { socialLinks } from '../../lib/social';

export default function Footer() {
	return (
		<footer className="mt-20 md:mt-0 h-[114px] border-t border-zinc-100 bg-white">
			<div className="container h-full flex flex-col">
				{/* Contenido principal - Desktop: logo izquierda, redes/soporte derecha | Mobile: todo centrado */}
				<div className="flex-1 flex items-center py-6 md:py-8">
					<div className="w-full flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
						{/* Logo */}
						<div className="flex justify-center md:justify-start">
							<Image
								src="/brand/logo-santilla.png"
								alt="Santillana"
								width={140}
								height={28}
								className="h-7 w-auto"
							/>
						</div>
						{/* Redes sociales y soporte */}
						<div className="flex flex-col items-center gap-3 md:items-end md:gap-2">
							<div className="flex items-center gap-4">
								<Link
									href={socialLinks.instagram}
									aria-label="Instagram"
									target="_blank"
									rel="noopener noreferrer"
									className="text-zinc-400 hover:text-brand transition-colors"
								>
									<Instagram className="h-5 w-5" strokeWidth={1.5} />
								</Link>
								<Link
									href={socialLinks.linkedin}
									aria-label="LinkedIn"
									target="_blank"
									rel="noopener noreferrer"
									className="text-zinc-400 hover:text-brand transition-colors"
								>
									<Linkedin className="h-5 w-5" strokeWidth={1.5} />
								</Link>
							</div>
							<div className="text-sm text-zinc-500">
								Soporte:{' '}
								<a
									className="text-brand hover:underline"
									href="mailto:nuba@santillana.com"
								>
									nuba@santillana.com
								</a>
							</div>
						</div>
					</div>
					{/* Copyright en mobile - dentro del contenido principal */}
					<div className="text-center md:hidden">
						<p className="text-sm text-zinc-500">© Santillana.</p>
					</div>
				</div>
				{/* Copyright separado abajo - solo visible en desktop */}
				<div className="hidden border-t border-zinc-100 py-3 md:flex md:items-center md:justify-center">
					<p className="text-sm text-zinc-500">© Santillana.</p>
				</div>
			</div>
		</footer>
	);
}


