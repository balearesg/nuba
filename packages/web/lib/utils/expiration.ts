/**
 * Utility functions for book expiration logic
 */

/**
 * Calculates the expiration date for a book based on registration date and duration
 * @param registrationDate - The date when the code was registered
 * @param durationInDays - The number of days the book is valid (defaults to 365 if not provided)
 * @returns The expiration date (registration date + duration in days)
 */
export function calculateExpirationDate(registrationDate: Date | string, durationInDays: number = 365): Date {
	const date = typeof registrationDate === 'string' 
		? new Date(registrationDate) 
		: registrationDate;
	
	const expirationDate = new Date(date);
	expirationDate.setDate(expirationDate.getDate() + durationInDays);
	return expirationDate;
}

/**
 * Checks if a book is expired based on registration date and duration
 * @param registrationDate - The date when the code was registered
 * @param durationInDays - The number of days the book is valid (defaults to 365 if not provided)
 * @returns true if the book is expired, false otherwise
 */
export function isBookExpired(registrationDate: Date | string | null | undefined, durationInDays?: number): boolean {
	if (!registrationDate) {
		return false; // Si no hay fecha de registro, no está vencido
	}
	
	const expirationDate = calculateExpirationDate(registrationDate, durationInDays);
	const now = new Date();
	return now > expirationDate;
}

/**
 * Gets the expiration message for an expired book
 * @returns The expiration message
 */
export function getExpirationMessage(): string {
	return 'El contenido del libro que seleccionaste ya no se encuentra disponible. Gracias por elegir Santillana Nuba.';
}

