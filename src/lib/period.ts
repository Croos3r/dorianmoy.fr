export const formatMonth = (value: string, locale: string): string => {
	const [year, month] = value.split("-").map(Number);
	if (!month) return String(year);
	return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
		new Date(Date.UTC(year, month - 1, 1)),
	);
};

export const formatPeriod = (start: string, end: string | undefined, locale: string, present: string): string =>
	`${formatMonth(start, locale)} › ${end ? formatMonth(end, locale) : present}`;
