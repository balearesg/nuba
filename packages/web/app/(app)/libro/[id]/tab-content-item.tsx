import { ReactNode } from 'react';

interface TabContentItemProps {
	id: string;
	title: ReactNode;
	description?: string;
	bookId: string;
}

export default function TabContentItem({
	id,
	title,
	description,
	bookId,
}: TabContentItemProps) {
	const contentUrl = `/libro/${bookId}/contenido/${id}`;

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

