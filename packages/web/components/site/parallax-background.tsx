'use client';

import Image from 'next/image';
import { useEffect, useState, useCallback } from 'react';
import { cn } from '../../lib/utils';

export default function ParallaxBackground() {
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	const [isDark, setIsDark] = useState(false);
	const [isMobile, setIsMobile] = useState(false);

	// Detectar tema dark/light
	useEffect(() => {
		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		setIsDark(mediaQuery.matches);

		const handleChange = (e: MediaQueryListEvent) => {
			setIsDark(e.matches);
		};

		mediaQuery.addEventListener('change', handleChange);
		return () => mediaQuery.removeEventListener('change', handleChange);
	}, []);

	// Detectar si es móvil
	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768);
		};

		checkMobile();
		window.addEventListener('resize', checkMobile);
		return () => window.removeEventListener('resize', checkMobile);
	}, []);

	// Manejar movimiento del mouse
	const handleMouseMove = useCallback((e: MouseEvent) => {
		if (isMobile) return;

		const { clientX, clientY } = e;
		const { innerWidth, innerHeight } = window;

		// Calcular posición normalizada (-1 a 1)
		const x = (clientX / innerWidth) * 2 - 1;
		const y = (clientY / innerHeight) * 2 - 1;

		// Aplicar velocidad de parallax (0.1 = 10% del movimiento para efecto más notorio)
		const parallaxSpeed = 0.1;
		setMousePosition({
			x: x * parallaxSpeed * 100,
			y: y * parallaxSpeed * 100,
		});
	}, [isMobile]);

	useEffect(() => {
		if (isMobile) return;

		window.addEventListener('mousemove', handleMouseMove);
		return () => window.removeEventListener('mousemove', handleMouseMove);
	}, [handleMouseMove, isMobile]);

	const backgroundImage = isDark
		? '/brand/icons/animations/background-dark.png'
		: '/brand/icons/animations/background-light.png';

	return (
		<div
			className={cn(
				'pointer-events-none fixed inset-0 -z-10 overflow-hidden',
				'opacity-30 transition-opacity duration-300'
			)}
			aria-hidden="true"
			style={{
				width: '100vw',
				height: '100vh',
			}}
		>
			<div
				className="absolute inset-0 transition-transform duration-300 ease-out"
				style={{
					width: '100%',
					height: '100%',
					transform: isMobile
						? 'none'
						: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
				}}
			>
				<Image
					src={backgroundImage}
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
					priority={true}
					quality={90}
					style={{
						objectFit: 'cover',
						objectPosition: 'center',
					}}
				/>
			</div>
		</div>
	);
}

