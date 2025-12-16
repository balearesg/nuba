/**
 * Types from @nuba/shared
 * Re-export shared types for convenience
 */
export type { IBook, ICreateBook, IUpdateBook, IBooksFilters } from '@nuba/shared';
export type { IUserBook, ICreateUserBook, IUserBooksFilters } from '@nuba/shared';
export type { ICode, ICreateCode, ICodesFilters } from '@nuba/shared';
export type { IUsers, ICreateUsers, IUpdateUsers } from '@balearesg/jad-shared';

// Import for type aliases
import type { IBook, IUserBook } from '@nuba/shared';
import type { IUsers } from '@balearesg/jad-shared';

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
 * Use IBook from @nuba/shared instead
 */
export type Book = IBook;
export type UserBook = IUserBook;
export type User = IUsers;


