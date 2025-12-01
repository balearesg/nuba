import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
	return (
		<footer className="mt-20 border-t border-zinc-100 bg-white">
			<div className="container flex flex-col items-center gap-4 py-8 text-center">
				<Image src="/brand/logo-santilla.png" alt="Santillana" width={140} height={28} className="h-7 w-auto" />
				<div className="flex items-center gap-4">
					<Link href="#" aria-label="Instagram" className="text-brand hover:text-brand/80 transition-colors">
						<Instagram className="h-5 w-5" strokeWidth={1.5} />
					</Link>
					<Link href="#" aria-label="Facebook" className="text-brand hover:text-brand/80 transition-colors">
						<Facebook className="h-5 w-5" strokeWidth={1.5} />
					</Link>
					<Link href="#" aria-label="LinkedIn" className="text-brand hover:text-brand/80 transition-colors">
						<Linkedin className="h-5 w-5" strokeWidth={1.5} />
					</Link>
				</div>
				<div className="text-sm text-zinc-700">
					Soporte: <a className="text-brand hover:underline" href="mailto:nuba@santillana.com">nuba@santillana.com</a>
				</div>
				<div className="text-sm text-zinc-700">© Santillana.</div>
			</div>
		</footer>
	);
}


