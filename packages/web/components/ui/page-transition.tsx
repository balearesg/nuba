'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface PageTransitionProps {
	children: ReactNode;
	className?: string;
}

const fadeVariants = {
	initial: {
		opacity: 0,
		y: 20,
	},
	animate: {
		opacity: 1,
		y: 0,
	},
	exit: {
		opacity: 0,
		y: -10,
	},
};

const transition = {
	duration: 0.6,
	ease: [0.25, 0.1, 0.25, 1],
};

export default function PageTransition({ children, className }: PageTransitionProps) {
	return (
		<motion.div
			initial="initial"
			animate="animate"
			exit="exit"
			variants={fadeVariants}
			transition={transition}
			className={cn('w-full', className)}
		>
			{children}
		</motion.div>
	);
}

