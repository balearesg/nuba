import { activateCodeAction } from '../../../app/actions/books';
import BookGrid from '../../../components/books/book-grid';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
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
			<div className='text-sm text-zinc-500'>
				<span className='text-zinc-500'>Mi Nuba</span>{' '}
				<span className='text-zinc-400'>|</span>{' '}
				<span className='text-brand'>Mis libros</span>
			</div>

			{/* Saludo */}
			<h1 className='mt-20 pt-4 text-3xl font-bold text-zinc-900 md:mt-0 md:pt-0'>
				Hola {user ? `${user.name} ${user.surname}` : 'Usuario'}
			</h1>

			{/* Sección Agregar libro digital */}
			<section className='rounded-lg bg-zinc-100 p-6 shadow-sm'>
				<div className='mb-4'>
					<h2 className='mb-2 text-lg font-bold text-zinc-900'>
						Agregar libro digital
					</h2>
					<p className='text-sm text-zinc-600'>
						Activá tu libro digital ingresando el código que figura
						en tu libro en papel.
					</p>
				</div>
				<form
					action={activateCodeAction}
					className='flex flex-col gap-4 sm:flex-row sm:items-end'
				>
					<div className='flex-1'>
						<Input
							name='code'
							placeholder='Ingresá el código de tu libro'
							className='h-10 rounded-lg border-zinc-300 bg-white px-4 text-sm'
						/>
					</div>
					<Button
						type='submit'
						className='rounded-lg px-6 py-2 text-sm font-medium'
					>
						Agregar +
					</Button>
				</form>
			</section>

			{/* Sección Mis libros */}
			<section className='space-y-4'>
				<h2 className='text-lg font-semibold text-zinc-900'>
					Mis libros ({booksCount} títulos)
				</h2>
				{/* Grid horizontal de libros con animación fadeIn */}
				<BookGrid books={displayBooks} />
			</section>
		</div>
	);
}
