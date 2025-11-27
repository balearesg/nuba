import Image from 'next/image';

export default function Footer() {
	return (
		<footer className="mt-20 border-t border-zinc-100 bg-white">
			<div className="container flex flex-col items-center gap-2 py-8 text-center text-sm text-zinc-500">
				<Image src="/brand/logo-santilla.png" alt="Santillana" width={140} height={28} className="h-7 w-auto" />
				<div>
					Soporte: <a className="text-brand hover:underline" href="mailto:nuba@santillana.com">nuba@santillana.com</a>
				</div>
				<div>© Santillana</div>
			</div>
		</footer>
	);
}


