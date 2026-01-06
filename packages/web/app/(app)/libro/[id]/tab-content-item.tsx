import { ChevronRight, FileText, Headphones, Video } from 'lucide-react';
import { ReactNode } from 'react';

interface TabContentItemProps {
	id: string;
	title: ReactNode;
	description?: string;
	bookId: string;
	url?: string | null; // URL directa del contenido
	type?: string | null; // Tipo de contenido para determinar el icono
}

export default function TabContentItem({
	id,
	title,
	description,
	bookId,
	url,
	type,
}: TabContentItemProps) {
	// Determinar la URL a usar
	// Si hay una URL directa, usarla (puede ser completa o relativa)
	// Si no hay URL, usar la ruta interna del visor de contenido
	const getContentUrl = () => {
		if (url) {
			// Si la URL es completa (http:// o https://), usarla directamente
			if (url.startsWith('http://') || url.startsWith('https://')) {
				return url;
			}
			// Si es relativa, usar el visor de contenido que maneja diferentes tipos
			// El visor de contenido procesará la URL relativa correctamente
			return `/libro/${bookId}/contenido/${id}`;
		}
		// Si no hay URL, usar la ruta interna del visor de contenido
		return `/libro/${bookId}/contenido/${id}`;
	};

	const contentUrl = getContentUrl();
	// Determinar si es una URL externa (completa) o una ruta interna
	const isExternalUrl = url && (url.startsWith('http://') || url.startsWith('https://'));

	// Función helper para determinar el icono según el tipo de contenido
	const getContentIcon = () => {
		const contentType = (type || '').toLowerCase();
		
		if (contentType.includes('audio') || contentType.includes('mp3')) {
			return <Headphones className='h-5 w-5 sm:h-6 sm:w-6 text-brand shrink-0' />;
		}
		if (contentType.includes('video') || contentType.includes('mp4')) {
			return <Video className='h-5 w-5 sm:h-6 sm:w-6 text-brand shrink-0' />;
		}
		// Default: PDF, Document, o cualquier otro tipo
		return <FileText className='h-5 w-5 sm:h-6 sm:w-6 text-brand shrink-0' />;
	};

	return (
		<li className='border-b border-zinc-200 dark:border-zinc-700 last:border-b-0'>
			<a
				href={contentUrl}
				target={isExternalUrl ? '_blank' : undefined}
				rel={isExternalUrl ? 'noopener noreferrer' : undefined}
				className='flex items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 md:py-6 px-2 sm:px-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 active:bg-zinc-100 dark:active:bg-zinc-800 transition-colors cursor-pointer min-w-0 group rounded-lg'
			>
				{/* Icono semántico a la izquierda */}
				<div className='shrink-0'>
					{getContentIcon()}
				</div>
				
				{/* Contenido en el medio - flexible */}
				<div className='flex-1 min-w-0'>
					<div className='text-sm sm:text-base font-semibold text-zinc-900 dark:text-slate-100 group-hover:text-brand transition-colors break-words'>
						{title}
					</div>
					{description && (
						<div className='mt-1 text-xs sm:text-sm text-zinc-500 dark:text-slate-400 break-words line-clamp-2'>
							{description}
						</div>
					)}
				</div>
				
				{/* Chevron a la derecha */}
				<ChevronRight className='h-5 w-5 sm:h-6 sm:w-6 text-zinc-400 dark:text-slate-400 shrink-0 group-hover:text-brand transition-colors' />
			</a>
		</li>
	);
}

