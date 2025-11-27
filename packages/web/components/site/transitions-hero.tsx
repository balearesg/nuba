'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';

type TransitionsHeroProps = {
	images: string[];
	intervalMs?: number;
	className?: string;
};

export default function TransitionsHero({ images, intervalMs = 1200, className }: TransitionsHeroProps) {
	const [idx, setIdx] = useState<number>(0);
	useEffect(() => {
		const id = setInterval(() => {
			setIdx((i) => (i + 1) % images.length);
		}, intervalMs);
		return () => clearInterval(id);
	}, [images.length, intervalMs]);
	return (
		<div className={cn('relative h-56 w-56 md:h-64 md:w-64', className)}>
			{images.map((src, i) => (
				<div
					key={src}
					className={cn(
						'absolute inset-0 transition-opacity duration-500',
						i === idx ? 'opacity-100' : 'opacity-0',
					)}
				>
					<Image src={src} alt="Nuba transition" fill className="rounded-full object-cover shadow-2xl" priority />
				</div>
			))}
		</div>
	);
}


