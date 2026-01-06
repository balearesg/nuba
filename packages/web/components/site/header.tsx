import Link from 'next/link';
import { Button } from '../ui/button';
import { ThemeToggle } from '../ui/theme-toggle';
import { Logo } from '../ui/logo';

export default function Header() {
	return (
		<header className='fixed top-0 left-0 right-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-slate-950/80 transition-colors'>
			<div className='container flex h-14 items-center justify-between'>
				<Link href='/' className='flex items-center gap-2'>
					<Logo
						variant='nuba'
						width={168}
						height={32}
						className='h-8 w-auto'
						priority
					/>
				</Link>
				<nav className='flex items-center gap-4 text-sm'>
					<ThemeToggle />
					<Link href='/auth'>
						<Button size='sm' className='rounded-full px-4 py-1'>
							Registrarme / Ingresar
						</Button>
					</Link>
				</nav>
			</div>
		</header>
	);
}
