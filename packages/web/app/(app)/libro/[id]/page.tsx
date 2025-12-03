import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageTransition from '../../../../components/ui/page-transition';
import { getBook } from '../../../../lib/data';
import TabsSection from './tabs-section';

export default function BookDetailPage({ params }: { params: { id: string } }) {
	const book = getBook(params.id);
	if (!book) return notFound();

	return (
		<PageTransition key={params.id}>
			<div className='pt-24 md:pt-16 space-y-6'>
				<div className='space-y-3'>
					<div className='text-xs leading-[17px] text-zinc-400'>
						<span className='text-zinc-500'>Mi Nuba</span>{' '}
						<span className='text-zinc-400'>|</span>{' '}
						<span className='text-[#2e7dd3]'>Mis libros</span>
					</div>
					<Link
						href='/dashboard'
						className='inline-flex items-center gap-1 text-sm text-brand hover:text-brand-600 transition-colors'
					>
						<ChevronLeft className='h-4 w-4' />
						<span>Volver</span>
					</Link>
					<div className='space-y-1'>
						<h1 className='text-xl font-bold leading-[28px] text-zinc-900'>
							{book.title}
						</h1>
						{book.series && (
							<p className='text-sm leading-[20px] text-zinc-500'>
								{book.series}
							</p>
						)}
					</div>
				</div>
				<div className='grid gap-6 md:grid-cols-[534px,1fr]'>
					<div className='rounded-lg bg-white p-4 shadow-card'>
						<img
							src={book.coverUrl}
							alt={book.title}
							className='w-full rounded-lg object-cover'
						/>
					</div>
					<div className='space-y-4'>
						<div className='rounded-lg bg-white p-4 shadow-card'>
							<TabsSection book={book} />
						</div>
					</div>
				</div>
			</div>
		</PageTransition>
	);
}
