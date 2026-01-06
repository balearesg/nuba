/**
 * Types from local interfaces
 * Re-export local types for convenience
 */
export type {
	IUsers,
	IBook,
	IBooksFilters,
	IUserBook,
	IUserBooksFilters,
	IBookCategory,
	IContent,
	ICreateContent,
} from './types/interfaces.js';

// Note: ICode, IUsers and other types may need to be added if used elsewhere
// For now, only the types actually used in the codebase are included

/**
 * Legacy types for backward compatibility
 * These may not exist in the backend yet
 */
export type ExpirationType = 'none' | 'daysFromActivation' | 'endOfYear';

export interface Chapter {
	id: string;
	title: string;
	url: string;
	kind: 'zip' | 'pdf' | 'mp3' | 'mp4';
	enabled: boolean;
}

export interface DigitalContent {
	id: string;
	title: string;
	description?: string;
	url: string;
	kind: 'video' | 'audio' | 'interactive' | 'document';
	enabled: boolean;
}

export interface Activity {
	id: string;
	title: string;
	description?: string;
	url: string;
	type: 'exercise' | 'quiz' | 'project' | 'worksheet';
	enabled: boolean;
}

/**
 * Type aliases for backward compatibility
 * Use IBook from local interfaces instead
 */
import type { IBook, IUserBook } from './types/interfaces.js';

export type Book = IBook;
export type UserBook = IUserBook;
// Note: User type removed as IUsers is not currently used


