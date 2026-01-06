'use client';

import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { IUserBook } from '../../../../lib/types';
import { Book } from '../../../../lib/types';
import TabContentItem from './tab-content-item';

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
		type: string | null;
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
	const [showLeftGradient, setShowLeftGradient] = useState(false);
	const [showRightGradient, setShowRightGradient] = useState(false);
	const touchStartX = useRef<number | null>(null);
	const touchStartY = useRef<number | null>(null);

	// Extraer categorías desde el libro
	const categories = useMemo(() => {
		if (!book) return [];

		const bookData = book as any;
		const booksCategories = bookData.booksCategories || [];

		// Filtrar solo categorías que tengan contenido o que estén activas
		return booksCategories.filter((cat: BookCategory) => {
			// Incluir si tiene contenido activo
			if (cat.content && cat.content.length > 0) {
				const hasActiveContent = cat.content.some(
					(c: any) => c.active !== false
				);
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

	// Verificar si hay scroll disponible y actualizar gradientes
	const checkScroll = useCallback(() => {
		if (!tabsRef.current) return;

		const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
		const canScrollLeft = scrollLeft > 0;
		const canScrollRight = scrollLeft < scrollWidth - clientWidth - 1;

		setShowLeftGradient(canScrollLeft);
		setShowRightGradient(canScrollRight);
	}, []);

	// Verificar si hay tabs anteriores/siguientes disponibles (solo para desktop)
	const hasPreviousTab = useMemo(() => {
		if (!activeTabId || categories.length === 0) return false;
		const currentIndex = categories.findIndex(
			(cat: BookCategory) => cat.id === activeTabId
		);
		return currentIndex > 0;
	}, [activeTabId, categories]);

	const hasNextTab = useMemo(() => {
		if (!activeTabId || categories.length === 0) return false;
		const currentIndex = categories.findIndex(
			(cat: BookCategory) => cat.id === activeTabId
		);
		return currentIndex < categories.length - 1;
	}, [activeTabId, categories]);

	// Verificar scroll al montar y cuando cambian las categorías
	useEffect(() => {
		checkScroll();
		const handleResize = () => checkScroll();
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [categories, checkScroll]);

	// Scroll suave al tab activo cuando cambia - centrar el tab activo
	useEffect(() => {
		if (!tabsRef.current || !activeTabId) return;

		const activeButton = tabsRef.current.querySelector(
			`button[data-category-id="${activeTabId}"]`
		) as HTMLElement;

		if (activeButton) {
			const container = tabsRef.current;
			const containerRect = container.getBoundingClientRect();
			const buttonRect = activeButton.getBoundingClientRect();

			// Calcular posición para centrar el botón en el contenedor
			const scrollLeft =
				container.scrollLeft +
				buttonRect.left -
				containerRect.left -
				containerRect.width / 2 +
				buttonRect.width / 2;

			// Scroll suave para centrar el tab activo
			container.scrollTo({
				left: Math.max(0, scrollLeft),
				behavior: 'smooth',
			});

			// Actualizar gradientes después del scroll
			setTimeout(checkScroll, 400);
		}
	}, [activeTabId, checkScroll]);

	// Validar que el libro tenga datos
	if (!book) {
		return (
			<div className='py-6 sm:py-8 text-center px-2'>
				<p className='text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words'>
					Error al cargar el libro.
				</p>
			</div>
		);
	}

	const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		if (tabsRef.current) {
			e.preventDefault();
			tabsRef.current.scrollBy({
				left: e.deltaY,
				behavior: 'smooth',
			});
			// Actualizar gradientes después del scroll
			setTimeout(checkScroll, 100);
		}
	};

	// Handler para scroll horizontal en el área de contenido (móvil)
	const handleContentWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		// Solo procesar scroll horizontal para cambiar tabs
		if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 10) {
			e.preventDefault();
			if (e.deltaX > 0) {
				// Scroll hacia la derecha - siguiente tab
				scrollRight();
			} else {
				// Scroll hacia la izquierda - tab anterior
				scrollLeft();
			}
		}
	};

	// Handler para touch en el área de contenido (móvil)
	const handleContentTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
		const touch = e.touches[0];
		touchStartX.current = touch.clientX;
		touchStartY.current = touch.clientY;
	};

	const handleContentTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
		if (touchStartX.current === null || touchStartY.current === null) return;

		const touch = e.changedTouches[0];
		const touchEndX = touch.clientX;
		const touchEndY = touch.clientY;

		const deltaX = touchEndX - touchStartX.current;
		const deltaY = touchEndY - touchStartY.current;

		// Solo procesar si el movimiento horizontal es mayor que el vertical (swipe horizontal)
		if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
			if (deltaX < 0) {
				// Swipe hacia la izquierda - siguiente tab
				scrollRight();
			} else {
				// Swipe hacia la derecha - tab anterior
				scrollLeft();
			}
		}

		touchStartX.current = null;
		touchStartY.current = null;
	};

	const handleScroll = () => {
		checkScroll();
	};

	// Funciones para cambiar de tab directamente
	const scrollLeft = () => {
		if (!activeTabId || categories.length === 0) return;
		
		const currentIndex = categories.findIndex(
			(cat: BookCategory) => cat.id === activeTabId
		);
		
		if (currentIndex > 0) {
			const previousCategory = categories[currentIndex - 1];
			handleTabChange(previousCategory.id);
		}
	};

	const scrollRight = () => {
		if (!activeTabId || categories.length === 0) return;
		
		const currentIndex = categories.findIndex(
			(cat: BookCategory) => cat.id === activeTabId
		);
		
		if (currentIndex < categories.length - 1) {
			const nextCategory = categories[currentIndex + 1];
			handleTabChange(nextCategory.id);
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

	// Calcular el número máximo de elementos en todas las categorías
	const maxContentItems = useMemo(() => {
		if (categories.length === 0) return 0;
		return Math.max(
			...categories.map((cat: BookCategory) => {
				const activeContent = (cat.content || []).filter(
					(c: any) => c.active !== false
				);
				return activeContent.length;
			})
		);
	}, [categories]);

	const renderContent = () => {
		if (!activeTabId || categories.length === 0) {
			return (
				<div className='py-6 sm:py-8 text-center px-2'>
					<p className='text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words'>
						No hay categorías disponibles.
					</p>
				</div>
			);
		}

		// Encontrar la categoría activa
		const activeCategory = categories.find(
			(cat: BookCategory) => cat.id === activeTabId
		);

		if (!activeCategory) {
			return (
				<div className='py-6 sm:py-8 text-center px-2'>
					<p className='text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words'>
						Categoría no encontrada.
					</p>
				</div>
			);
		}

		// Obtener el contenido de la categoría activa
		const categoryContent = activeCategory.content || [];

		// Filtrar solo contenido activo
		const activeContent = categoryContent.filter(
			(c: any) => c.active !== false
		);

		if (activeContent.length === 0) {
			return (
				<div className='py-6 sm:py-8 text-center px-2'>
					<p className='text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words'>
						No hay contenidos disponibles en esta categoría.
					</p>
				</div>
			);
		}

		return (
			<ul className='min-w-0'>
				{activeContent.map((content: any) => {
					const contentId = content.id;
					const contentTitle =
						content.title || content.name || 'Sin título';
					const contentUrl = content.url || null;
					const contentType = content.type || null;

					return (
						<TabContentItem
							key={contentId}
							id={contentId}
							bookId={book.id}
							title={contentTitle}
							description={content.description}
							url={contentUrl}
							type={contentType}
						/>
					);
				})}
			</ul>
		);
	};

	// Si no hay categorías, mostrar mensaje
	if (categories.length === 0) {
		return (
			<div className='py-6 sm:py-8 text-center px-2'>
				<p className='text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words'>
					No hay categorías disponibles para este libro.
				</p>
			</div>
		);
	}

	return (
		<>
			<div className='mb-3 sm:mb-4'>
				{/* Layout: flechas solo en desktop, tabs con scroll */}
				<div className='flex items-center gap-2 sm:gap-3'>
					{/* Botón de navegación izquierdo - solo visible en desktop */}
					{hasPreviousTab && (
						<button
							onClick={scrollLeft}
							className='hidden lg:flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-zinc-200 dark:border-slate-700 shadow-md hover:shadow-lg hover:bg-zinc-50 dark:hover:bg-slate-700 transition-all duration-200 active:scale-95'
							aria-label='Categoría anterior'
							title='Categoría anterior'
						>
							<ChevronLeft className='w-4.5 h-4.5 text-zinc-700 dark:text-zinc-300' />
						</button>
					)}

					{/* Contenedor de tabs con scroll horizontal fluido - relativo para gradientes */}
					<div className='relative flex-1 min-w-0'>
						{/* Gradiente sutil de fondo para mejor visibilidad */}
						{showLeftGradient && (
							<div
								className='absolute left-0 top-0 bottom-2 w-8 sm:w-12 z-10 pointer-events-none bg-gradient-to-r from-white via-white/60 to-transparent dark:from-zinc-900 dark:via-zinc-900/60 dark:to-transparent'
							/>
						)}
						{showRightGradient && (
							<div
								className='absolute right-0 top-0 bottom-2 w-8 sm:w-12 z-10 pointer-events-none bg-gradient-to-l from-white via-white/60 to-transparent dark:from-zinc-900 dark:via-zinc-900/60 dark:to-transparent'
							/>
						)}

						{/* Contenedor de tabs con scroll horizontal fluido */}
						<div
							ref={tabsRef}
							className='flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 pl-2 pr-4 scrollbar-hide scroll-smooth'
							onWheel={handleWheel}
							onScroll={handleScroll}
							style={{
								scrollbarWidth: 'none',
								msOverflowStyle: 'none',
								WebkitOverflowScrolling: 'touch',
								scrollBehavior: 'smooth',
								gap: '15px',
							}}
						>
							{categories.map((category: BookCategory) => {
								// Usar el título de la categoría si está disponible, sino usar un título por defecto
								const categoryTitle =
									category.category?.title ||
									`Categoría ${category.id.slice(0, 8)}`;
								const isActive = category.id === activeTabId;

								return (
									<button
										key={category.id}
										data-category-id={category.id}
										onClick={() => handleTabChange(category.id)}
										className={`shrink-0 rounded-full px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base md:text-sm font-bold uppercase tracking-wide leading-[18px] sm:leading-[20px] md:leading-[24px] transition-colors duration-200 whitespace-nowrap ${
											isActive
												? 'bg-brand text-white border-0 shadow-sm'
												: 'bg-transparent text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 border-0 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
										}`}
										style={{
											gap: '0px',
											paddingTop: '8px',
											paddingBottom: '8px',
											marginBottom: '10px',
										}}
									>
										{categoryTitle}
									</button>
								);
							})}
						</div>
					</div>

					{/* Botón de navegación derecho - solo visible en desktop */}
					{hasNextTab && (
						<button
							onClick={scrollRight}
							className='hidden lg:flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-zinc-200 dark:border-slate-700 shadow-md hover:shadow-lg hover:bg-zinc-50 dark:hover:bg-slate-700 transition-all duration-200 active:scale-95'
							aria-label='Siguiente categoría'
							title='Siguiente categoría'
						>
							<ChevronRight className='w-4.5 h-4.5 text-zinc-700 dark:text-zinc-300' />
						</button>
					)}
				</div>
			</div>
			{/* Contenedor de contenido con altura mínima calculada dinámicamente */}
			<div 
				ref={contentRef} 
				className='opacity-100 pt-4 sm:pt-6 md:pt-8 px-1 sm:px-2'
				style={{
					// Calcular altura mínima basada en el número máximo de elementos
					// Cada item tiene aproximadamente 60-80px de altura (con padding)
					// Agregamos un poco de padding extra para evitar cambios bruscos
					minHeight: maxContentItems > 0 
						? `${Math.max(120, maxContentItems * 65 + 40)}px` 
						: '120px',
				}}
				onWheel={handleContentWheel}
				onTouchStart={handleContentTouchStart}
				onTouchEnd={handleContentTouchEnd}
			>
				{renderContent()}
			</div>
		</>
	);
}
