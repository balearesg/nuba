import PageTransition from '../../../components/ui/page-transition';

export default function AdminPage() {
	return (
		<PageTransition>
			<div className="rounded-2xl bg-white p-6 shadow-card">
				<h1 className="mb-2 text-xl font-semibold">Backoffice (mock)</h1>
				<p className="text-sm text-zinc-600">
					Aquí podrás habilitar/ocultar secciones y gestionar códigos y expiraciones. (Stub)
				</p>
			</div>
		</PageTransition>
	);
}


