import { activateCodeAction } from '../../../app/actions/books';
import { getSession } from '../../../lib/auth';
import { getAllBooks, getUserById, listUserBooks } from '../../../lib/data';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import BookCard from '../../../components/books/book-card';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
	const session = await getSession();
	const userBooks = session ? listUserBooks(session.userId) : [];
	const user = session ? getUserById(session.userId) : undefined;
	const demoBooks = getAllBooks(); // fallback demo data
	return (
		<div className="space-y-8">
			<div className="space-y-1">
				<div className="text-xs text-zinc-400">
					<span className="text-zinc-500">Mi Nuba</span> <span className="text-zinc-400">|</span>{' '}
					<span className="text-[#2e7dd3]">Mis libros</span>
				</div>
				<div className="flex items-baseline justify-between">
					<h1 className="text-xl font-semibold">Hola {user ? `${user.name} ${user.surname}` : 'Usuario'}</h1>
					<Link className="text-sm text-zinc-500 hover:underline" href="/perfil">
						Mi perfil
					</Link>
				</div>
			</div>

			<section className="rounded-2xl bg-[#eaf5f5] p-6 shadow-card">
				<h2 className="mb-1 text-base font-semibold">Agregar libro digital</h2>
				<p className="mb-4 max-w-[520px] text-sm text-zinc-600">
					Activá tu libro digital ingresando el código que figura en tu libro en papel.
				</p>
				<form action={activateCodeAction} className="flex flex-col gap-3 md:flex-row">
					<Input name="code" placeholder="Ingresá el código de tu libro" className="md:flex-1" />
					<Button type="submit" className="rounded-full px-8">
						Agregar +
					</Button>
				</form>
			</section>

			<section className="space-y-3">
				<h2 className="text-base font-semibold">Mis libros ({(userBooks.length || demoBooks.length)} títulos)</h2>
				<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
					{(userBooks.length ? userBooks : demoBooks).map((b) => (
						<BookCard key={b.id} id={b.id} title={b.title} coverUrl={b.coverUrl} series={b.series} />
					))}
					{userBooks.length === 0 && (
						<div className="col-span-full rounded-2xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
							Mostrando una vista de ejemplo. Activá un libro con tu código para verlo aquí.
						</div>
					)}
				</div>
			</section>
		</div>
	);
}


