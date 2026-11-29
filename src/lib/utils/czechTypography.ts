/**
 * Czech typesetting: a one-letter preposition or conjunction (k, s, v, z, o, u, a, i)
 * never ends a line, and neither does the day in a date ("19. listopadu").
 * A non-breaking space binds them to the next word.
 */
const NBSP = ' ';
const oneLetter = /(^|[\s („“"'])([ksvzouaiKSVZOUAI])[ \t]+(?=\S)/g;
const dayOfMonth = /(\b\d{1,2}\.)[ \t]+(?=\p{Ll})/gu;

export function czechNbsp(text: string): string {
	// Twice, so that runs like "a v Olomouci" bind both letters
	return text.replace(oneLetter, `$1$2${NBSP}`).replace(oneLetter, `$1$2${NBSP}`).replace(dayOfMonth, `$1${NBSP}`);
}

/** Applies czechNbsp to every `cs` string field in a data tree (LangEntry objects), in place. */
export function withCzechNbsp<T>(data: T): T {
	const walk = (node: unknown): void => {
		if (Array.isArray(node)) {
			node.forEach(walk);
		} else if (node && typeof node === 'object') {
			const obj = node as Record<string, unknown>;
			for (const key of Object.keys(obj)) {
				const value = obj[key];
				if (key === 'cs' && typeof value === 'string') obj[key] = czechNbsp(value);
				else walk(value);
			}
		}
	};
	walk(data);
	return data;
}

/** Applies czechNbsp to every string in a tree (the Czech dictionary), in place. */
export function withCzechNbspAll<T>(data: T): T {
	const walk = (node: Record<string, unknown>): void => {
		for (const key of Object.keys(node)) {
			const value = node[key];
			if (typeof value === 'string') node[key] = czechNbsp(value);
			else if (value && typeof value === 'object') walk(value as Record<string, unknown>);
		}
	};
	walk(data as Record<string, unknown>);
	return data;
}
