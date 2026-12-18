import { describe, expect, it } from "vitest";
import {
	contactErrorDetail,
	contactPayload,
	MAX_MESSAGE_LENGTH,
	validateContact,
	type ContactFields,
} from "./contactForm";

const valid: ContactFields = {
	name: "Ada Lovelace",
	email: "ada@example.com",
	message: "Hello, I would like to discuss a project with you.",
};

describe("validateContact", () => {
	it("returns no errors for a valid form", () => {
		expect(validateContact(valid)).toEqual({});
	});

	it("flags every empty field as required", () => {
		expect(validateContact({ name: "", email: "", message: "" })).toEqual({
			name: "required",
			email: "required",
			message: "required",
		});
	});

	it("treats whitespace-only fields as empty", () => {
		expect(validateContact({ name: "   ", email: "  ", message: "\t\n" })).toEqual({
			name: "required",
			email: "required",
			message: "required",
		});
	});

	it("rejects a malformed email", () => {
		expect(validateContact({ ...valid, email: "not-an-email" }).email).toBe("invalidEmail");
		expect(validateContact({ ...valid, email: "a@b" }).email).toBe("invalidEmail");
		expect(validateContact({ ...valid, email: "a @b.com" }).email).toBe("invalidEmail");
	});

	it("accepts a well-formed email", () => {
		expect(validateContact({ ...valid, email: "first.last@sub.domain.co" }).email).toBeUndefined();
	});

	it("rejects a message shorter than the minimum (after trimming)", () => {
		expect(validateContact({ ...valid, message: "too short" }).message).toBe("tooShort");
		expect(validateContact({ ...valid, message: "         a         " }).message).toBe("tooShort");
	});

	it("accepts a message at the minimum length", () => {
		expect(validateContact({ ...valid, message: "0123456789" }).message).toBeUndefined();
	});
});

describe("contact limits", () => {
	it("flags fields longer than the dashboard accepts", () => {
		expect(validateContact({ ...valid, name: "x".repeat(201) })).toEqual({ name: "tooLong" });
		expect(validateContact({ ...valid, email: `${"x".repeat(320)}@example.com` })).toEqual({ email: "tooLong" });
		expect(validateContact({ ...valid, message: "x".repeat(MAX_MESSAGE_LENGTH + 1) })).toEqual({ message: "tooLong" });
		expect(validateContact({ ...valid, message: "x".repeat(MAX_MESSAGE_LENGTH) })).toEqual({});
	});

	it("accepts an email typed with surrounding spaces", () => {
		expect(validateContact({ ...valid, email: " ada@example.com " })).toEqual({});
	});
});

describe("contactPayload", () => {
	it("sends the trimmed fields the dashboard expects", () => {
		expect(contactPayload({ name: " Ada ", email: " ada@example.com ", message: " Hello there, Dorian! " })).toEqual({
			name: "Ada",
			email: "ada@example.com",
			message: "Hello there, Dorian!",
		});
	});

	it("passes the honeypot only when a bot filled it", () => {
		expect(contactPayload({ ...valid, website: "" })).not.toHaveProperty("website");
		expect(contactPayload({ ...valid, website: "http://spam" }).website).toBe("http://spam");
	});
});

describe("contactErrorDetail", () => {
	it("reads the dashboard error", async () => {
		const res = new Response(JSON.stringify({ error: "Too many messages, try again in 42 min" }), { status: 429 });
		expect(await contactErrorDetail(res)).toBe("Too many messages, try again in 42 min");
	});

	it("falls back to the status when the body is not JSON", async () => {
		const res = new Response("<html>", { status: 502, statusText: "Bad Gateway" });
		expect(await contactErrorDetail(res)).toBe("502 Bad Gateway");
	});
});
