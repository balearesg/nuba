'use client';

import { useState, useRef, useEffect } from 'react';
import { Book } from '../../../../lib/types';
import { gsap } from 'gsap';

type TabId = 'book' | 'digital' | 'activities';

interface TabsSectionProps {
	book: Book;
}

export default function TabsSection({ book }: TabsSectionProps) {
	const tabsRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [activeTab, setActiveTab] = useState<TabId>('book');
	const [isTransitioning, setIsTransitioning] = useState(false);

	const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		if (tabsRef.current) {
			e.preventDefault();
			tabsRef.current.scrollLeft += e.deltaY;
		}
	};

	const handleTabChange = (tabId: TabId) => {
		if (tabId === activeTab || isTransitioning) return;
		
		setIsTransitioning(true);
		
		// Fade out
		if (contentRef.current) {
			gsap.to(contentRef.current, {
				opacity: 0,
				duration: 0.2,
				ease: 'power2.in',
				onComplete: () => {
					setActiveTab(tabId);
					// Fade in después de cambiar el contenido
					setTimeout(() => {
						if (contentRef.current) {
							gsap.fromTo(
								contentRef.current,
								{ opacity: 0 },
								{
									opacity: 1,
									duration: 0.3,
									ease: 'power2.out',
									onComplete: () => setIsTransitioning(false),
								}
							);
						}
					}, 50);
				},
			});
		}
	};

	const renderContent = () => {
		switch (activeTab) {
			case 'book':
				return (
					<ul className='divide-y divide-zinc-200'>
						{book.chapters.map((c, i) => {
							const chapterMatch = c.title.match(/^Capítulo (\d+):\s*(.+)$/);
							const isIndex = c.title.toLowerCase().includes('índice');
							let indexMatch = null;
							if (isIndex) {
								indexMatch = c.title.match(/^Índice:\s*(.+)$/i);
							}

							return (
								<li
									key={c.id}
									className='flex items-start gap-3 py-2.5 first:pt-0 last:pb-0'
								>
									<div className='mt-2 h-2 w-2 shrink-0 rounded-full bg-brand' />
									<div className='text-base leading-[22px] text-zinc-900'>
										{isIndex && indexMatch ? (
											<>
												<span className='font-semibold'>Índice:</span> {indexMatch[1]}
											</>
										) : isIndex ? (
											<>
												<span className='font-semibold'>Índice:</span> Índice
											</>
										) : chapterMatch ? (
											<>
												<span className='font-semibold'>Capítulo {chapterMatch[1]}:</span>{' '}
												{chapterMatch[2]}
											</>
										) : (
											<>
												<span className='font-semibold'>Capítulo {i + 1}:</span> {c.title}
											</>
										)}
									</div>
								</li>
							);
						})}
					</ul>
				);
			case 'digital':
				return (
					<ul className='divide-y divide-zinc-200'>
						{(book.digitalContents || []).map((content) => (
							<li
								key={content.id}
								className='flex items-start gap-3 py-2.5 first:pt-0 last:pb-0'
							>
								<div className='mt-2 h-2 w-2 shrink-0 rounded-full bg-brand' />
								<div className='flex-1'>
									<div className='text-base leading-[22px] font-medium text-zinc-900'>
										{content.title}
									</div>
									{content.description && (
										<div className='mt-1 text-sm leading-[20px] text-zinc-500'>
											{content.description}
										</div>
									)}
								</div>
							</li>
						))}
					</ul>
				);
			case 'activities':
				return (
					<ul className='divide-y divide-zinc-200'>
						{(book.activities || []).map((activity) => (
							<li
								key={activity.id}
								className='flex items-start gap-3 py-2.5 first:pt-0 last:pb-0'
							>
								<div className='mt-2 h-2 w-2 shrink-0 rounded-full bg-brand' />
								<div className='flex-1'>
									<div className='text-base leading-[22px] font-medium text-zinc-900'>
										{activity.title}
									</div>
									{activity.description && (
										<div className='mt-1 text-sm leading-[20px] text-zinc-500'>
											{activity.description}
										</div>
									)}
								</div>
							</li>
						))}
					</ul>
				);
			default:
				return null;
		}
	};

	return (
		<>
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
				<button
					onClick={() => handleTabChange('book')}
					className={`shrink-0 rounded-[8px] px-4 py-2 text-sm font-medium leading-[18px] transition-colors ${
						activeTab === 'book'
							? 'bg-brand text-white'
							: 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
					}`}
				>
					Mi libro digital
				</button>
				<button
					onClick={() => handleTabChange('digital')}
					className={`shrink-0 rounded-[8px] px-4 py-2 text-sm font-medium leading-[18px] transition-colors ${
						activeTab === 'digital'
							? 'bg-brand text-white'
							: 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
					}`}
				>
					Contenidos digitales
				</button>
				<button
					onClick={() => handleTabChange('activities')}
					className={`shrink-0 rounded-[8px] px-4 py-2 text-sm font-medium leading-[18px] transition-colors ${
						activeTab === 'activities'
							? 'bg-brand text-white'
							: 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
					}`}
				>
					Actividades
				</button>
			</div>
			<div ref={contentRef} className='opacity-100'>
				{renderContent()}
			</div>
		</>
	);
}

