import { Card, CardContent } from '../ui/card';

export default function DashboardSkeleton() {
	return (
		<div className='space-y-6 pb-12 md:pb-16'>
			{/* Breadcrumbs skeleton */}
			<div className='text-sm text-zinc-500 dark:text-slate-400 transition-colors pt-2'>
				<div className='flex items-center gap-1'>
					<div className='h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-4 w-1 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				</div>
			</div>

			{/* Saludo skeleton */}
			<div className='h-9 w-64 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />

			{/* Sección Agregar libro digital skeleton */}
			<section className='rounded-lg bg-[#EAF5F5] dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-sm transition-colors'>
				<div className='flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'>
					{/* Texto descriptivo skeleton */}
					<div className='flex-shrink-0 lg:max-w-md space-y-3'>
						<div className='h-6 w-40 bg-zinc-300/50 dark:bg-zinc-700/50 rounded animate-pulse' />
						<div className='space-y-2'>
							<div className='h-4 w-full bg-zinc-300/50 dark:bg-zinc-700/50 rounded animate-pulse' />
							<div className='h-4 w-5/6 bg-zinc-300/50 dark:bg-zinc-700/50 rounded animate-pulse' />
						</div>
					</div>
					{/* Formulario skeleton */}
					<div className='flex-1 lg:max-w-lg space-y-3'>
						<div className='h-10 w-full bg-zinc-300/50 dark:bg-zinc-700/50 rounded animate-pulse' />
						<div className='h-10 w-32 bg-zinc-300/50 dark:bg-zinc-700/50 rounded animate-pulse' />
					</div>
				</div>
			</section>

			{/* Sección Mis libros skeleton */}
			<section className='space-y-4'>
				{/* Título skeleton */}
				<div className='h-7 w-40 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				
				{/* Grid de libros skeleton - Aumentar cantidad para mantener altura similar */}
				<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
					{Array.from({ length: 10 }).map((_, index) => (
						<div key={index} className="block">
							<Card className="overflow-hidden rounded-lg">
								{/* Skeleton para la portada del libro */}
								<div className="aspect-[3/4] w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
								
								{/* Skeleton para el contenido */}
								<CardContent className="space-y-1 !p-3">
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
					))}
				</div>
			</section>
		</div>
	);
}

