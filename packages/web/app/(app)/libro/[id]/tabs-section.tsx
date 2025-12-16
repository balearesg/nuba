'use client';

import { gsap } from 'gsap';
import { useRef, useState, useEffect, useMemo } from 'react';
import { Book } from '../../../../lib/types';
import TabContentItem from './tab-content-item';
import type { IUserBook } from '@nuba/shared';

interface BookCategory {
	id: string;
	bookId: string;
	categoryId: string | null;
	category: {
		id: string;
		title: string | null;
		description: string | null;
		active: boolean;
		coverImg: string | null;
	} | null;
	content: Array<{
		id: string;
		bookCategoryId: string | null;
		contentTypeId: string | null;
		name: string;
		title: string | null;
		description: string | null;
		active: boolean;
		thumbnailImg: string | null;
		url: string | null;
	}>;
}

interface TabsSectionProps {
	book: Book;
	userBook?: IUserBook | null; // UserBook completo con categorías y contenidos
}

export default function TabsSection({ book, userBook }: TabsSectionProps) {
	const tabsRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [activeTabId, setActiveTabId] = useState<string | null>(null);
	const [isTransitioning, setIsTransitioning] = useState(false);

	// Extraer categorías desde el libro
	const categories = useMemo(() => {
		if (!book) return [];
		
		const bookData = book as any;
		const booksCategories = bookData.booksCategories || [];
		
		// Filtrar solo categorías que tengan contenido o que estén activas
		return booksCategories.filter((cat: BookCategory) => {
			// Incluir si tiene contenido activo
			if (cat.content && cat.content.length > 0) {
				const hasActiveContent = cat.content.some((c: any) => c.active !== false);
				if (hasActiveContent) return true;
			}
			// O si la categoría está activa
			if (cat.category && cat.category.active) return true;
			return false;
		});
	}, [book]);

	// Establecer la primera categoría como activa por defecto
	useEffect(() => {
		if (categories.length > 0 && !activeTabId) {
			setActiveTabId(categories[0].id);
		}
	}, [categories, activeTabId]);

		// Validar que el libro tenga datos
		if (!book) {
			return (
				<div className='py-8 text-center'>
					<p className='text-sm text-zinc-500 dark:text-zinc-400'>
						Error al cargar el libro.
					</p>
				</div>
			);
		}

	const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		if (tabsRef.current) {
			e.preventDefault();
			tabsRef.current.scrollLeft += e.deltaY;
		}
	};

	const handleTabChange = (categoryId: string) => {
		if (categoryId === activeTabId || isTransitioning) return;

		setIsTransitioning(true);

		// Fade out
		if (contentRef.current) {
			gsap.to(contentRef.current, {
				opacity: 0,
				duration: 0.2,
				ease: 'power2.in',
				onComplete: () => {
					setActiveTabId(categoryId);
					// Fade in después de cambiar el contenido
					setTimeout(() => {
						if (contentRef.current) {
							gsap.fromTo(
								contentRef.current,
								{ opacity: 0 },
								{
									opacity: 1,
									duration: 0.3,
									ease: 'power2.out',
									onComplete: () => setIsTransitioning(false),
								}
							);
						}
					}, 50);
				},
			});
		}
	};

	const renderContent = () => {
		if (!activeTabId || categories.length === 0) {
			return (
				<div className='py-8 text-center'>
					<p className='text-sm text-zinc-500 dark:text-zinc-400'>
						No hay categorías disponibles.
					</p>
				</div>
			);
		}

		// Encontrar la categoría activa
		const activeCategory = categories.find((cat: BookCategory) => cat.id === activeTabId);
		
		if (!activeCategory) {
			return (
				<div className='py-8 text-center'>
					<p className='text-sm text-zinc-500 dark:text-zinc-400'>
						Categoría no encontrada.
					</p>
				</div>
			);
		}

		// Obtener el contenido de la categoría activa
		const categoryContent = activeCategory.content || [];
		
		// Filtrar solo contenido activo
		const activeContent = categoryContent.filter((c: any) => c.active !== false);

		if (activeContent.length === 0) {
			return (
				<div className='py-8 text-center'>
					<p className='text-sm text-zinc-500 dark:text-zinc-400'>
						No hay contenidos disponibles en esta categoría.
					</p>
				</div>
			);
		}

		return (
			<ul className='divide-y divide-zinc-200 dark:divide-zinc-700'>
				{activeContent.map((content: any) => {
					const contentId = content.id;
					const contentTitle = content.title || content.name || 'Sin título';
					const contentUrl = content.url || null;
					
					return (
						<TabContentItem
							key={contentId}
							id={contentId}
							bookId={book.id}
							title={contentTitle}
							description={content.description}
							url={contentUrl}
						/>
					);
				})}
			</ul>
		);
	};

	// Si no hay categorías, mostrar mensaje
	if (categories.length === 0) {
		return (
			<div className='py-8 text-center'>
				<p className='text-sm text-zinc-500 dark:text-zinc-400'>
					No hay categorías disponibles para este libro.
				</p>
			</div>
		);
	}

	return (
		<>
			<div
				ref={tabsRef}
				className='mb-4 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide'
				onWheel={handleWheel}
				style={{
					scrollbarWidth: 'none',
					msOverflowStyle: 'none',
					WebkitOverflowScrolling: 'touch',
				}}
			>
				{categories.map((category: BookCategory) => {
					// Usar el título de la categoría si está disponible, sino usar un título por defecto
					const categoryTitle = category.category?.title || `Categoría ${category.id.slice(0, 8)}`;
					const isActive = category.id === activeTabId;
					
					return (
						<button
							key={category.id}
							onClick={() => handleTabChange(category.id)}
							className={`shrink-0 rounded-[8px] px-4 py-2 text-sm font-medium leading-[18px] transition-colors ${
								isActive
									? 'bg-brand text-white'
									: 'border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[rgb(24_24_27/0.8)] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
							}`}
						>
							{categoryTitle}
						</button>
					);
				})}
			</div>
			<div ref={contentRef} className='opacity-100'>
				{renderContent()}
			</div>
		</>
	);
}
