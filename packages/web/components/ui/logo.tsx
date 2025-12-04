'use client';

import Image from 'next/image';
import { useTheme } from '../../lib/theme';

type LogoVariant = 'nuba' | 'santillana' | 'combined';

interface LogoProps {
	variant?: LogoVariant;
	width?: number;
	height?: number;
	className?: string;
	alt?: string;
	priority?: boolean;
}

export function Logo({ 
	variant = 'combined', 
	width, 
	height, 
	className, 
	alt,
	priority = false 
}: LogoProps) {
	const { theme } = useTheme();
	const isDark = theme === 'dark';

	// Si es el logo combinado, mostramos ambos logos lado a lado
	if (variant === 'combined') {
		const combinedWidth = width || 168;
		const combinedHeight = height || 32;
		
		return (
			<div className={className} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
				<Image
					src={isDark 
						? '/brand/santillana/logo-santillana-dark.png' 
						: '/brand/santillana/logo-santillana-light.png'}
					alt="Santillana"
					width={Math.round(combinedWidth * 0.6)}
					height={combinedHeight}
					priority={priority}
					className="h-auto"
				/>
				<Image
					src={isDark 
						? '/brand/nuba/logo-nuba-dark.png' 
						: '/brand/nuba/logo-nuba-light.png'}
					alt="Nuba"
					width={Math.round(combinedWidth * 0.4)}
					height={combinedHeight}
					priority={priority}
					className="h-auto"
				/>
			</div>
		);
	}

	// Para logos individuales
	let src: string;
	let defaultAlt: string;
	let defaultWidth: number;
	let defaultHeight: number;

	switch (variant) {
		case 'nuba':
			src = isDark 
				? '/brand/nuba/logo-nuba-dark.png' 
				: '/brand/nuba/logo-nuba-light.png';
			defaultAlt = 'Nuba';
			defaultWidth = 168;
			defaultHeight = 32;
			break;
		case 'santillana':
			src = isDark 
				? '/brand/santillana/logo-santillana-dark.png' 
				: '/brand/santillana/logo-santillana-light.png';
			defaultAlt = 'Santillana';
			defaultWidth = 140;
			defaultHeight = 28;
			break;
	}

	return (
		<Image
			src={src}
			alt={alt || defaultAlt}
			width={width || defaultWidth}
			height={height || defaultHeight}
			className={className}
			priority={priority}
		/>
	);
}
