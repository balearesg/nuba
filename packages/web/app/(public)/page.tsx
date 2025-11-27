import Link from 'next/link';
import { Button } from '../../components/ui/button';
import HeroBanner from '../../components/site/hero-banner';
import { Card, CardContent } from '../../components/ui/card';
import { LogIn } from 'lucide-react';

export default function LandingPage() {
	return (
		<section className="mx-auto max-w-3xl">
			<div className="mb-8 grid items-center gap-6 md:grid-cols-2">
				<div className="order-2 md:order-1">
					<h1 className="mb-2 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] text-[#363150] md:text-[36px] md:leading-[44px]">
						Tu biblioteca educativa en la nube
					</h1>
					<p className="mb-4 text-base text-zinc-600">
						Libros, actividades y recursos digitales al alcance de tu usuario
					</p>
					<Link href="/auth">
						<Button className="rounded-full px-5">
							<LogIn className="mr-2 h-4 w-4" />
							Registrarme / Ingresar
						</Button>
					</Link>
				</div>
				<div className="order-1 md:order-2">
					<HeroBanner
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
						className="h-[220px] md:h-[420px]"
					/>
				</div>
			</div>

			<div className="space-y-4">
				<Card className="bg-[#eaf5f5]">
					<CardContent className="text-center text-sm text-zinc-700">
						Una nube cargada de libros digitales, actividades interactivas y recursos multimedia para ampliar y
						reforzar los aprendizajes; poner a prueba lo aprendido, y no parar de sorprenderse, divertirse y
						aprendrer!
					</CardContent>
				</Card>
				<Card className="bg-[#f0f4eb]">
					<CardContent className="text-center text-sm text-zinc-700">
						Un espacio desarrollado por el equipo de Santillana para potenciar el aprendizaje de niñas y niños,
						brindándole al docente recursos de apoyo variados y atractivos para trabajar dentro y fuera del aula.
					</CardContent>
				</Card>
			</div>
		</section>
	);
}


