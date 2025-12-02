import Link from 'next/link';
import { Card, CardContent } from '../ui/card';

export default function BookCard({
	id,
	title,
	coverUrl,
	series,
}: {
	id: string;
	title: string;
	coverUrl: string;
	series?: string;
}) {
	return (
		<Link href={`/libro/${id}`} className="block group">
			<Card className="overflow-hidden rounded-lg transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:-translate-y-2">
				<div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100">
					<img
						src={coverUrl}
						alt={title}
						className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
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


