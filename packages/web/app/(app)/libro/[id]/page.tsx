import { notFound } from 'next/navigation';
import { getBook } from '../../../../lib/data';

export default function BookDetailPage({ params }: { params: { id: string } }) {
	const book = getBook(params.id);
	if (!book) return notFound();
	return (
		<div className='grid gap-6 md:grid-cols-[320px,1fr]'>
			<div className='rounded-2xl bg-white p-4 shadow-card'>
				<img
					src={book.coverUrl}
					alt={book.title}
					className='w-full rounded-xl object-cover'
				/>
			</div>
			<div className='space-y-4'>
				<div className='rounded-2xl bg-white p-4 shadow-card'>
					<div className='mb-3 flex flex-wrap items-center gap-3'>
						<button className='rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white'>
							Mi libro digital
						</button>
						<button className='rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700'>
							Contenidos digitales
						</button>
						<button className='rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700'>
							Actividades
						</button>
					</div>
					<ul className='space-y-2'>
						{book.chapters.map((c, i) => (
							<li
								key={c.id}
								className='flex items-start gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3'
							>
								<div className='mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand' />
								<div className='text-sm'>
									<span className='font-semibold'>
										Capítulo {i + 1}:
									</span>{' '}
									{c.title}
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
