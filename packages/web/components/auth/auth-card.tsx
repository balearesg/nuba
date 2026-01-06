'use client';

import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useAuth } from '../../hooks/useAuth';
import { AtSign, Lock, User, Loader2, Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Logo } from '../ui/logo';
import { loginAction, registerAction } from '../../app/actions/auth';
import { PasswordRequirements } from '../ui/password-requirements';

type TabId = 'register' | 'login';

export default function AuthCard() {
	const [tab, setTab] = useState<TabId>('login');
	const router = useRouter();

	const onBackdropClick = () => {
		// Check for refreshToken cookie (set by backend after login)
		const hasSession = document.cookie.includes('refreshToken=');
		router.push(hasSession ? '/dashboard' : '/');
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 0.2 }}
				className="absolute inset-0 bg-slate-950/40"
				onClick={onBackdropClick}
			/>
			<div className="pointer-events-none absolute inset-0 backdrop-blur-sm" />

			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				exit={{ opacity: 0, scale: 0.95 }}
				transition={{ duration: 0.2, ease: 'easeOut' }}
				className="relative z-10 w-[520px] max-w-[92vw] rounded-2xl bg-white dark:bg-slate-800 dark:border dark:border-slate-700/50 p-6 shadow-xl transition-colors"
			>
				{/* Logo */}
				<div className="mb-3 flex justify-center">
					<Logo variant="nuba" width={150} height={34} />
				</div>

				{/* Tabs */}
				<div className="mb-4 flex justify-center">
					<div className="flex w-full items-center gap-1 rounded-full bg-[#dee0da] dark:bg-slate-700 p-1 transition-colors">
						<AuthTabButton id="login" active={tab === 'login'} onClick={() => setTab('login')}>
							Ingresar
						</AuthTabButton>
						<AuthTabButton id="register" active={tab === 'register'} onClick={() => setTab('register')}>
							Registrarme
						</AuthTabButton>
					</div>
				</div>

				{tab === 'register' ? <RegisterForm /> : <LoginForm />}
			</motion.div>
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
				'pointer-events-auto w-full rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none',
				active
					? 'bg-white dark:bg-slate-800 text-zinc-800 dark:text-slate-100 shadow-sm'
					: 'bg-transparent text-zinc-700 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-slate-100',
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
			<Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
			<Input className="pl-9" {...props} />
		</div>
	);
}

function PasswordField({
	...props
}: Omit<React.ComponentProps<typeof Input>, 'type'>) {
	const [showPassword, setShowPassword] = useState(false);

	return (
		<div className="relative">
			<Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500" />
			<Input
				className="pl-9 pr-9"
				type={showPassword ? 'text' : 'password'}
				{...props}
			/>
			<button
				type="button"
				onClick={() => setShowPassword(!showPassword)}
				className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-slate-500 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors"
				aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
			>
				{showPassword ? (
					<EyeOff className="h-4 w-4" />
				) : (
					<Eye className="h-4 w-4" />
				)}
			</button>
		</div>
	);
}

function RegisterForm() {
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);
	const [password, setPassword] = useState('');
	const [password2, setPassword2] = useState('');
	const router = useRouter();

	const handleSubmit = async (formData: FormData) => {
		setError(null);
		startTransition(async () => {
			const result = await registerAction(formData);
			if (result.success) {
				// Limpiar cualquier token anterior antes de guardar el nuevo
				if (typeof window !== 'undefined') {
					localStorage.removeItem('nuba_token');
					// Guardar token en localStorage si viene en la respuesta
					if (result.token) {
						localStorage.setItem('nuba_token', result.token);
						console.log('[RegisterForm] Token saved to localStorage from Server Action');
					}
				}
				router.push('/dashboard');
				router.refresh();
			} else {
				setError(result.error || 'Error al registrarse');
			}
		});
	};

	return (
		<form action={handleSubmit} className="space-y-3">
			{error && (
				<div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">
					{error}
				</div>
			)}
			<div className="text-xs font-medium text-zinc-600 dark:text-slate-300">Datos de ingreso</div>
			<div className="text-[11px] text-zinc-500 dark:text-slate-400">Este será tu usuario para ingresar a la plataforma</div>
			<Field name="email" icon="mail" placeholder="Ingresá tu correo electrónico" type="email" required disabled={isPending} />
			<div className="space-y-2">
				<PasswordField 
					name="password" 
					placeholder="Ingresá tu contraseña" 
					required 
					disabled={isPending}
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				{password && <PasswordRequirements password={password} />}
			</div>
			<div className="space-y-2">
				<PasswordField 
					name="password2" 
					placeholder="Volvé a ingresar tu clave" 
					required 
					disabled={isPending}
					value={password2}
					onChange={(e) => setPassword2(e.target.value)}
				/>
				{password2 && password !== password2 && (
					<p className="text-xs text-red-600 dark:text-red-400">
						Las contraseñas no coinciden
					</p>
				)}
			</div>
			<div className="pt-2 text-xs font-medium text-zinc-600 dark:text-slate-300">Datos personales</div>
			<div className="grid grid-cols-1 gap-3 md:grid-cols-2">
				<Field name="name" icon="user" placeholder="Ingresá tu nombre" required disabled={isPending} />
				<Field name="surname" icon="user" placeholder="Ingresá tu apellido" required disabled={isPending} />
			</div>
			<Button className="mt-2 w-full rounded-full" type="submit" disabled={isPending}>
				{isPending ? (
					<>
						<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						Registrando...
					</>
				) : (
					'Registrarme'
				)}
			</Button>
		</form>
	);
}

function LoginForm() {
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	const handleSubmit = async (formData: FormData) => {
		setError(null);
		startTransition(async () => {
			const result = await loginAction(formData);
			if (result.success) {
				// Limpiar cualquier token anterior antes de guardar el nuevo
				if (typeof window !== 'undefined') {
					localStorage.removeItem('nuba_token');
					// Guardar token en localStorage si viene en la respuesta
					if (result.token) {
						localStorage.setItem('nuba_token', result.token);
						console.log('[LoginForm] Token saved to localStorage from Server Action');
					}
				}
				router.push('/dashboard');
				router.refresh();
			} else {
				setError(result.error || 'Error al iniciar sesión');
			}
		});
	};

	return (
		<form action={handleSubmit} className="space-y-3">
			{error && (
				<div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">
					{error}
				</div>
			)}
			<Field name="email" icon="mail" placeholder="Ingresá tu correo electrónico" type="email" required disabled={isPending} />
			<PasswordField name="password" placeholder="Ingresá tu contraseña" required disabled={isPending} />
			<div className="flex items-center justify-end">
				<a className="text-sm text-brand hover:underline" href="/reset-password">
					¿Olvidaste tu contraseña?
				</a>
			</div>
			<Button className="mt-2 w-full rounded-full" type="submit" disabled={isPending}>
				{isPending ? (
					<>
						<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						Iniciando sesión...
					</>
				) : (
					'Iniciar sesión'
				)}
			</Button>
		</form>
	);
}


