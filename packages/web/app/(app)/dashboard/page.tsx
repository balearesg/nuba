'use client';

import { useMemo } from 'react';
import AddBookForm from '../../../components/books/add-book-form';
import BookGrid from '../../../components/books/book-grid';
import DashboardSkeleton from '../../../components/books/dashboard-skeleton';
import { useAuth } from '../../../hooks/useAuth';
import { useUserBooks } from '../../../hooks/useUserBooks';
import type { IUserBook } from '../../../lib/types';
import { isBookExpired } from '../../../lib/utils/expiration';

export default function DashboardPage() {
	const { user, loading: authLoading } = useAuth();
	
	// Memorizar params para evitar recrear el objeto en cada render
	const userBooksParams = useMemo(() => {
		return user?.id ? { userId: user.id } : undefined;
	}, [user?.id]);
	
	const { userBooks, loading: userBooksLoading, error: userBooksError, refresh } = useUserBooks(userBooksParams);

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
				// Agregar userBookId y información de vencimiento al book
				const timeCreated = userBook.timeCreated || null;
				const duration = (book as any).duration || 365; // Duración en días (default 365 si no está presente)
				const mappedBook = {
					...book,
					userBookId: userBook.id, // ID de la relación user-book para usar en la navegación
					timeCreated, // Fecha de registro para verificar vencimiento
					isExpired: timeCreated ? isBookExpired(timeCreated, duration) : false, // Indicador de vencimiento usando duration del book
				};
				console.log(`[Dashboard] Mapped book ${index}:`, mappedBook);
				return mappedBook;
			})
			.filter(Boolean); // Filtrar valores nulos/undefined
		
		console.log('[Dashboard] Final books:', mappedBooks, 'count:', mappedBooks.length);
		return mappedBooks;
	}, [userBooks]);

	const booksCount = books.length;

	// Mostrar skeleton mientras carga la autenticación o los libros
	if (authLoading || userBooksLoading) {
		return <DashboardSkeleton />;
	}

	return (
		<div className='space-y-6 pb-12 md:pb-16 animate-in fade-in duration-300'>
			{/* Breadcrumbs */}
			<div className='text-sm text-zinc-500 dark:text-slate-400 transition-colors pt-2'>
				<span className='text-zinc-500 dark:text-slate-500'>Mi Nuba</span>{' '}
				<span className='text-zinc-400 dark:text-slate-600'>|</span>{' '}
				<span className='text-brand'>Mis libros</span>
			</div>

			{/* Saludo */}
			<h1 className='text-3xl font-bold text-zinc-900 dark:text-slate-100 transition-colors'>
				Hola {user ? `${user.names} ${user.lastNames || ''}`.trim() : 'Usuario'}
			</h1>

		{/* Sección Agregar libro digital */}
		<section className='rounded-lg bg-[#EAF5F5] dark:bg-slate-800 dark:border dark:border-teal-500/30 p-6 shadow-sm transition-colors'>
			<div className='flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'>
				<div className='flex-shrink-0 lg:max-w-md'>
					<h2 className='mb-2 text-lg font-bold text-zinc-900 dark:text-slate-100'>
						Agregar libro digital
					</h2>
					<p className='text-sm text-zinc-600 dark:text-slate-400'>
						Activá tu libro digital ingresando el código que figura
						en tu libro en papel.
					</p>
				</div>
				<div className='flex-1 lg:max-w-lg'>
					<AddBookForm onSuccess={refresh} />
				</div>
			</div>
		</section>

			{/* Sección Mis libros */}
			<section className='space-y-4'>
				<h2 className='text-lg font-semibold text-zinc-900 dark:text-slate-100 transition-colors'>
					Mis libros ({userBooksLoading ? '...' : `${booksCount} títulos`})
				</h2>
				{/* Grid horizontal de libros con animación fadeIn */}
				{userBooksError ? (
					<div className='rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4'>
						<p className='text-red-800 dark:text-red-200 font-medium'>
							Error al cargar los libros
						</p>
						<p className='text-red-600 dark:text-red-300 text-sm mt-1'>
							{userBooksError}
						</p>
						<button
							onClick={() => refresh()}
							className='mt-3 text-sm text-red-700 dark:text-red-300 hover:text-red-900 dark:hover:text-red-100 underline'
						>
							Reintentar
						</button>
					</div>
				) : userBooksLoading ? null : booksCount > 0 ? (
					<BookGrid books={books as any} />
				) : (
					<p className='text-zinc-500 dark:text-slate-400'>
						No tenés libros activados aún.
					</p>
				)}
			</section>
		</div>
	);
}
