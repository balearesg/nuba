export default function BookDetailSkeleton() {
	return (
		<div className='pt-24 md:pt-16 space-y-6'>
			{/* Breadcrumbs y navegación skeleton */}
			<div className='space-y-3'>
				{/* Breadcrumbs skeleton */}
				<div className='text-xs leading-[17px] space-x-1'>
					<span className='inline-block h-3 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<span className='inline-block h-3 w-1 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<span className='inline-block h-3 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				</div>
				
				{/* Botón Volver skeleton */}
				<div className='inline-flex items-center gap-1'>
					<div className='h-4 w-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				</div>
				
				{/* Título y descripción skeleton */}
				<div className='space-y-1'>
					<div className='h-7 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-5 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-5 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				</div>
			</div>
			
			{/* Grid principal: portada y contenido */}
			<div className='grid gap-6 md:grid-cols-[534px,1fr]'>
				{/* Portada del libro skeleton */}
				<div className='rounded-lg bg-white dark:bg-[rgb(24_24_27/0.8)] p-4 shadow-card'>
					<div className='w-full aspect-[3/4] bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse' />
				</div>
				
				{/* Contenedor de tabs y contenido skeleton */}
				<div className='space-y-4'>
					<div className='rounded-lg bg-white dark:bg-[rgb(24_24_27/0.8)] p-4 shadow-card'>
						{/* Tabs skeleton */}
						<div className='mb-4 flex items-center gap-3 overflow-x-auto pb-2'>
							<div className='shrink-0 h-9 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse' />
							<div className='shrink-0 h-9 w-28 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse' />
							<div className='shrink-0 h-9 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse' />
						</div>
						
						{/* Contenido skeleton */}
						<div className='space-y-4'>
							<div className='h-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
							<div className='h-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
							<div className='h-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

