'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import HeroImage from '../../components/site/hero-image';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

// Animaciones para los elementos del hero
const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
			delayChildren: 0.1,
		},
	},
};

const slideInFromRight = {
	hidden: {
		opacity: 0,
		x: 60,
		y: 10,
	},
	visible: {
		opacity: 1,
		x: 0,
		y: 0,
		transition: {
			type: 'spring',
			stiffness: 100,
			damping: 15,
			duration: 0.6,
		},
	},
};

const buttonVariants = {
	hidden: {
		opacity: 0,
		x: 40,
		scale: 0.95,
	},
	visible: {
		opacity: 1,
		x: 0,
		scale: 1,
		transition: {
			type: 'spring',
			stiffness: 120,
			damping: 12,
			delay: 0.3,
		},
	},
};

const imageVariants = {
	hidden: {
		opacity: 0,
		x: 80,
		scale: 0.9,
	},
	visible: {
		opacity: 1,
		x: 0,
		scale: 1,
		transition: {
			type: 'spring',
			stiffness: 80,
			damping: 20,
			duration: 0.8,
			delay: 0.4,
		},
	},
};

const cardVariants = {
	hidden: {
		opacity: 0,
		y: 40,
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			type: 'spring',
			stiffness: 100,
			damping: 15,
			duration: 0.6,
		},
	},
};

const cardsContainerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
			delayChildren: 1.0,
		},
	},
};

export default function LandingPage() {
	const [imageAnimationComplete, setImageAnimationComplete] = useState(false);
	const [isCheckingAuth, setIsCheckingAuth] = useState(true);
	const router = useRouter();

	// Verificar autenticación directamente
	useEffect(() => {
		const checkAuth = async () => {
			try {
				// Verificar si hay token en localStorage o cookies
				const token = localStorage.getItem('nuba_token') || 
					document.cookie.split(';').find(c => c.trim().startsWith('nuba_token='))?.split('=')[1];

				if (token) {
					// Intentar obtener información del usuario
					const response = await fetch('/api/auth/me');
					if (response.ok) {
						const data = await response.json();
						if (data.user) {
							// Usuario autenticado, redirigir a dashboard
							router.push('/dashboard');
							return;
						}
					}
				}
			} catch (error) {
				// Si hay error, continuar mostrando la página
				console.error('Error checking auth:', error);
			} finally {
				setIsCheckingAuth(false);
			}
		};

		checkAuth();
	}, [router]);

	// Mostrar loading mientras se verifica la autenticación
	if (isCheckingAuth) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="text-center">
					<div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
					<p className="text-sm text-zinc-600 dark:text-slate-400">Cargando...</p>
				</div>
			</div>
		);
	}

	return (
		<section className='relative mx-auto w-full max-w-7xl px-4'>
				{/* Hero Section - Dos columnas */}
				<div className='mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-20'>
					{/* Columna Izquierda - Texto */}
					<motion.div
						className='order-2 md:order-1'
						variants={containerVariants}
						initial='hidden'
						animate='visible'
					>
						<motion.h1
							className='mb-6 font-[var(--font-heading)] text-4xl font-bold leading-tight text-[#363150] dark:text-slate-100 md:text-5xl md:leading-tight lg:text-6xl transition-colors'
							variants={slideInFromRight}
						>
							Una nube para aprender y divertirse
						</motion.h1>
						<motion.p
							className='mb-8 text-lg leading-relaxed text-zinc-600 dark:text-slate-300 md:text-xl transition-colors'
							variants={slideInFromRight}
						>
							Libros digitales, actividades interactivas y
							recursos multimedia
						</motion.p>
						<motion.div variants={buttonVariants}>
							<Link href='/auth'>
								<Button className='rounded-full px-6 py-3 text-base font-medium'>
									Registrarme / Ingresar
									<ArrowRight className='ml-2 h-5 w-5' />
								</Button>
							</Link>
						</motion.div>
					</motion.div>
					{/* Columna Derecha - Imagen con transiciones */}
					<motion.div
						className='order-1 md:order-2'
						variants={imageVariants}
						initial='hidden'
						animate='visible'
						onAnimationComplete={() => setImageAnimationComplete(true)}
					>
						<HeroImage
							images={[
								'/ilustrations/transitions/1.png',
								'/ilustrations/transitions/2.png',
								'/ilustrations/transitions/3.png',
								'/ilustrations/transitions/4.png',
								'/ilustrations/transitions/5.png',
								'/ilustrations/transitions/6.png',
								'/ilustrations/transitions/7.png',
								'/ilustrations/transitions/8.png',
								'/ilustrations/transitions/9.png',
								'/ilustrations/transitions/10.png',
								'/ilustrations/transitions/11.png',
								'/ilustrations/transitions/12.png',
							]}
							className='h-[400px] md:h-[500px] lg:h-[600px]'
							startTransition={imageAnimationComplete}
						/>
					</motion.div>
				</div>

				{/* Cards Informativas - Dos columnas lado a lado */}
				<motion.div
					className='grid gap-6 md:grid-cols-2 lg:gap-8'
					variants={cardsContainerVariants}
					initial='hidden'
					animate='visible'
				>
					<motion.div variants={cardVariants}>
						<Card className='rounded-2xl bg-[#eaf5f5] dark:bg-zinc-800/50 transition-all duration-300 hover:bg-[#b8d8d8] dark:hover:bg-zinc-700/70 hover:shadow-lg hover:saturate-150'>
							<CardContent className='p-8 text-center text-sm leading-relaxed text-zinc-700 dark:text-slate-300 md:text-base transition-colors'>
								Una nube cargada de libros digitales, actividades
								interactivas y recursos multimedia para ampliar y
								reforzar los aprendizajes, poner a prueba lo
								aprendido, ¡y no parar de sorprenderse, divertirse y
								aprender!
							</CardContent>
						</Card>
					</motion.div>
					<motion.div variants={cardVariants}>
						<Card className='rounded-2xl bg-[#f0f4eb] dark:bg-zinc-800/50 transition-all duration-300 hover:bg-[#d0e8b0] dark:hover:bg-zinc-700/70 hover:shadow-lg hover:saturate-150'>
							<CardContent className='p-8 text-center text-sm leading-relaxed text-zinc-700 dark:text-slate-300 md:text-base transition-colors'>
								Un espacio desarrollado por el equipo de Santillana
								para potenciar el aprendizaje de niñas y niños,
								brindándole al docente recursos de apoyo variados y
								atractivos para trabajar dentro y fuera del aula.
							</CardContent>
						</Card>
					</motion.div>
				</motion.div>
		</section>
	);
}
