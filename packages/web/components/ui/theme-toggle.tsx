'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../lib/theme';
import { Button } from './button';
import { cn } from '../../lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
	const { theme, toggleTheme } = useTheme();

	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={toggleTheme}
			className={cn('relative', className)}
			aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
		>
			<Sun
				className={cn(
					'h-5 w-5 transition-all duration-300',
					theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
				)}
			/>
			<Moon
				className={cn(
					'absolute h-5 w-5 transition-all duration-300',
					theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
				)}
			/>
		</Button>
	);
}
