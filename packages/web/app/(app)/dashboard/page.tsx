'use client';

import { useMemo } from 'react';
import BookGrid from '../../../components/books/book-grid';
import BookCardSkeleton from '../../../components/books/book-card-skeleton';
import AddBookForm from '../../../components/books/add-book-form';
import { useAuth } from '../../../hooks/useAuth';
import { useUserBooks } from '../../../hooks/useUserBooks';
import type { IUserBook } from '@nuba/shared';

export default function DashboardPage() {
	const { user } = useAuth();
	const { userBooks, loading: userBooksLoading, refresh } = useUserBooks(
		user ? { userId: user.id } : undefined
	);

	// Extraer los libros desde userBooks (que contiene la relación user-book)
	// Cada userBook tiene un book asociado
	// Necesitamos mantener la referencia al userBook.id para la navegación
	const books = useMemo(() => {
		console.log('[Dashboard] userBooks:', userBooks, 'length:', userBooks?.length);
		
		if (!userBooks || userBooks.length === 0) {
			console.log('[Dashboard] No hay userBooks');
			return [];
		}
		
		// Mapear userBooks a libros, manteniendo la referencia al userBookId
		const mappedBooks = userBooks
			.map((userBook: IUserBook, index: number) => {
				console.log(`[Dashboard] Processing userBook ${index}:`, userBook);
				// El backend retorna el book en la propiedad book
				const book = (userBook as any).book;
				if (!book) {
					console.warn(`[Dashboard] userBook ${index} no tiene book:`, userBook);
					return null;
				}
				// Agregar userBookId al book para la navegación
				const mappedBook = {
					...book,
					userBookId: userBook.id, // ID de la relación user-book para usar en la navegación
				};
				console.log(`[Dashboard] Mapped book ${index}:`, mappedBook);
				return mappedBook;
			})
			.filter(Boolean); // Filtrar valores nulos/undefined
		
		console.log('[Dashboard] Final books:', mappedBooks, 'count:', mappedBooks.length);
		return mappedBooks;
	}, [userBooks]);

	const booksCount = books.length;

	return (
		<div className='space-y-8'>
			{/* Breadcrumbs */}
			<div className='text-sm text-zinc-500 dark:text-slate-400 transition-colors'>
				<span className='text-zinc-500 dark:text-slate-500'>Mi Nuba</span>{' '}
				<span className='text-zinc-400 dark:text-slate-600'>|</span>{' '}
				<span className='text-brand'>Mis libros</span>
			</div>

			{/* Saludo */}
			<h1 className='mt-20 pt-4 text-3xl font-bold text-zinc-900 dark:text-slate-100 md:mt-0 md:pt-0 transition-colors'>
				Hola {user ? `${user.names} ${user.lastNames || ''}`.trim() : 'Usuario'}
			</h1>

			{/* Sección Agregar libro digital */}
			<section className='rounded-lg bg-[#EAF5F5] dark:bg-[#022A2C] p-6 shadow-sm transition-colors'>
				<div className='mb-4'>
					<h2 className='mb-2 text-lg font-bold text-zinc-900 dark:text-teal-100'>
						Agregar libro digital
					</h2>
					<p className='text-sm text-zinc-600 dark:text-teal-200'>
						Activá tu libro digital ingresando el código que figura
						en tu libro en papel.
					</p>
				</div>
				<AddBookForm onSuccess={refresh} />
			</section>

			{/* Sección Mis libros */}
			<section className='space-y-4'>
				<h2 className='text-lg font-semibold text-zinc-900 dark:text-slate-100 transition-colors'>
					Mis libros ({userBooksLoading ? '...' : `${booksCount} títulos`})
				</h2>
				{/* Grid horizontal de libros con animación fadeIn */}
				{userBooksLoading ? (
					<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
						{Array.from({ length: 5 }).map((_, index) => (
							<BookCardSkeleton key={index} />
						))}
					</div>
				) : booksCount > 0 ? (
					<BookGrid books={books as any} />
				) : (
					<p className='text-zinc-500 dark:text-zinc-400'>
						No tienes libros activados aún.
					</p>
				)}
			</section>
		</div>
	);
}
