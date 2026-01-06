'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

type TabItem = { id: string; label: string };

export function Tabs({
	items,
	value,
	onValueChange,
	className,
}: {
	items: TabItem[];
	value: string;
	onValueChange: (id: string) => void;
	className?: string;
}) {
	return (
		<div className={cn('w-full', className)}>
			<div className="flex items-center gap-2 rounded-full bg-zinc-100 dark:bg-slate-700 p-1 transition-colors">
				{items.map((it) => {
					const active = value === it.id;
					return (
						<button
							key={it.id}
							onClick={() => onValueChange(it.id)}
							className={cn(
								'flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors',
								active 
									? 'bg-white dark:bg-slate-800 shadow-sm text-zinc-900 dark:text-slate-100' 
									: 'text-zinc-600 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-slate-100',
							)}
							type="button"
						>
							{it.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}


