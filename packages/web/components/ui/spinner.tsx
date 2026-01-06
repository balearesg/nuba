'use client';

import styles from './spinner.module.css';

interface SpinnerProps {
	size?: 'sm' | 'md' | 'lg';
	className?: string;
}

export default function Spinner({ size = 'md', className = '' }: SpinnerProps) {
	const sizeClasses = {
		sm: 'w-16 h-16',
		md: 'w-32 h-32',
		lg: 'w-48 h-48',
	};

	return (
		<div className={`${styles['loadingio-spinner-chunk']} ${sizeClasses[size]} ${className}`}>
			<div className={styles['ldio-spinner']}>
				<div>
					<div>
						<div></div>
						<div></div>
						<div></div>
						<div></div>
					</div>
				</div>
			</div>
		</div>
	);
}
