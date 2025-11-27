import { ActivationCode, Book, ExpirationType, User } from './types';

// MOCK DB EN MEMORIA
const users: User[] = [];

const books: Book[] = [
	{
		id: 'book-1',
		title: 'Lengua – Alfa y Beto al Rescate',
		series: 'Serie',
		coverUrl: '/covers/portada-1.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: Relatos para aprender', url: '#', kind: 'pdf', enabled: true },
			{ id: 'c2', title: 'Capítulo 2: América Latina en versos', url: '#', kind: 'pdf', enabled: true },
			{ id: 'c3', title: 'Capítulo 3: La historia de la historieta', url: '#', kind: 'pdf', enabled: true },
		],
		expiration: { type: 'daysFromActivation', days: 180 },
	},
	{
		id: 'book-2',
		title: 'Geografía 3 – Sociedad y Espacio',
		series: 'Serie',
		coverUrl: '/covers/portada-2.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: Mapas y proyecciones', url: '#', kind: 'pdf', enabled: true },
		],
		expiration: { type: 'endOfYear' },
	},
	{
		id: 'book-3',
		title: 'Historia – Argentina y el Mundo',
		series: 'Serie',
		coverUrl: '/covers/portada-3.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: La primera mitad del siglo XX', url: '#', kind: 'pdf', enabled: true },
		],
		expiration: { type: 'none' },
	},
];

const codes: ActivationCode[] = [
	{ code: 'ABCDEF123456', bookId: 'book-1', expiration: { type: 'daysFromActivation', days: 180 } },
	{ code: 'XYZ999000888', bookId: 'book-2', expiration: { type: 'endOfYear' } },
	{ code: 'FOREVER00001', bookId: 'book-3', expiration: { type: 'none' } },
];

export function computeExpiration(type: ExpirationType, days?: number): string | undefined {
	const now = new Date();
	if (type === 'none') return undefined;
	if (type === 'daysFromActivation') {
		const d = new Date(now);
		d.setDate(d.getDate() + (days ?? 0));
		return d.toISOString();
	}
	// endOfYear
	const end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
	return end.toISOString();
}

export function getBook(bookId: string): Book | undefined {
	return books.find((b) => b.id === bookId);
}

export function getAllBooks(): Book[] {
	return books.slice();
}

export function getUserByEmail(email: string): User | undefined {
	return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserById(userId: string): User | undefined {
	return users.find((u) => u.id === userId);
}

export function createUser(data: { email: string; name: string; surname: string; password: string }): User {
	if (getUserByEmail(data.email)) {
		throw new Error('El correo ya existe');
	}
	const user: User = {
		id: `u_${Math.random().toString(36).slice(2, 10)}`,
		email: data.email,
		name: data.name,
		surname: data.surname,
		passwordHash: data.password, // mock
		books: [],
	};
	users.push(user);
	return user;
}

export function verifyUser(email: string, password: string): User | null {
	const u = getUserByEmail(email);
	if (!u) return null;
	return u.passwordHash === password ? u : null;
}

export function listUserBooks(userId: string) {
	const user = getUserById(userId);
	if (!user) return [];
	return user.books
		.map((ub) => {
			const book = getBook(ub.bookId);
			if (!book) return null;
			return { ...book, activatedAt: ub.activatedAt, expiresAt: ub.expiresAt };
		})
		.filter(Boolean) as Array<Book & { activatedAt: string; expiresAt?: string }>;
}

export function activateCodeForUser(userId: string, codeStr: string) {
	const code = codes.find((c) => c.code.toUpperCase() === codeStr.toUpperCase());
	if (!code) {
		return { ok: false, error: 'Código inválido' } as const;
	}
	if (code.redeemedByUserId) {
		return { ok: false, error: 'El código ya fue utilizado' } as const;
	}
	const user = getUserById(userId);
	if (!user) return { ok: false, error: 'Usuario inválido' } as const;
	const book = getBook(code.bookId);
	if (!book) return { ok: false, error: 'Libro no encontrado' } as const;
	const nowIso = new Date().toISOString();
	const type = code.expiration?.type ?? book.expiration?.type ?? 'none';
	const days = code.expiration?.days ?? book.expiration?.days;
	const expiresAt = computeExpiration(type, days);
	user.books.push({ bookId: book.id, activatedAt: nowIso, expiresAt });
	code.redeemedByUserId = user.id;
	code.redeemedAt = nowIso;
	return { ok: true, book, expiresAt } as const;
}


