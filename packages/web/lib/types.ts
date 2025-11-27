export type ExpirationType = 'none' | 'daysFromActivation' | 'endOfYear';

export interface Chapter {
	id: string;
	title: string;
	url: string;
	kind: 'zip' | 'pdf' | 'mp3' | 'mp4';
	enabled: boolean;
}

export interface Book {
	id: string;
	title: string;
	coverUrl: string;
	series?: string;
	chapters: Chapter[];
	expiration?: { type: ExpirationType; days?: number };
}

export interface UserBook {
	bookId: string;
	activatedAt: string;
	expiresAt?: string;
}

export interface User {
	id: string;
	email: string;
	name: string;
	surname: string;
	passwordHash: string; // mock
	books: UserBook[];
}

export interface ActivationCode {
	code: string;
	bookId: string;
	expiration?: { type: ExpirationType; days?: number };
	redeemedByUserId?: string;
	redeemedAt?: string;
}


