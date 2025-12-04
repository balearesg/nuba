'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

export type HeroImageProps = {
	images: string[];
	className?: string;
	intervalMs?: number;
	startTransition?: boolean;
};

export default function HeroImage({
	images,
	className,
	intervalMs = 1500,
	startTransition = false,
}: HeroImageProps) {
	const [idx, setIdx] = useState<number>(0);
	const intervalRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		if (!startTransition) {
			// Limpiar intervalo si existe cuando se desactiva
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
				intervalRef.current = null;
			}
			return;
		}

		// Pequeño delay antes de comenzar la primera transición para mejor UX
		const initialDelay = setTimeout(() => {
			intervalRef.current = setInterval(() => {
				setIdx((i) => (i + 1) % images.length);
			}, intervalMs);
		}, 500);

		return () => {
			clearTimeout(initialDelay);
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
				intervalRef.current = null;
			}
		};
	}, [images.length, intervalMs, startTransition]);

	return (
		<div className={cn('relative w-full overflow-hidden', className)}>
			<div className='relative w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px]'>
				{images.map((src, i) => (
					<div key={src} className='absolute inset-0'>
						<Image
							src={src}
							alt='Hero transition'
							fill
							className='object-contain'
							priority={i === 0}
							style={{
								opacity: i === idx ? 1 : 0,
								transition:
									'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
							}}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
