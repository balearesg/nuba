'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ThemeToggle } from '../ui/theme-toggle';
import { Logo } from '../ui/logo';

export default function AppHeader({ userName }: { userName: string }) {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);
	const { logout } = useAuth();

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<header className='fixed top-0 left-0 right-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-slate-950/80 transition-colors'>
			<div className='container flex h-14 items-center justify-between'>
				<Link href='/dashboard' className='flex items-center gap-2'>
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
					<div className='relative' ref={dropdownRef}>
						<button
							onClick={() => setIsOpen(!isOpen)}
							className='flex items-center gap-2 text-zinc-700 hover:text-zinc-900 dark:text-slate-300 dark:hover:text-slate-100 transition-colors'
						>
							<span className='font-medium'>{userName}</span>
							<ChevronDown
								className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
							/>
						</button>
						{isOpen && (
							<div className='absolute right-0 mt-2 w-48 rounded-lg bg-white border border-zinc-200 shadow-lg py-1 z-50 dark:bg-slate-800 dark:border-slate-700 transition-colors'>
								<Link
									href='/profile'
									className='block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors'
									onClick={() => setIsOpen(false)}
								>
									Mi perfil
								</Link>
								<button
									type='button'
									onClick={() => {
										logout();
										setIsOpen(false);
									}}
									className='w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors flex items-center gap-2'
								>
									<LogOut className='h-4 w-4' />
									Cerrar sesión
								</button>
							</div>
						)}
					</div>
				</nav>
			</div>
		</header>
	);
}

