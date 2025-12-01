'use client';

import { useRef } from 'react';

export default function TabsSection() {
	const tabsRef = useRef<HTMLDivElement>(null);

	const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		if (tabsRef.current) {
			e.preventDefault();
			tabsRef.current.scrollLeft += e.deltaY;
		}
	};

	return (
		<div
			ref={tabsRef}
			className='mb-4 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide'
			onWheel={handleWheel}
			style={{
				scrollbarWidth: 'none',
				msOverflowStyle: 'none',
				WebkitOverflowScrolling: 'touch',
			}}
		>
			<button className='shrink-0 rounded-[8px] bg-brand px-4 py-2 text-sm font-medium leading-[18px] text-white'>
				Mi libro digital
			</button>
			<button className='shrink-0 rounded-[8px] border border-zinc-300 bg-white px-4 py-2 text-sm font-medium leading-[18px] text-zinc-700'>
				Contenidos digitales
			</button>
			<button className='shrink-0 rounded-[8px] border border-zinc-300 bg-white px-4 py-2 text-sm font-medium leading-[18px] text-zinc-700'>
				Actividades
			</button>
		</div>
	);
}

