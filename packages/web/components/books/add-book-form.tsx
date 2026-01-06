'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X, Loader2 } from 'lucide-react';
import { useCreateCode } from '../../hooks/useCode';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { cn } from '../../lib/utils';
import BookActivationModal from './book-activation-modal';

interface AddBookFormProps {
	onSuccess?: () => void;
}

export default function AddBookForm({ onSuccess }: AddBookFormProps) {
	const [code, setCode] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [showActivationModal, setShowActivationModal] = useState(false);
	const [bookId, setBookId] = useState<string | null>(null);
	const [modalErrorMessage, setModalErrorMessage] = useState<string | null>(null);
	const { createCode, loading: isPending } = useCreateCode();
	const router = useRouter();

	// Validar formato del código: 00166-d48c79b35324 (5 dígitos - 12 caracteres hexadecimales)
	// Total: 18 caracteres
	const CODE_FORMAT_REGEX = /^\d{5}-[a-f0-9]{12}$/i;
	const CODE_MAX_LENGTH = 18;

	const validateCodeFormat = (codeValue: string): boolean => {
		const trimmed = codeValue.trim();
		// Verificar longitud exacta
		if (trimmed.length !== CODE_MAX_LENGTH) {
			return false;
		}
		// Verificar formato: números-guión-hexadecimal
		return CODE_FORMAT_REGEX.test(trimmed);
	};

	const isCodeValid = validateCodeFormat(code);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);

		if (!isCodeValid) {
			const trimmed = code.trim();
			if (trimmed.length === 0) {
				setError('El código es requerido');
			} else if (trimmed.length !== CODE_MAX_LENGTH) {
				setError(`El código debe tener exactamente ${CODE_MAX_LENGTH} caracteres (formato: 5 dígitos - 12 caracteres)`);
			} else {
				setError('El formato del código no es válido. Debe tener el formato: 5 dígitos seguidos de un guion y 12 caracteres alfanuméricos');
			}
			return;
		}

		const result = await createCode({ code: code.trim() });
		
		if (result.success) {
			setCode('');
			setError(null);
			setModalErrorMessage(null);
			
			// Si hay bookId, mostrar modal con información del libro
			if (result.bookId) {
				setBookId(result.bookId);
				setShowActivationModal(true);
			} else {
				// Si no hay bookId pero fue exitoso, refrescar normalmente
				if (onSuccess) {
					onSuccess();
				}
				router.refresh();
			}
		} else {
			// Mostrar error en el modal en lugar del mensaje debajo del input
			setCode('');
			setError(null);
			setModalErrorMessage(result.error || 'No se pudo agregar el libro. Verificá que el código sea correcto.');
			setBookId(null);
			setShowActivationModal(true);
		}
	};

	return (
		<>
			<form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:flex-row sm:items-end'>
				<div className='flex-1 sm:flex-initial relative'>
					<Input
						name='code'
						value={code}
						onChange={(e) => {
							const value = e.target.value;
							// Limitar a la longitud máxima
							if (value.length <= CODE_MAX_LENGTH) {
								setCode(value);
								setError(null);
							}
						}}
						placeholder='Ingresá el código de tu libro'
						maxLength={CODE_MAX_LENGTH}
						className={cn(
							'h-10 w-full sm:w-[310px] rounded-[8px] border-zinc-300 bg-white dark:bg-slate-950 dark:border-slate-700 px-4 text-sm transition-colors',
							error && 'border-red-400 dark:border-red-500'
						)}
						disabled={isPending}
					/>
					<AnimatePresence>
						{error && (
							<motion.div
								initial={{ opacity: 0, y: -5 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -5 }}
								transition={{ duration: 0.2 }}
								className='absolute top-full left-0 right-0 mt-1 z-10 flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 p-2.5 shadow-lg'
							>
								<AlertCircle className='h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5' />
								<p className='text-xs text-red-700 dark:text-red-300 flex-1 leading-tight'>{error}</p>
								<button
									type='button'
									onClick={() => setError(null)}
									className='text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 transition-colors flex-shrink-0'
									aria-label='Cerrar mensaje de error'
								>
									<X className='h-3.5 w-3.5' />
								</button>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
				<Button
					type='submit'
					disabled={isPending}
					className='rounded-lg px-6 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-opacity'
				>
					{isPending ? (
						<>
							<Loader2 className='mr-2 h-4 w-4 animate-spin' />
							Agregando...
						</>
					) : (
						'Agregar +'
					)}
				</Button>
			</form>
			
			<BookActivationModal
				isOpen={showActivationModal}
				bookId={bookId}
				errorMessage={modalErrorMessage}
				onClose={() => {
					setShowActivationModal(false);
					setBookId(null);
					setModalErrorMessage(null);
					// Refrescar la lista de libros cuando se cierra el modal (solo si fue éxito)
					if (bookId && onSuccess) {
						onSuccess();
					}
					if (bookId) {
						router.refresh();
					}
				}}
			/>
		</>
	);
}

