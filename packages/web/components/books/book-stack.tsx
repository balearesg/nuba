'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import { Card, CardContent } from '../ui/card';
import { Book } from '../../lib/types';

export default function BookStack({ books }: { books: Book[] }) {
	const containerRef = useRef<HTMLDivElement>(null);
	const bookRefs = useRef<(HTMLDivElement | null)[]>([]);
	const floatAnimations = useRef<gsap.core.Tween[]>([]);

	useEffect(() => {
		if (!containerRef.current || bookRefs.current.length === 0) return;

		const books = bookRefs.current.filter(Boolean) as HTMLDivElement[];
		if (books.length === 0) return;

		// Configuración inicial: libros alineados verticalmente, uno al lado del otro
		books.forEach((book, index) => {
			// Escala variada para profundidad (más sutil)
			const scale = 0.9 + (Math.sin(index * 0.4) * 0.1);

			gsap.set(book, {
				rotation: 0,
				scale: scale,
				transformOrigin: 'center center',
				opacity: 0,
			});
			
			// Animación de entrada con delay escalonado
			gsap.to(book, {
				opacity: 1,
				duration: 0.6,
				delay: index * 0.1,
				ease: 'power2.out',
			});
			
			// Animación continua de flotación sutil
			const floatAmount = 8 + (index % 3) * 4;
			const floatDuration = 2 + (index % 3) * 0.5;
			const floatAnim = gsap.to(book, {
				y: `+=${floatAmount}`,
				duration: floatDuration,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut',
				delay: index * 0.15,
			});
			floatAnimations.current[index] = floatAnim;
		});

		// Animaciones de hover
		const cleanupFunctions: Array<() => void> = [];
		
		books.forEach((book, index) => {
			const link = book.querySelector('a');
			if (!link) return;

			const handleMouseEnter = () => {
				// Pausar animación de flotación
				floatAnimations.current.forEach((anim) => anim?.pause());
				
				// Animar el libro hovered: destacarlo
				gsap.to(book, {
					rotation: 0,
					scale: 1.15,
					y: -20,
					duration: 0.5,
					ease: 'back.out(1.2)',
				});

				// Animar los demás libros: reducir opacidad y escala
				books.forEach((b, i) => {
					if (i === index) return;
					
					const scale = 0.85;
					
					gsap.to(b, {
						rotation: 0,
						scale: scale,
						opacity: 0.6,
						duration: 0.5,
						ease: 'power2.out',
					});
				});
			};

			const handleMouseLeave = () => {
				// Restaurar posición original de todos los libros
				books.forEach((b, i) => {
					const scale = 0.9 + (Math.sin(i * 0.4) * 0.1);

					gsap.to(b, {
						rotation: 0,
						scale: scale,
						y: 0,
						opacity: 1,
						duration: 0.6,
						ease: 'power2.out',
						onComplete: () => {
							// Reanudar animaciones de flotación
							floatAnimations.current.forEach((anim) => anim?.restart());
						},
					});
				});
			};

			link.addEventListener('mouseenter', handleMouseEnter);
			link.addEventListener('mouseleave', handleMouseLeave);

			cleanupFunctions.push(() => {
				link.removeEventListener('mouseenter', handleMouseEnter);
				link.removeEventListener('mouseleave', handleMouseLeave);
			});
		});

		return () => {
			cleanupFunctions.forEach((cleanup) => cleanup());
			floatAnimations.current.forEach((anim) => anim?.kill());
		};
	}, [books.length]);

	return (
		<div
			ref={containerRef}
			className="hidden w-full justify-center gap-6 py-6 md:flex"
		>
			{books.map((book, index) => (
				<div
					key={book.id}
					ref={(el) => {
						bookRefs.current[index] = el;
					}}
					className="flex-shrink-0"
				>
					<Link href={`/libro/${book.id}`}>
						<Card className="overflow-hidden rounded-lg transition-shadow hover:shadow-2xl">
							<div className="aspect-[3/4] w-[180px]">
								<img
									src={book.coverUrl}
									alt={book.title}
									className="h-full w-full object-cover"
								/>
							</div>
							<CardContent className="space-y-1 p-3">
								<div className="line-clamp-2 text-sm font-medium">{book.title}</div>
								{book.series ? <div className="text-xs text-zinc-500">{book.series}</div> : null}
							</CardContent>
						</Card>
					</Link>
				</div>
			))}
		</div>
	);
}

