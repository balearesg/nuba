import { Card, CardContent } from '../ui/card';

export default function BookCardSkeleton() {
	return (
		<div className="block">
			<Card className="overflow-hidden rounded-lg">
				{/* Skeleton para la portada del libro */}
				<div className="aspect-[3/4] w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
				
				{/* Skeleton para el contenido */}
				<CardContent className="space-y-1 p-3">
					{/* Skeleton para el título */}
					<div className="space-y-2">
						<div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
						<div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 animate-pulse" />
					</div>
					{/* Skeleton para la serie (opcional) */}
					<div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2 animate-pulse" />
				</CardContent>
			</Card>
		</div>
	);
}

