import { activateCodeAction } from '../../../app/actions/books';
import { getSession } from '../../../lib/auth';
import { getAllBooks, getUserById, listUserBooks } from '../../../lib/data';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import BookCard from '../../../components/books/book-card';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
	const session = await getSession();
	const userBooks = session ? listUserBooks(session.userId) : [];
	const user = session ? getUserById(session.userId) : undefined;
	const demoBooks = getAllBooks(); // fallback demo data
	return (
		<div className="space-y-6">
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

			<section className="rounded-lg bg-[#eaf5f5] p-6 shadow-card">
				<div className="mb-4 space-y-5">
					<h2 className="text-xl font-bold text-[#011314]">Agregar libro digital</h2>
					<p className="text-base leading-[22.4px] text-[#3f403a]">
						Activá tu libro digital ingresando el código que figura en tu libro en papel.
					</p>
				</div>
				<form action={activateCodeAction} className="flex flex-col gap-4">
					<Input
						name="code"
						placeholder="Ingresá el código de tu libro"
						className="h-9 rounded-lg border-[#c4c5bf] bg-[#f8f8f7] px-2 text-xs placeholder:text-xs"
					/>
					<Button type="submit" className="h-8 rounded-lg px-4 text-xs">
						Agregar
						<Plus className="ml-1 h-3 w-3" />
					</Button>
				</form>
			</section>

			<section className="space-y-3">
				<h2 className="text-base font-semibold">Mis libros ({(userBooks.length || demoBooks.length)} títulos)</h2>
				<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
					{(userBooks.length ? userBooks : demoBooks).map((b) => (
						<BookCard key={b.id} id={b.id} title={b.title} coverUrl={b.coverUrl} series={b.series} />
					))}
				</div>
			</section>
		</div>
	);
}


