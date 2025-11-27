import { cookies } from 'next/headers';

const SESSION_COOKIE = 'nuba_session';

export interface Session {
	userId: string;
}

export async function getSession(): Promise<Session | null> {
	const jar = await cookies();
	const value = jar.get(SESSION_COOKIE)?.value;
	if (!value) return null;
	try {
		return JSON.parse(value) as Session;
	} catch {
		return null;
	}
}

export async function setSession(userId: string) {
	const jar = await cookies();
	jar.set(SESSION_COOKIE, JSON.stringify({ userId }), {
		httpOnly: true,
		path: '/',
		sameSite: 'lax',
	});
}

export async function clearSession() {
	const jar = await cookies();
	jar.delete(SESSION_COOKIE);
}


