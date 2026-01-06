export default function BookDetailSkeleton() {
	return (
		<div className='px-2.5 sm:px-4 md:px-6 lg:px-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto'>
			{/* Mobile Header with Back Button skeleton */}
			<div className='flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6'>
				{/* Botón atrás skeleton */}
				<div className='shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse' />
				{/* Título skeleton */}
				<div className='flex-1 h-6 sm:h-7 md:h-8 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
			</div>

			{/* Book Header - Horizontal Card Layout skeleton */}
			<div className='flex gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6'>
				{/* Book Cover skeleton - Small size */}
				<div className='shrink-0 w-24 h-32 sm:w-28 sm:h-40 md:w-32 md:h-44 rounded-md bg-zinc-200 dark:bg-zinc-800 animate-pulse' />
				
				{/* Book Info skeleton - Flexible column */}
				<div className='flex-1 min-w-0 space-y-2'>
					<div className='h-6 sm:h-7 md:h-8 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-4 sm:h-5 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					<div className='h-4 sm:h-5 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
				</div>
			</div>

			{/* Tabs Section skeleton */}
			<div className='rounded-lg bg-white dark:bg-[rgb(28_30_40/0.8)] p-3 sm:p-4 md:p-5 lg:p-6 shadow-card min-w-0 overflow-hidden border border-zinc-200 dark:border-zinc-700'>
				{/* Tabs skeleton - sin flechas */}
				<div className='mb-3 sm:mb-4'>
					<div className='flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 pl-2'>
						<div className='shrink-0 h-8 sm:h-9 md:h-10 w-24 sm:w-28 md:w-32 bg-zinc-200 dark:bg-zinc-800 rounded-[4px] sm:rounded-[6px] md:rounded-[8px] animate-pulse' />
						<div className='shrink-0 h-8 sm:h-9 md:h-10 w-28 sm:w-32 md:w-36 bg-zinc-200 dark:bg-zinc-800 rounded-[4px] sm:rounded-[6px] md:rounded-[8px] animate-pulse' />
						<div className='shrink-0 h-8 sm:h-9 md:h-10 w-20 sm:w-24 md:w-28 bg-zinc-200 dark:bg-zinc-800 rounded-[4px] sm:rounded-[6px] md:rounded-[8px] animate-pulse' />
					</div>
				</div>
				
				{/* Content List skeleton - con icono, texto y chevron */}
				<div className='space-y-0 pt-4 sm:pt-6 md:pt-8 px-1 sm:px-2'>
					{/* Item 1 */}
					<div className='flex items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 px-2 sm:px-3 border-b border-zinc-200 dark:border-zinc-700'>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						<div className='flex-1 min-w-0 space-y-2'>
							<div className='h-5 sm:h-6 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
							<div className='h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						</div>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					</div>
					{/* Item 2 */}
					<div className='flex items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 px-2 sm:px-3 border-b border-zinc-200 dark:border-zinc-700'>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						<div className='flex-1 min-w-0 space-y-2'>
							<div className='h-5 sm:h-6 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
							<div className='h-4 w-5/6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						</div>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					</div>
					{/* Item 3 */}
					<div className='flex items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 px-2 sm:px-3'>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						<div className='flex-1 min-w-0 space-y-2'>
							<div className='h-5 sm:h-6 w-4/5 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
							<div className='h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
						</div>
						<div className='shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse' />
					</div>
				</div>
			</div>
		</div>
	);
}

