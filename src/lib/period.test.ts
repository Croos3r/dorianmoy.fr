import { describe, expect, it } from "vitest";
import { formatMonth, formatPeriod } from "./period";

describe("formatMonth", () => {
	it("keeps a bare year", () => {
		expect(formatMonth("2019", "en")).toBe("2019");
	});

	it("formats a year and month per locale", () => {
		expect(formatMonth("2026-09", "en")).toBe("Sep 2026");
		expect(formatMonth("2026-09", "fr")).toBe("sept. 2026");
	});
});

describe("formatPeriod", () => {
	it("uses the present label when there is no end", () => {
		expect(formatPeriod("2026-09", undefined, "en", "present")).toBe("Sep 2026 › present");
	});

	it("formats both bounds", () => {
		expect(formatPeriod("2024-02", "2024-06", "en", "present")).toBe("Feb 2024 › Jun 2024");
	});
});
