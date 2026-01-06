'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getBookById } from '../../lib/api/books-browser';
import type { IBook } from '../../lib/types';
import { getExpirationMessage } from '../../lib/utils/expiration';
import { Button } from '../ui/button';

interface BookActivationModalProps {
	isOpen: boolean;
	bookId: string | null;
	errorMessage?: string | null;
	onClose: () => void;
}

export default function BookActivationModal({
	isOpen,
	bookId,
	errorMessage,
	onClose,
}: BookActivationModalProps) {
	const [book, setBook] = useState<IBook | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const isError = !!errorMessage;
	// Verificar si el error es de expiración para mostrar un título diferente
	const isExpirationError = errorMessage === getExpirationMessage();

	useEffect(() => {
		if (isOpen && bookId && !isError) {
			setLoading(true);
			setError(null);
			getBookById(bookId)
				.then((bookData) => {
					setBook(bookData);
					setLoading(false);
				})
				.catch((err) => {
					setError('No se pudo cargar la información del libro');
					setLoading(false);
					console.error('Error loading book:', err);
				});
		} else {
			setBook(null);
			setError(null);
		}
	}, [isOpen, bookId, isError]);

	const handleAccept = () => {
		if (isError) {
			// En caso de error, solo cerrar el modal
			onClose();
		} else {
			// En caso de éxito, recargar la página
			window.location.reload();
		}
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-50 flex items-center justify-center">
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="absolute inset-0 bg-slate-950/40"
						onClick={onClose}
					/>
					<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

					{/* Modal */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.95 }}
						transition={{ duration: 0.2, ease: 'easeOut' }}
						className="relative z-10 w-full max-w-md mx-4 rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-xl transition-colors"
					>
						{/* Close button */}
						<button
							type="button"
							onClick={onClose}
							className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
							aria-label="Cerrar modal"
						>
							<X className="h-5 w-5" />
						</button>

						{isError ? (
							<>
								{/* Error Icon */}
								<div className="flex justify-center mb-4">
									<div className="relative">
										<div className="absolute inset-0 bg-amber-100 dark:bg-amber-900/30 rounded-full blur-xl opacity-50" />
										<div className="relative bg-amber-50 dark:bg-amber-900/20 rounded-full p-4">
											<AlertCircle className="h-12 w-12 text-amber-500 dark:text-amber-400" />
										</div>
									</div>
								</div>

								{/* Error Content */}
								<div className="text-center space-y-4">
									<h2 className="text-xl font-semibold text-zinc-900 dark:text-slate-100">
										{isExpirationError ? 'Contenido no disponible' : 'No se pudo activar el libro'}
									</h2>
									<p className="text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
										{errorMessage}
									</p>
								</div>
							</>
						) : loading ? (
							<div className="flex flex-col items-center justify-center py-8">
								<Loader2 className="h-8 w-8 animate-spin text-green-500 dark:text-green-400 mb-4" />
								<p className="text-sm text-zinc-600 dark:text-slate-400">Cargando información del libro...</p>
							</div>
						) : error ? (
							<div className="text-center space-y-4 py-4">
								<div className="flex justify-center mb-4">
									<div className="relative">
										<div className="absolute inset-0 bg-green-100 dark:bg-green-900/30 rounded-full blur-xl opacity-50" />
										<div className="relative bg-green-50 dark:bg-green-900/20 rounded-full p-4">
											<CheckCircle2 className="h-12 w-12 text-green-500 dark:text-green-400" />
									</div>
									</div>
								</div>
								<h2 className="text-xl font-semibold text-zinc-900 dark:text-slate-100">
									¡Libro activado!
								</h2>
								<p className="text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
									Se activó un nuevo libro. Ya podés acceder a su contenido.
								</p>
							</div>
						) : book ? (
							<>
								{/* Icon */}
								<div className="flex justify-center mb-4">
									<div className="relative">
										<div className="absolute inset-0 bg-green-100 dark:bg-green-900/30 rounded-full blur-xl opacity-50" />
										<div className="relative bg-green-50 dark:bg-green-900/20 rounded-full p-4">
											<CheckCircle2 className="h-12 w-12 text-green-500 dark:text-green-400" />
										</div>
									</div>
								</div>

								{/* Book Cover */}
								{book.coverImg && (
									<div className="flex justify-center mb-4">
										<div className="w-32 h-40 rounded-lg overflow-hidden shadow-lg">
											<img
												src={book.coverImg}
												alt={book.name}
												className="w-full h-full object-cover"
											/>
										</div>
									</div>
								)}

								{/* Content */}
								<div className="text-center space-y-4">
									<h2 className="text-xl font-semibold text-zinc-900 dark:text-slate-100">
										¡Libro activado!
									</h2>
									<div className="space-y-2">
										<h3 className="text-lg font-medium text-zinc-800 dark:text-slate-200">
											{book.name}
										</h3>
										{book.description && (
											<p className="text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
												{book.description}
											</p>
										)}
									</div>
									<p className="text-sm text-zinc-500 dark:text-slate-400 mt-4">
										Se activó un nuevo libro. Ya podés acceder a su contenido.
									</p>
								</div>
							</>
						) : null}

						{/* Action button */}
						<div className="mt-6 flex justify-center">
							<Button
								onClick={handleAccept}
								className="rounded-lg px-6 py-2 text-sm font-medium"
							>
								Aceptar
							</Button>
						</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}

