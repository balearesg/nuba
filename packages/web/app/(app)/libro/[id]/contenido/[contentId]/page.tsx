'use client';

import { useParams } from 'next/navigation';
import { useUserBook } from '../../../../../../hooks/useUserBook';
import { useState, useEffect } from 'react';
import Spinner from '../../../../../../components/ui/spinner';
import type { Chapter, DigitalContent } from '../../../../../../lib/types';

export default function ContentViewerPage() {
	const params = useParams();
	const id = params && typeof params.id === 'string' ? params.id : undefined;
	const contentId = params && typeof params.contentId === 'string' ? params.contentId : undefined;
	// Validar que tengamos los parámetros necesarios
	if (!id || !contentId) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-slate-950'>
				<div className='text-center'>
					<h1 className='text-xl font-bold text-zinc-900 dark:text-slate-100 mb-2'>
						Parámetros inválidos
					</h1>
					<p className='text-zinc-600 dark:text-slate-400'>
						No se pudo obtener el ID del libro o del contenido.
					</p>
				</div>
			</div>
		);
	}

	const { book, userBook, loading: bookLoading } = useUserBook(id);
	const [content, setContent] = useState<any>(null);
	const [contentType, setContentType] = useState<'chapter' | 'digital' | 'activity' | undefined>(undefined);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function fetchContent() {
			if (!book || !userBook || !id || !contentId) {
				setLoading(false);
				return;
			}

			try {
				// Extraer contenido desde el book (que puede incluir booksCategories)
				const bookData = book as any;
				
				// Buscar el contenido en booksCategories (estructura de la API)
				let foundContent: any = null;
				
				if (bookData.booksCategories && Array.isArray(bookData.booksCategories)) {
					for (const bookCategory of bookData.booksCategories) {
						if (bookCategory.content && Array.isArray(bookCategory.content)) {
							foundContent = bookCategory.content.find(
								(c: any) => c.id === contentId || c.contentId === contentId
							);
							if (foundContent) break;
						}
					}
				}
				
				// Si no se encuentra en booksCategories, buscar en categories (estructura alternativa)
				if (!foundContent) {
					const userBookData = userBook as any;
					const userBookBookData = userBookData.book || userBookData;
					
					if (userBookBookData.categories && Array.isArray(userBookBookData.categories)) {
						for (const category of userBookBookData.categories) {
							if (category.content && Array.isArray(category.content)) {
								foundContent = category.content.find(
									(c: any) => c.id === contentId || c.contentId === contentId
								);
								if (foundContent) break;
							}
						}
					}
				}
				
				// Si no se encuentra en categorías, buscar en contenido directo
				if (!foundContent && bookData.content && Array.isArray(bookData.content)) {
					foundContent = bookData.content.find(
						(c: any) => c.id === contentId || c.contentId === contentId
					);
				}
				
				if (foundContent) {
					setContent(foundContent);
					// Determinar el tipo basado en el contentType o tipo del contenido
					const type = foundContent.contentType || foundContent.type || 'digital';
					setContentType(type as 'chapter' | 'digital' | 'activity');
					setLoading(false);
					return;
				}

				// Si no se encuentra, buscar en la estructura del libro como fallback
				const bookDataFallback = book as any;
				const chapters = bookDataFallback.chapters || [];
				const digitalContents = bookDataFallback.digitalContents || [];
				const activities = bookDataFallback.activities || [];

				let foundContentFallback = chapters.find((c: any) => c.id === contentId);
				if (foundContentFallback) {
					setContent(foundContentFallback);
					setContentType('chapter');
					setLoading(false);
					return;
				}

				foundContentFallback = digitalContents.find((dc: any) => dc.id === contentId);
				if (foundContentFallback) {
					setContent(foundContentFallback);
					setContentType('digital');
					setLoading(false);
					return;
				}

				foundContentFallback = activities.find((a: any) => a.id === contentId);
				if (foundContentFallback) {
					setContent(foundContentFallback);
					setContentType('activity');
					setLoading(false);
					return;
				}

				setContent(null);
				setLoading(false);
			} catch (error) {
				console.error('Error fetching content:', error);
				setContent(null);
				setLoading(false);
			}
		}

		fetchContent();
	}, [book, userBook, id, contentId]);

	if (bookLoading || loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-slate-950'>
				<div className="flex flex-col items-center justify-center">
					<Spinner size="lg" />
				</div>
			</div>
		);
	}

	if (!content || !contentType) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-slate-950'>
				<div className='text-center'>
					<h1 className='text-xl font-bold text-zinc-900 dark:text-slate-100 mb-2'>
						Contenido no encontrado
					</h1>
					<p className='text-zinc-600 dark:text-slate-400'>
						El contenido solicitado no está disponible.
					</p>
				</div>
			</div>
		);
	}

	// Determinar si es PDF, video o audio basado en el tipo de contenido
	let isPDF = false;
	let isVideo = false;
	let isAudio = false;
	let isInteractive = false;

	if (contentType === 'chapter') {
		const chapter = content as Chapter;
		isPDF = chapter.kind === 'pdf';
	} else if (contentType === 'digital') {
		const digital = content as DigitalContent;
		isPDF = digital.kind === 'document';
		isVideo = digital.kind === 'video';
		isAudio = digital.kind === 'audio';
		isInteractive = digital.kind === 'interactive';
	} else if (contentType === 'activity') {
		// Las actividades se muestran en iframe por defecto
		isInteractive = true;
	}

	// Si no tiene URL válida, mostrar mensaje
	if (!content.url || content.url === '#') {
		return (
			<div className='flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-slate-950'>
				<div className='text-center'>
					<h1 className='text-xl font-bold text-zinc-900 dark:text-slate-100 mb-2'>
						{content.title}
					</h1>
					<p className='text-zinc-600 dark:text-slate-400'>
						El contenido aún no está disponible.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className='flex min-h-screen flex-col bg-zinc-50 dark:bg-slate-950'>
			<header className='border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[rgb(28_30_40/0.8)] px-4 py-3'>
				<h1 className='text-lg font-semibold text-zinc-900 dark:text-slate-100'>
					{content.title}
				</h1>
				{contentType === 'digital' &&
					(content as DigitalContent).description && (
						<p className='mt-1 text-sm text-zinc-600 dark:text-slate-400'>
							{(content as DigitalContent).description}
						</p>
					)}
			</header>
			<main className='flex-1 overflow-hidden'>
				{isPDF ? (
					<div className='flex h-full flex-col items-center justify-center bg-zinc-100 dark:bg-slate-800 p-8'>
						<div className='w-full max-w-4xl rounded-lg bg-white dark:bg-[rgb(28_30_40/0.8)] p-6 shadow-lg'>
							<h2 className='mb-4 text-lg font-semibold text-zinc-900 dark:text-slate-100'>
								{content.title}
							</h2>
							<div className='mb-4'>
								<iframe
									src={`${content.url}#toolbar=0`}
									className='h-[600px] w-full border border-zinc-200 dark:border-zinc-700 rounded-lg'
									title={content.title}
									allow='fullscreen'
								/>
							</div>
							<div className='text-center'>
								<a
									href={content.url}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 text-sm text-brand hover:text-brand-600 transition-colors underline'
								>
									Si el PDF no se muestra, haz clic aquí para
									abrirlo en una nueva pestaña
								</a>
							</div>
						</div>
					</div>
				) : isVideo ? (
					<div className='flex h-full items-center justify-center bg-slate-950'>
						<video
							src={content.url}
							controls
							className='h-full w-full max-w-6xl'
							controlsList='nodownload'
						>
							Tu navegador no soporta la reproducción de video.
						</video>
					</div>
				) : isAudio ? (
					<div className='flex h-full items-center justify-center bg-zinc-100 dark:bg-slate-800 p-8'>
						<div className='w-full max-w-2xl rounded-lg bg-white dark:bg-[rgb(28_30_40/0.8)] p-6 shadow-lg'>
							<h2 className='mb-4 text-lg font-semibold text-zinc-900 dark:text-slate-100'>
								{content.title}
							</h2>
							<audio
								src={content.url}
								controls
								className='w-full'
								controlsList='nodownload'
							>
								Tu navegador no soporta la reproducción de
								audio.
							</audio>
						</div>
					</div>
				) : isInteractive ? (
					<iframe
						src={content.url}
						className='h-full w-full border-0'
						title={content.title}
						allow='fullscreen'
					/>
				) : (
					<iframe
						src={content.url}
						className='h-full w-full border-0'
						title={content.title}
						allow='fullscreen'
					/>
				)}
			</main>
		</div>
	);
}
