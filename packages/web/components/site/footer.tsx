import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
	return (
		<footer className="mt-20 border-t border-zinc-100 bg-white">
			<div className="container py-8">
				<div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
					{/* Logo a la izquierda */}
					<div className="flex justify-start">
						<Image
							src="/brand/logo-santilla.png"
							alt="Santillana"
							width={140}
							height={28}
							className="h-7 w-auto"
						/>
					</div>
					{/* Copyright al centro */}
					<div className="flex justify-center">
						<p className="text-sm text-zinc-700">© Santillana.</p>
					</div>
					{/* Redes sociales y soporte a la derecha */}
					<div className="flex flex-col items-end gap-2">
						<div className="flex items-center gap-4">
							<Link
								href="#"
								aria-label="Instagram"
								className="text-zinc-400 hover:text-brand transition-colors"
							>
								<Instagram className="h-5 w-5" strokeWidth={1.5} />
							</Link>
							<Link
								href="#"
								aria-label="Facebook"
								className="text-zinc-400 hover:text-brand transition-colors"
							>
								<Facebook className="h-5 w-5" strokeWidth={1.5} />
							</Link>
							<Link
								href="#"
								aria-label="LinkedIn"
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
			</div>
		</footer>
	);
}


