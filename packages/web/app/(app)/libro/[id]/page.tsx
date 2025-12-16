'use client';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import PageTransition from '../../../../components/ui/page-transition';
import BookDetailSkeleton from '../../../../components/books/book-detail-skeleton';
import { useUserBook } from '../../../../hooks/useUserBook';
import TabsSection from './tabs-section';

export default function BookDetailPage() {
	const params = useParams();
	const id = params?.id as string;
	const { book, userBook, loading, error } = useUserBook(id || '');

	// Si no hay id, mostrar error
	if (!id) {
		return (
			<PageTransition>
				<div className='pt-24 md:pt-16 space-y-6'>
					<p className='text-red-500 dark:text-red-400'>ID de libro no válido</p>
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

	if (error || !book) {
		return (
			<PageTransition>
				<div className='pt-24 md:pt-16 space-y-6'>
					<p className='text-red-500 dark:text-red-400'>Error al cargar el libro</p>
				</div>
			</PageTransition>
		);
	}

	return (
		<PageTransition key={id}>
			<div className='pt-24 md:pt-16 space-y-6'>
				<div className='space-y-3'>
					<div className='text-xs leading-[17px] text-zinc-400 dark:text-zinc-500'>
						<span className='text-zinc-500 dark:text-zinc-400'>Mi Nuba</span>{' '}
						<span className='text-zinc-400 dark:text-zinc-600'>|</span>{' '}
						<span className='text-[#2e7dd3] dark:text-brand'>Mis libros</span>
					</div>
					<Link
						href='/dashboard'
						className='inline-flex items-center gap-1 text-sm text-brand hover:text-brand-600 transition-colors'
					>
						<ChevronLeft className='h-4 w-4' />
						<span>Volver</span>
					</Link>
					<div className='space-y-1'>
						<h1 className='text-xl font-bold leading-[28px] text-zinc-900 dark:text-slate-100'>
							{book.name}
						</h1>
						{book.description && (
							<p className='text-sm leading-[20px] text-zinc-500 dark:text-zinc-400'>
								{book.description}
							</p>
						)}
					</div>
				</div>
				<div className='grid gap-6 md:grid-cols-[534px,1fr]'>
					<div className='rounded-lg bg-white dark:bg-[rgb(24_24_27/0.8)] p-4 shadow-card'>
						{book.coverImg && (
							<img
								src={book.coverImg}
								alt={book.name}
								className='w-full rounded-lg object-cover'
							/>
						)}
					</div>
					<div className='space-y-4'>
						<div className='rounded-lg bg-white dark:bg-[rgb(24_24_27/0.8)] p-4 shadow-card'>
							<TabsSection book={book} userBook={userBook} />
						</div>
					</div>
				</div>
			</div>
		</PageTransition>
	);
}
