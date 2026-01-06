'use client';

import { ChevronLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import BookDetailSkeleton from '../../../../components/books/book-detail-skeleton';
import BookUnavailableError from '../../../../components/ui/book-unavailable-error';
import PageTransition from '../../../../components/ui/page-transition';
import { useUserBook } from '../../../../hooks/useUserBook';
import TabsSection from './tabs-section';

export default function BookDetailPage() {
	const params = useParams();
	const router = useRouter();
	const id = params?.id as string;
	const { book, userBook, loading, error, errorCode } = useUserBook(id || '');

	// Si no hay id, mostrar error
	if (!id) {
		return (
			<PageTransition>
				<div className='space-y-6 px-4 sm:px-6 lg:px-8'>
					<p className='text-red-500 dark:text-red-400'>
						ID de libro no válido
					</p>
				</div>
			</PageTransition>
		);
	}

	if (loading) {
		return (
			<PageTransition>
				<BookDetailSkeleton />
			</PageTransition>
		);
	}

	if (errorCode === 403 && error) {
		return (
			<PageTransition>
				<BookUnavailableError message={error} />
			</PageTransition>
		);
	}

	// Otros errores (solo mostrar si no está cargando y hay un error real)
	// No mostrar error solo porque book sea null durante la carga inicial
	if (!loading && error && errorCode !== 403) {
		return (
			<PageTransition>
				<div className='space-y-6 px-4 sm:px-6 lg:px-8'>
					<p className='text-red-500 dark:text-red-400'>
						Error al cargar el libro
					</p>
				</div>
			</PageTransition>
		);
	}

	// Si no hay libro después de cargar y no hay error, mostrar mensaje
	// Solo mostrar si realmente se intentó cargar (no durante la carga inicial)
	if (!loading && !book && !error) {
		return (
			<PageTransition>
				<div className='space-y-6 px-4 sm:px-6 lg:px-8'>
					<p className='text-zinc-500 dark:text-slate-400'>
						No se encontró el libro
					</p>
				</div>
			</PageTransition>
		);
	}

	return (
		<PageTransition key={id}>
			<div className='px-2.5 sm:px-4 md:px-6 lg:px-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto overflow-x-hidden'>
				{/* Mobile Header with Back Button */}
				<div className='flex items-center gap-2 mb-4 sm:mb-6'>
					<button
						onClick={() => router.back()}
						className='group flex items-center text-sm font-medium text-[#8CC63F] hover:text-[#7ab035] transition-colors'
						aria-label='Volver'
					>
						<ChevronLeft className='h-5 w-5 mr-1' />
						Volver
					</button>
				</div>

				{/* Book Header - Horizontal Card Layout (Media Object) */}
				<div className='flex gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6'>
					{/* Book Cover - Small size */}
					{book.coverImg && (
						<div className='shrink-0'>
							<img
								src={book.coverImg}
								alt={book.name}
								className='w-24 h-32 sm:w-28 sm:h-40 md:w-32 md:h-44 rounded-md object-cover shadow-md'
							/>
						</div>
					)}
					{/* Book Info - Flexible column */}
					<div className='flex-1 min-w-0 space-y-2'>
						<h2 className='text-lg sm:text-xl md:text-2xl font-bold leading-tight text-zinc-900 dark:text-slate-100 break-words'>
							{book.name}
						</h2>
						{book.description && (
							<p className='text-sm sm:text-base leading-relaxed text-zinc-500 dark:text-slate-400 break-words line-clamp-3'>
								{book.description}
							</p>
						)}
					</div>
				</div>

				{/* Tabs Section */}
				<div className='rounded-lg bg-white dark:bg-[rgb(28_30_40/0.8)] p-3 sm:p-4 md:p-5 lg:p-6 shadow-card min-w-0 overflow-hidden border border-zinc-200 dark:border-slate-700'>
					<TabsSection book={book} userBook={userBook} />
				</div>
			</div>
		</PageTransition>
	);
}
