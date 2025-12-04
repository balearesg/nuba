import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import HeroImage from '../../components/site/hero-image';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

export default function LandingPage() {
	return (
		<section className='relative mx-auto w-full max-w-7xl px-4'>
				{/* Hero Section - Dos columnas */}
				<div className='mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-20'>
					{/* Columna Izquierda - Texto */}
					<div className='order-2 md:order-1'>
						<h1 className='mb-6 font-[var(--font-heading)] text-4xl font-bold leading-tight text-[#363150] dark:text-slate-100 md:text-5xl md:leading-tight lg:text-6xl transition-colors'>
							Una nube para aprender y divertirse
						</h1>
						<p className='mb-8 text-lg leading-relaxed text-zinc-600 dark:text-slate-300 md:text-xl transition-colors'>
							Libros digitales, actividades interactivas y
							recursos multimedia
						</p>
						<Link href='/auth'>
							<Button className='rounded-full px-6 py-3 text-base font-medium'>
								Registrarme / Ingresar
								<ArrowRight className='ml-2 h-5 w-5' />
							</Button>
						</Link>
					</div>
					{/* Columna Derecha - Imagen con transiciones */}
					<div className='order-1 md:order-2'>
						<HeroImage
							images={[
								'/ilustrations/transitions/1.png',
								'/ilustrations/transitions/2.png',
								'/ilustrations/transitions/3.png',
								'/ilustrations/transitions/4.png',
								'/ilustrations/transitions/5.png',
								'/ilustrations/transitions/6.png',
								'/ilustrations/transitions/7.png',
								'/ilustrations/transitions/8.png',
								'/ilustrations/transitions/9.png',
								'/ilustrations/transitions/10.png',
								'/ilustrations/transitions/11.png',
								'/ilustrations/transitions/12.png',
							]}
							className='h-[400px] md:h-[500px] lg:h-[600px]'
						/>
					</div>
				</div>

				{/* Cards Informativas - Dos columnas lado a lado */}
				<div className='grid gap-6 md:grid-cols-2 lg:gap-8'>
					<Card className='rounded-2xl bg-[#eaf5f5] dark:bg-zinc-800/50 transition-colors'>
						<CardContent className='p-8 text-center text-sm leading-relaxed text-zinc-700 dark:text-slate-300 md:text-base transition-colors'>
							Una nube cargada de libros digitales, actividades
							interactivas y recursos multimedia para ampliar y
							reforzar los aprendizajes, poner a prueba lo
							aprendido, ¡y no parar de sorprenderse, divertirse y
							aprender!
						</CardContent>
					</Card>
					<Card className='rounded-2xl bg-[#f0f4eb] dark:bg-zinc-800/50 transition-colors'>
						<CardContent className='p-8 text-center text-sm leading-relaxed text-zinc-700 dark:text-slate-300 md:text-base transition-colors'>
							Un espacio desarrollado por el equipo de Santillana
							para potenciar el aprendizaje de niñas y niños,
							brindándole al docente recursos de apoyo variados y
							atractivos para trabajar dentro y fuera del aula.
						</CardContent>
					</Card>
			</div>
		</section>
	);
}
