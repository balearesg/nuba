import BookGrid from '../../../components/books/book-grid';
import AddBookForm from '../../../components/books/add-book-form';
import { getSession } from '../../../lib/auth';
import { getAllBooks, getUserById, listUserBooks } from '../../../lib/data';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
	const session = await getSession();
	const userBooks = session ? listUserBooks(session.userId) : [];
	const user = session ? getUserById(session.userId) : undefined;
	const demoBooks = getAllBooks(); // fallback demo data
	const booksCount = userBooks.length || demoBooks.length;
	const displayBooks = userBooks.length ? userBooks : demoBooks;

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
				Hola {user ? `${user.name} ${user.surname}` : 'Usuario'}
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
				<AddBookForm />
			</section>

			{/* Sección Mis libros */}
			<section className='space-y-4'>
				<h2 className='text-lg font-semibold text-zinc-900 dark:text-slate-100 transition-colors'>
					Mis libros ({booksCount} títulos)
				</h2>
				{/* Grid horizontal de libros con animación fadeIn */}
				<BookGrid books={displayBooks} />
			</section>
		</div>
	);
}
