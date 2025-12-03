import { ActivationCode, Activity, Book, DigitalContent, ExpirationType, User } from './types';

// MOCK DB EN MEMORIA
// Usuario hardcodeado por defecto
const DEFAULT_USER: User = {
	id: 'default_user',
	email: 'usuario@nuba.com',
	name: 'Usuario',
	surname: 'Demo',
	passwordHash: 'demo123',
	books: [],
};

const users: User[] = [DEFAULT_USER];

const books: Book[] = [
	{
		id: 'book-1',
		title: 'Lengua – Alfa y Beto al Rescate',
		series: 'Serie',
		coverUrl: '/covers/portada-1.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: Relatos para aprender', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'pdf', enabled: true },
			{ id: 'c2', title: 'Capítulo 2: América Latina en versos', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'pdf', enabled: true },
			{ id: 'c3', title: 'Capítulo 3: La historia de la historieta', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'pdf', enabled: true },
		],
		digitalContents: [
			{ id: 'dc1', title: 'Video: Introducción a la literatura', description: 'Video educativo sobre los fundamentos de la literatura', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', kind: 'video', enabled: true },
			{ id: 'dc2', title: 'Audio: Poemas recitados', description: 'Colección de poemas recitados por reconocidos actores', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', kind: 'audio', enabled: true },
			{ id: 'dc3', title: 'Interactivo: Crear tu propio cuento', description: 'Herramienta interactiva para crear cuentos', url: 'https://example.com/interactive', kind: 'interactive', enabled: true },
		],
		activities: [
			{ id: 'a1', title: 'Ejercicio: Análisis de textos', description: 'Ejercicios prácticos para analizar diferentes tipos de textos', url: '#', type: 'exercise', enabled: true },
			{ id: 'a2', title: 'Quiz: Comprensión lectora', description: 'Evaluación de comprensión lectora con preguntas interactivas', url: '#', type: 'quiz', enabled: true },
			{ id: 'a3', title: 'Proyecto: Antología personal', description: 'Proyecto para crear tu propia antología de textos favoritos', url: '#', type: 'project', enabled: true },
		],
		expiration: { type: 'daysFromActivation', days: 180 },
	},
	{
		id: 'book-2',
		title: 'Geografía 3 – Sociedad y Espacio',
		series: 'Serie',
		coverUrl: '/covers/portada-2.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: Mapas y proyecciones', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'pdf', enabled: true },
		],
		digitalContents: [
			{ id: 'dc1', title: 'Video: Cartografía moderna', description: 'Documental sobre las técnicas modernas de cartografía', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', kind: 'video', enabled: true },
			{ id: 'dc2', title: 'Interactivo: Explorador de mapas', description: 'Herramienta interactiva para explorar diferentes tipos de mapas', url: 'https://example.com/interactive', kind: 'interactive', enabled: true },
			{ id: 'dc3', title: 'Documento: Atlas digital', description: 'Atlas digital con mapas detallados de diferentes regiones', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'document', enabled: true },
		],
		activities: [
			{ id: 'a1', title: 'Ejercicio: Lectura de mapas', description: 'Práctica de lectura e interpretación de mapas', url: '#', type: 'exercise', enabled: true },
			{ id: 'a2', title: 'Quiz: Geografía física', description: 'Evaluación sobre conceptos de geografía física', url: '#', type: 'quiz', enabled: true },
			{ id: 'a3', title: 'Proyecto: Mapa de mi ciudad', description: 'Proyecto para crear un mapa detallado de tu ciudad', url: '#', type: 'project', enabled: true },
		],
		expiration: { type: 'endOfYear' },
	},
	{
		id: 'book-3',
		title: 'Historia – Argentina y el Mundo',
		series: 'Serie',
		coverUrl: '/covers/portada-3.png',
		chapters: [
			{ id: 'c1', title: 'Capítulo 1: La primera mitad del siglo XX', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', kind: 'pdf', enabled: true },
		],
		digitalContents: [
			{ id: 'dc1', title: 'Video: La Argentina del siglo XX', description: 'Documental histórico sobre los principales acontecimientos del siglo XX', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', kind: 'video', enabled: true },
			{ id: 'dc2', title: 'Audio: Testimonios históricos', description: 'Colección de testimonios y entrevistas históricas', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', kind: 'audio', enabled: true },
			{ id: 'dc3', title: 'Interactivo: Línea de tiempo', description: 'Línea de tiempo interactiva con los principales eventos históricos', url: 'https://example.com/interactive', kind: 'interactive', enabled: true },
		],
		activities: [
			{ id: 'a1', title: 'Ejercicio: Análisis de fuentes históricas', description: 'Práctica de análisis de documentos y fuentes históricas', url: '#', type: 'exercise', enabled: true },
			{ id: 'a2', title: 'Quiz: Historia argentina', description: 'Evaluación sobre los principales períodos de la historia argentina', url: '#', type: 'quiz', enabled: true },
			{ id: 'a3', title: 'Proyecto: Investigación histórica', description: 'Proyecto de investigación sobre un período histórico específico', url: '#', type: 'project', enabled: true },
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
	// Por defecto, siempre retornar el usuario hardcodeado
	return DEFAULT_USER;
}

export function verifyUser(email: string, password: string): User | null {
	// Por defecto, siempre retornar el usuario hardcodeado
	return DEFAULT_USER;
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

export function updateUser(
	userId: string,
	data: { name?: string; surname?: string; passwordHash?: string },
): User | null {
	const user = getUserById(userId);
	if (!user) return null;

	if (data.name !== undefined) {
		user.name = data.name;
	}
	if (data.surname !== undefined) {
		user.surname = data.surname;
	}
	if (data.passwordHash !== undefined) {
		user.passwordHash = data.passwordHash;
	}

	return user;
}


