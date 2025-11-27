'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';
import { Play } from 'lucide-react';

export type HeroBannerProps = {
	images: string[];
	className?: string;
	intervalMs?: number;
};

export default function HeroBanner({ images, className, intervalMs = 1500 }: HeroBannerProps) {
	const [idx, setIdx] = useState<number>(0);
	useEffect(() => {
		const id = setInterval(() => {
			setIdx((i) => (i + 1) % images.length);
		}, intervalMs);
		return () => clearInterval(id);
	}, [images.length, intervalMs]);

	return (
		<div
			className={cn(
				'relative h-[300px] w-full overflow-hidden md:h-[380px]',
				'bg-[#f5f9fa]',
				className,
			)}
		>
			{images.map((src, i) => (
				<div
					key={src}
					className={cn(
						'absolute inset-0 transition-opacity duration-700',
						i === idx ? 'opacity-100' : 'opacity-0',
					)}
				>
					<Image src={src} alt="Hero transition" fill className="object-contain p-2" priority />
				</div>
			))}

			{/* Degradados suaves para unificar con el fondo y evitar cortes visibles */}
			<div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#f7faf9]" />
			<div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-t from-transparent to-white/60" />
		</div>
	);
}


