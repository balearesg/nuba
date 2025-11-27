'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { loginAction, registerAction } from '../../app/actions/auth';
import { AtSign, Lock, User } from 'lucide-react';
import { cn } from '../../lib/utils';

type TabId = 'register' | 'login';

export default function AuthCard() {
	const [tab, setTab] = useState<TabId>('register');
	const router = useRouter();

	const onBackdropClick = () => {
		const hasSession = document.cookie.includes('nuba_session=');
		router.push(hasSession ? '/dashboard' : '/');
	};

	return (
		<div className="fixed inset-0 z-50">
			<div className="absolute inset-0 bg-black/40" onClick={onBackdropClick} />
			<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

			<div className="relative z-10 mx-auto mt-8 w-[520px] max-w-[92vw] rounded-2xl bg-white p-6 shadow-xl">
				{/* Logo */}
				<div className="mb-3 flex justify-center">
					<Image src="/brand/logo-santillana-nuba.png" alt="Santillana Nuba" width={150} height={34} />
				</div>

				{/* Tabs */}
				<div className="mb-4 flex justify-center">
					<div className="flex w-full max-w-[360px] items-center justify-between rounded-full bg-[#dee0da] p-1">
						<AuthTabButton id="register" active={tab === 'register'} onClick={() => setTab('register')}>
							Registrarme
						</AuthTabButton>
						<AuthTabButton id="login" active={tab === 'login'} onClick={() => setTab('login')}>
							Ingresar
						</AuthTabButton>
					</div>
				</div>

				{tab === 'register' ? <RegisterForm /> : <LoginForm />}
			</div>
		</div>
	);
}

function AuthTabButton({
	id,
	active,
	onClick,
	children,
}: {
	id: TabId;
	active: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={cn(
				'pointer-events-auto rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none',
				active
					? 'bg-white text-zinc-800 shadow-sm'
					: 'bg-transparent text-zinc-700 hover:text-zinc-900',
			)}
			aria-selected={active}
		>
			{children}
		</button>
	);
}

function Field({
	icon,
	...props
}: { icon: 'mail' | 'lock' | 'user' } & React.ComponentProps<typeof Input>) {
	const Icon = useMemo(() => {
		switch (icon) {
			case 'mail':
				return AtSign;
			case 'lock':
				return Lock;
			default:
				return User;
		}
	}, [icon]);
	return (
		<div className="relative">
			<Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
			<Input className="pl-9" {...props} />
		</div>
	);
}

function RegisterForm() {
	return (
		<form action={registerAction} className="space-y-3">
			<div className="text-xs font-medium text-zinc-600">Datos de ingreso</div>
			<div className="text-[11px] text-zinc-500">Este será tu usuario para ingresar a la plataforma</div>
			<Field name="email" icon="mail" placeholder="Ingresá tu correo electrónico" type="email" required />
			<Field name="password" icon="lock" placeholder="Ingresá tu contraseña" type="password" required />
			<Field name="password2" icon="lock" placeholder="Volvé a ingresar tu clave" type="password" required />
			<div className="pt-2 text-xs font-medium text-zinc-600">Datos personales</div>
			<div className="grid grid-cols-1 gap-3 md:grid-cols-2">
				<Field name="name" icon="user" placeholder="Ingresá tu nombre" required />
				<Field name="surname" icon="user" placeholder="Ingresá tu apellido" required />
			</div>
			<Button className="mt-2 w-full rounded-full" type="submit">
				Registrarme
			</Button>
		</form>
	);
}

function LoginForm() {
	return (
		<form action={loginAction} className="space-y-3">
			<Field name="email" icon="mail" placeholder="Ingresá tu correo electrónico" type="email" required />
			<Field name="password" icon="lock" placeholder="Ingresá tu contraseña" type="password" required />
			<div className="flex items-center justify-end">
				<a className="text-sm text-brand hover:underline" href="#">
					¿Olvidaste tu contraseña?
				</a>
			</div>
			<Button className="mt-2 w-full rounded-full" type="submit">
				Iniciar sesión
			</Button>
		</form>
	);
}


