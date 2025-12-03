'use client';

import { gsap } from 'gsap';
import { useRef, useState } from 'react';
import { Book } from '../../../../lib/types';
import TabContentItem from './tab-content-item';

type TabId = 'book' | 'digital' | 'activities';

interface TabsSectionProps {
	book: Book;
}

export default function TabsSection({ book }: TabsSectionProps) {
	const tabsRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [activeTab, setActiveTab] = useState<TabId>('book');
	const [isTransitioning, setIsTransitioning] = useState(false);

	// Validar que el libro tenga datos
	if (!book) {
		return (
			<div className='py-8 text-center'>
				<p className='text-sm text-zinc-500'>
					Error al cargar el libro.
				</p>
			</div>
		);
	}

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
				const enabledChapters = (book.chapters || []).filter(
					(c) => c.enabled
				);
				if (enabledChapters.length === 0) {
					return (
						<div className='py-8 text-center'>
							<p className='text-sm text-zinc-500'>
								No hay capítulos disponibles.
							</p>
						</div>
					);
				}
				return (
					<ul className='divide-y divide-zinc-200'>
						{enabledChapters.map((c, i) => {
							const chapterMatch = c.title.match(
								/^Capítulo (\d+):\s*(.+)$/
							);
							const isIndex = c.title
								.toLowerCase()
								.includes('índice');
							let indexMatch = null;
							if (isIndex) {
								indexMatch = c.title.match(/^Índice:\s*(.+)$/i);
							}

							let formattedTitle;
							if (isIndex && indexMatch) {
								formattedTitle = (
									<>
										<span className='font-semibold'>
											Índice:
										</span>{' '}
										{indexMatch[1]}
									</>
								);
							} else if (isIndex) {
								formattedTitle = (
									<>
										<span className='font-semibold'>
											Índice:
										</span>{' '}
										Índice
									</>
								);
							} else if (chapterMatch) {
								formattedTitle = (
									<>
										<span className='font-semibold'>
											Capítulo {chapterMatch[1]}:
										</span>{' '}
										{chapterMatch[2]}
									</>
								);
							} else {
								formattedTitle = (
									<>
										<span className='font-semibold'>
											Capítulo {i + 1}:
										</span>{' '}
										{c.title}
									</>
								);
							}

							return (
								<TabContentItem
									key={c.id}
									id={c.id}
									bookId={book.id}
									title={formattedTitle}
								/>
							);
						})}
					</ul>
				);
			case 'digital':
				const enabledDigitalContents = (
					book.digitalContents || []
				).filter((c) => c.enabled);
				if (enabledDigitalContents.length === 0) {
					return (
						<div className='py-8 text-center'>
							<p className='text-sm text-zinc-500'>
								No hay contenidos digitales disponibles.
							</p>
						</div>
					);
				}
				return (
					<ul className='divide-y divide-zinc-200'>
						{enabledDigitalContents.map((content) => (
							<TabContentItem
								key={content.id}
								id={content.id}
								bookId={book.id}
								title={content.title}
								description={content.description}
							/>
						))}
					</ul>
				);
			case 'activities':
				const enabledActivities = (book.activities || []).filter(
					(a) => a.enabled
				);
				if (enabledActivities.length === 0) {
					return (
						<div className='py-8 text-center'>
							<p className='text-sm text-zinc-500'>
								No hay actividades disponibles.
							</p>
						</div>
					);
				}
				return (
					<ul className='divide-y divide-zinc-200'>
						{enabledActivities.map((activity) => (
							<TabContentItem
								key={activity.id}
								id={activity.id}
								bookId={book.id}
								title={activity.title}
								description={activity.description}
							/>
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
