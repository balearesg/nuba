import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';

export default function PerfilPage() {
	return (
		<div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-card">
			<h1 className="mb-4 text-xl font-semibold">Actualizá tu perfil</h1>
			<form className="space-y-3">
				<div className="grid grid-cols-1 gap-3 md:grid-cols-2">
					<Input placeholder="Nombre" />
					<Input placeholder="Apellido" />
				</div>
				<Input placeholder="Ingresá nueva contraseña" type="password" />
				<Input placeholder="Volvé a ingresar tu contraseña" type="password" />
				<div className="flex items-center justify-end gap-3 pt-2">
					<Button variant="outline">Cancelar</Button>
					<Button>Guardar</Button>
				</div>
			</form>
		</div>
	);
}


