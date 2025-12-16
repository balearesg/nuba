'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { useCreateCode } from '../../hooks/useCode';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { cn } from '../../lib/utils';

interface AddBookFormProps {
	onSuccess?: () => void;
}

export default function AddBookForm({ onSuccess }: AddBookFormProps) {
	const [code, setCode] = useState('');
	const [error, setError] = useState<string | null>(null);
	const { createCode, loading: isPending } = useCreateCode();
	const router = useRouter();

	const isCodeValid = code.trim().length > 3;

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);

		if (!isCodeValid) {
			setError('El código debe tener al menos 4 caracteres');
			return;
		}

		const result = await createCode({ code: code.trim() });
		
		if (result.success) {
			setCode('');
			setError(null);
			// Refrescar la lista de libros
			if (onSuccess) {
				onSuccess();
			}
			router.refresh();
		} else {
			setError(result.error || 'No se pudo agregar el libro. Verificá que el código sea correcto.');
		}
	};

	return (
		<form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:flex-row sm:items-end'>
			<div className='flex-1'>
				<Input
					name='code'
					value={code}
					onChange={(e) => {
						setCode(e.target.value);
						setError(null);
					}}
					placeholder='Ingresá el código de tu libro'
					className={cn(
						'h-10 rounded-lg border-zinc-300 bg-white dark:bg-zinc-800 dark:border-zinc-700 px-4 text-sm transition-colors',
						error && 'border-red-400 dark:border-red-500'
					)}
					disabled={isPending}
				/>
				<AnimatePresence>
					{error && (
						<motion.div
							initial={{ opacity: 0, y: -10, height: 0 }}
							animate={{ opacity: 1, y: 0, height: 'auto' }}
							exit={{ opacity: 0, y: -10, height: 0 }}
							transition={{ duration: 0.2 }}
							className='mt-2 flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 p-3'
						>
							<AlertCircle className='h-4 w-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0' />
							<p className='text-sm text-red-700 dark:text-red-300 flex-1'>{error}</p>
							<button
								type='button'
								onClick={() => setError(null)}
								className='text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 transition-colors flex-shrink-0'
								aria-label='Cerrar mensaje de error'
							>
								<X className='h-4 w-4' />
							</button>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
			<Button
				type='submit'
				disabled={!isCodeValid || isPending}
				className='rounded-lg px-6 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-opacity'
			>
				{isPending ? 'Agregando...' : 'Agregar +'}
			</Button>
		</form>
	);
}

