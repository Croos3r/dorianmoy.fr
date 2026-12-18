export type ContactFields = {
	name: string;
	email: string;
	message: string;
};

/** i18n suffix under `form.*` describing why a field is invalid. */
export type ContactErrorCode = "required" | "invalidEmail" | "tooShort" | "tooLong";

export type ContactErrors = Partial<Record<keyof ContactFields, ContactErrorCode>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE_LENGTH = 10;
/** Limits of the dashboard endpoint that stores the messages. */
export const MAX_NAME_LENGTH = 200;
export const MAX_EMAIL_LENGTH = 320;
export const MAX_MESSAGE_LENGTH = 5000;

/** Where the form posts: the Contact module of the dashboard. `VITE_CONTACT_ENDPOINT` overrides it for local tests. */
export const CONTACT_ENDPOINT: string =
	import.meta.env.VITE_CONTACT_ENDPOINT || "https://dashboard.dorianmoy.fr/api/contact/public/messages";

/**
 * Validates the contact form, returning a map of field → error code for every
 * invalid field. Pure and i18n-agnostic: callers translate the codes via
 * `t('form.' + code)`. An empty object means the form is valid.
 */
export function validateContact(form: ContactFields): ContactErrors {
	const errors: ContactErrors = {};
	if (!form.name.trim()) errors.name = "required";
	else if (form.name.trim().length > MAX_NAME_LENGTH) errors.name = "tooLong";
	if (!form.email.trim()) errors.email = "required";
	else if (form.email.trim().length > MAX_EMAIL_LENGTH) errors.email = "tooLong";
	else if (!EMAIL_RE.test(form.email.trim())) errors.email = "invalidEmail";
	if (!form.message.trim()) errors.message = "required";
	else if (form.message.trim().length < MIN_MESSAGE_LENGTH) errors.message = "tooShort";
	else if (form.message.trim().length > MAX_MESSAGE_LENGTH) errors.message = "tooLong";
	return errors;
}

/**
 * The JSON body posted to the dashboard. `website` is the honeypot: the input is hidden from people, so the
 * dashboard drops any message where it is filled.
 */
export function contactPayload(form: ContactFields & { website?: string }) {
	return {
		name: form.name.trim(),
		email: form.email.trim(),
		message: form.message.trim(),
		...(form.website ? { website: form.website } : {}),
	};
}

/** The reason the dashboard gives for a refused message (`{ error }`), or the HTTP status. */
export async function contactErrorDetail(res: Response): Promise<string> {
	let detail = `${res.status} ${res.statusText}`.trim();
	try {
		const data = await res.json();
		if (typeof data?.error === "string") detail = data.error;
		else if (typeof data?.message === "string") detail = data.message;
	} catch {
		/* response body wasn't JSON — keep the status code as detail */
	}
	return detail;
}
