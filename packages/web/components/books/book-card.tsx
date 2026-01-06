'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '../ui/card';
import { Loader2, AlertCircle } from 'lucide-react';
import BookActivationModal from './book-activation-modal';
import { getExpirationMessage } from '../../lib/utils/expiration';

export default function BookCard({
	id,
	title,
	coverUrl,
	series,
	userBookId,
	isExpired,
}: {
	id: string;
	title: string;
	coverUrl: string;
	series?: string;
	userBookId?: string; // ID de la relación user-book (prioritario sobre id)
	isExpired?: boolean; // Indica si el libro está vencido
}) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const [showExpiredModal, setShowExpiredModal] = useState(false);
	
	// Usar userBookId si está disponible, sino usar id (bookId)
	const navigationId = userBookId || id;
	
	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
		
		// Si el libro está vencido, mostrar modal en lugar de navegar
		if (isExpired) {
			setShowExpiredModal(true);
			return;
		}
		
		setIsLoading(true);
		router.push(`/libro/${navigationId}`);
	};
	
	return (
		<>
			<a 
				href={`/libro/${navigationId}`} 
				onClick={handleClick}
				className="block group relative"
			>
				<Card className="overflow-hidden rounded-lg transition-transform duration-300 ease-out md:hover:scale-105">
					<div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100 dark:bg-slate-800 relative">
						<img
							src={coverUrl}
							alt={title}
							className={`h-full w-full object-cover transition-opacity duration-300 ${
								isLoading ? 'opacity-50' : isExpired ? 'opacity-60' : 'opacity-100'
							}`}
						/>
						{isExpired && (
							<div className="absolute inset-0 bg-amber-500/20 dark:bg-amber-900/30 flex items-center justify-center">
								<div className="bg-amber-500 dark:bg-amber-600 text-white px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2">
									<AlertCircle className="h-4 w-4" />
									<span className="text-xs font-semibold">Vencido</span>
								</div>
							</div>
						)}
						{isLoading && (
							<div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 dark:bg-slate-950/40">
								<Loader2 className="h-8 w-8 text-white animate-spin" />
							</div>
						)}
					</div>
					<CardContent className="space-y-1 p-3 transition-colors duration-300 group-hover:bg-zinc-50 dark:group-hover:bg-zinc-800">
						<div className="line-clamp-2 text-sm font-medium transition-colors duration-300 group-hover:text-brand">
							{title}
						</div>
						{series ? (
							<div className="text-xs text-zinc-500 dark:text-slate-400 transition-colors duration-300 group-hover:text-zinc-600 dark:group-hover:text-slate-200">
								{series}
							</div>
						) : null}
					</CardContent>
				</Card>
			</a>
			
			<BookActivationModal
				isOpen={showExpiredModal}
				bookId={null}
				errorMessage={getExpirationMessage()}
				onClose={() => setShowExpiredModal(false)}
			/>
		</>
	);
}


