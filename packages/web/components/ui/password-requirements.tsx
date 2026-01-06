'use client';

import { Check, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PasswordRequirement {
	label: string;
	test: (password: string) => boolean;
}

const requirements: PasswordRequirement[] = [
	{
		label: 'Al menos 8 caracteres',
		test: (pwd) => pwd.length >= 8,
	},
	{
		label: 'Al menos una mayúscula',
		test: (pwd) => /[A-Z]/.test(pwd),
	},
	{
		label: 'Al menos una minúscula',
		test: (pwd) => /[a-z]/.test(pwd),
	},
	{
		label: 'Al menos un número',
		test: (pwd) => /[0-9]/.test(pwd),
	},
];

interface PasswordRequirementsProps {
	password: string;
	className?: string;
}

export function PasswordRequirements({ password, className }: PasswordRequirementsProps) {
	if (!password) {
		return (
			<div className={cn('space-y-2', className)}>
				<p className="text-xs font-medium text-zinc-600 dark:text-slate-400">
					Tu contraseña debe cumplir con:
				</p>
				<ul className="space-y-1.5 text-xs text-zinc-500 dark:text-slate-500">
					{requirements.map((req, index) => (
						<li key={index} className="flex items-center gap-2">
							<X className="h-3 w-3 text-zinc-400" />
							<span>{req.label}</span>
						</li>
					))}
				</ul>
			</div>
		);
	}

	const allMet = requirements.every((req) => req.test(password));

	return (
		<div className={cn('space-y-2', className)}>
			<p className="text-xs font-medium text-zinc-600 dark:text-slate-400">
				Tu contraseña debe cumplir con:
			</p>
			<ul className="space-y-1.5 text-xs">
				{requirements.map((req, index) => {
					const met = req.test(password);
					return (
						<li key={index} className="flex items-center gap-2">
							{met ? (
								<Check className="h-3 w-3 text-green-600 dark:text-green-400" />
							) : (
								<X className="h-3 w-3 text-zinc-400 dark:text-zinc-500" />
							)}
							<span
								className={cn(
									met
										? 'text-green-700 dark:text-green-300'
										: 'text-zinc-500 dark:text-slate-500',
								)}
							>
								{req.label}
							</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

