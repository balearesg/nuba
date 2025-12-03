import { notFound } from 'next/navigation';
import { getBook } from '../../../../../../lib/data';
import { Activity, Chapter, DigitalContent } from '../../../../../../lib/types';

interface ContentViewerPageProps {
	params: {
		id: string;
		contentId: string;
	};
}

export default function ContentViewerPage({ params }: ContentViewerPageProps) {
	const book = getBook(params.id);
	if (!book) return notFound();

	// Buscar el contenido en chapters, digitalContents o activities
	let content: Chapter | DigitalContent | Activity | undefined;
	let contentType: 'chapter' | 'digital' | 'activity' | undefined;

	// Buscar en chapters
	content = book.chapters.find((c) => c.id === params.contentId);
	if (content) {
		contentType = 'chapter';
	}

	// Buscar en digitalContents
	if (!content && book.digitalContents) {
		content = book.digitalContents.find((dc) => dc.id === params.contentId);
		if (content) {
			contentType = 'digital';
		}
	}

	// Buscar en activities
	if (!content && book.activities) {
		content = book.activities.find((a) => a.id === params.contentId);
		if (content) {
			contentType = 'activity';
		}
	}

	if (!content || !contentType) return notFound();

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
			<div className='flex min-h-screen items-center justify-center bg-zinc-50'>
				<div className='text-center'>
					<h1 className='text-xl font-bold text-zinc-900 mb-2'>
						{content.title}
					</h1>
					<p className='text-zinc-600'>
						El contenido aún no está disponible.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className='flex min-h-screen flex-col bg-zinc-50'>
			<header className='border-b border-zinc-200 bg-white px-4 py-3'>
				<h1 className='text-lg font-semibold text-zinc-900'>
					{content.title}
				</h1>
				{contentType === 'digital' &&
					(content as DigitalContent).description && (
						<p className='mt-1 text-sm text-zinc-600'>
							{(content as DigitalContent).description}
						</p>
					)}
			</header>
			<main className='flex-1 overflow-hidden'>
				{isPDF ? (
					<div className='flex h-full flex-col items-center justify-center bg-zinc-100 p-8'>
						<div className='w-full max-w-4xl rounded-lg bg-white p-6 shadow-lg'>
							<h2 className='mb-4 text-lg font-semibold text-zinc-900'>
								{content.title}
							</h2>
							<div className='mb-4'>
								<iframe
									src={`${content.url}#toolbar=0`}
									className='h-[600px] w-full border border-zinc-200 rounded-lg'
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
					<div className='flex h-full items-center justify-center bg-black'>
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
					<div className='flex h-full items-center justify-center bg-zinc-100 p-8'>
						<div className='w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg'>
							<h2 className='mb-4 text-lg font-semibold text-zinc-900'>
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
