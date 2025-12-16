import Link from 'next/link';
import { Card, CardContent } from '../ui/card';

export default function BookCard({
	id,
	title,
	coverUrl,
	series,
	userBookId,
}: {
	id: string;
	title: string;
	coverUrl: string;
	series?: string;
	userBookId?: string; // ID de la relación user-book (prioritario sobre id)
}) {
	// Usar userBookId si está disponible, sino usar id (bookId)
	const navigationId = userBookId || id;
	
	return (
		<Link href={`/libro/${navigationId}`} className="block group">
			<Card className="overflow-hidden rounded-lg transition-transform duration-300 ease-out md:hover:scale-105">
				<div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100">
					<img
						src={coverUrl}
						alt={title}
						className="h-full w-full object-cover"
					/>
				</div>
				<CardContent className="space-y-1 p-3 transition-colors duration-300 group-hover:bg-zinc-50">
					<div className="line-clamp-2 text-sm font-medium transition-colors duration-300 group-hover:text-brand">
						{title}
					</div>
					{series ? (
						<div className="text-xs text-zinc-500 transition-colors duration-300 group-hover:text-zinc-600">
							{series}
						</div>
					) : null}
				</CardContent>
			</Card>
		</Link>
	);
}


