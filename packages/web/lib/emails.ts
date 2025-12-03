import { readFile } from 'fs/promises';
import { join } from 'path';

// Obtener el directorio de templates de emails
// En desarrollo y producción, process.cwd() apunta a la raíz del workspace
const EMAILS_DIR = join(process.cwd(), 'packages/web/templates/emails');

/**
 * Carga un template de email y reemplaza las variables
 */
export async function loadEmailTemplate(
	templateName: string,
	variables: Record<string, string>,
): Promise<string> {
	try {
		const templatePath = join(EMAILS_DIR, `${templateName}.html`);
		let html = await readFile(templatePath, 'utf-8');

		// Reemplazar variables {{variableName}}
		for (const [key, value] of Object.entries(variables)) {
			const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
			html = html.replace(regex, value);
		}

		return html;
	} catch (error) {
		console.error(`Error loading email template ${templateName}:`, error);
		throw new Error(`Failed to load email template: ${templateName}`);
	}
}

/**
 * Envía un email (hardcodeado por ahora - solo log)
 */
export async function sendEmail(to: string, subject: string, html: string): Promise<void> {
	// TODO: Implementar envío real de email con servicio de email (Resend, SendGrid, etc.)
	console.log('=== EMAIL SEND (MOCK) ===');
	console.log(`To: ${to}`);
	console.log(`Subject: ${subject}`);
	console.log(`HTML Length: ${html.length} characters`);
	console.log('========================');
}

/**
 * Envía email de recuperación de contraseña
 */
export async function sendRecoveryEmail(email: string, userName: string): Promise<void> {
	const recoveryUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/olvide-contrasenia/reset?token=mock-token&email=${encodeURIComponent(email)}`;
	const logoUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/brand/logo-santillana-nuba.png`;

	const html = await loadEmailTemplate('recovery-password', {
		userName,
		recoveryUrl,
		logoUrl,
	});

	await sendEmail(email, 'Quiero recuperar mi contraseña', html);
}

/**
 * Envía email de bienvenida
 */
export async function sendWelcomeEmail(email: string, userName: string): Promise<void> {
	const logoUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/brand/logo-santillana-nuba.png`;

	const html = await loadEmailTemplate('welcome', {
		userName,
		logoUrl,
	});

	await sendEmail(email, 'Bienvenido/a Santillana Nuba', html);
}
