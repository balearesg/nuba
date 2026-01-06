'use client';

import { useEffect, useState } from 'react';
import BookCard from './book-card';
import { Book } from '../../lib/types';

export default function BookGrid({ books }: { books: Book[] }) {
	const [visibleCount, setVisibleCount] = useState(0);

	useEffect(() => {
		// Resetear contador cuando cambian los libros
		setVisibleCount(0);

		// Animar libros uno por uno con delay
		const timers = books.map((_, index) => {
			return setTimeout(() => {
				setVisibleCount((prev) => Math.max(prev, index + 1));
			}, index * 100); // 100ms de delay entre cada libro
		});

		return () => {
			timers.forEach((timer) => clearTimeout(timer));
		};
	}, [books]);

	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
			{books.map((book, index) => (
				<div
					key={book.id}
					className={`transition-opacity duration-500 ${
						index < visibleCount ? 'opacity-100' : 'opacity-0'
					}`}
					style={{
						transitionDelay: `${index * 100}ms`,
					}}
				>
					<BookCard
						id={book.id}
						title={book.name}
						coverUrl={book.coverImg || ''}
						series={(book as any).seriesName || undefined}
						userBookId={(book as any).userBookId}
						isExpired={(book as any).isExpired || false}
					/>
				</div>
			))}
		</div>
	);
}

