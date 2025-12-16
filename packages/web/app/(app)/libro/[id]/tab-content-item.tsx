import { ReactNode } from 'react';

interface TabContentItemProps {
	id: string;
	title: ReactNode;
	description?: string;
	bookId: string;
	url?: string | null; // URL directa del contenido
}

export default function TabContentItem({
	id,
	title,
	description,
	bookId,
	url,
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

	return (
		<li className='flex items-start gap-3 py-2.5 first:pt-0 last:pb-0'>
			<div className='mt-2 h-2 w-2 shrink-0 rounded-full bg-brand' />
			<a
				href={contentUrl}
				target='_blank'
				rel='noopener noreferrer'
				className='flex-1 group cursor-pointer'
			>
				<div className='text-base leading-[22px] font-medium text-zinc-900 group-hover:text-brand transition-colors'>
					{title}
				</div>
				{description && (
					<div className='mt-1 text-sm leading-[20px] text-zinc-500'>
						{description}
					</div>
				)}
			</a>
		</li>
	);
}

