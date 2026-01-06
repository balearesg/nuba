'use client';

import Image from 'next/image';
import { useTheme } from '../../lib/theme';
import { cn } from '../../lib/utils';

export default function ParallaxBackground() {
	const { theme } = useTheme();
	const isDark = theme === 'dark';

	const backgroundImage = isDark
		? '/brand/icons/animations/background-dark.png'
		: '/brand/icons/animations/background-light.png';

	return (
		<div
			className={cn(
				'pointer-events-none fixed inset-0 -z-10 overflow-hidden',
				'transition-opacity duration-300'
			)}
			aria-hidden="true"
			style={{
				width: '100vw',
				height: '100vh',
				opacity: isDark ? 0.6 : 1.0, // Opacidad aumentada en modo oscuro para mejor visibilidad del patrón
			}}
		>
			<div
				className="absolute inset-0 transition-transform duration-300 ease-out"
				style={{
					width: '100%',
					height: '100%',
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
