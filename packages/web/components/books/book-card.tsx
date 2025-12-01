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
		<Link href={`/libro/${id}`}>
			<Card className="overflow-hidden rounded-lg transition hover:shadow-lg">
				<div className="aspect-[3/4] w-full">
					<img src={coverUrl} alt={title} className="h-full w-full object-cover" />
				</div>
			<CardContent className="space-y-1 p-3">
				<div className="line-clamp-2 text-sm font-medium">{title}</div>
				{series ? <div className="text-xs text-zinc-500">{series}</div> : null}
			</CardContent>
			</Card>
		</Link>
	);
}


