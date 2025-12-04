'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';

export type HeroImageProps = {
	images: string[];
	className?: string;
	intervalMs?: number;
};

export default function HeroImage({
	images,
	className,
	intervalMs = 1500,
}: HeroImageProps) {
	const [idx, setIdx] = useState<number>(0);

	useEffect(() => {
		const id = setInterval(() => {
			setIdx((i) => (i + 1) % images.length);
		}, intervalMs);
		return () => clearInterval(id);
	}, [images.length, intervalMs]);

	return (
		<div className={cn('relative w-full overflow-hidden', className)}>
			<div className='relative w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px]'>
				{images.map((src, i) => (
					<div
						key={src}
						className={cn(
							'absolute inset-0 transition-opacity duration-700',
							i === idx ? 'opacity-100' : 'opacity-0'
						)}
					>
						<Image
							src={src}
							alt='Hero transition'
							fill
							className='object-contain'
							priority={i === 0}
						/>
					</div>
				))}

				{/* Degradados suaves para unificar con el fondo y evitar cortes visibles */}
				<div className='pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#f7faf9] dark:to-[#0f1419] transition-colors' />
				<div className='pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-t from-transparent to-white/60 dark:to-zinc-900/60 transition-colors' />
			</div>
		</div>
	);
}
