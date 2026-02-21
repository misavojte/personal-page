export const markdownToHtml = (markdown: string): string => {
	return (
		markdown
			// Convert headers (e.g., # Header)
			.replace(/^### (.*$)/gim, '<h3>$1</h3>')
			.replace(/^## (.*$)/gim, '<h2>$1</h2>')
			.replace(/^# (.*$)/gim, '<h1>$1</h1>')
			// Convert bold (e.g., **text**)
			.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
			// Convert italic (e.g., *text*)
			.replace(/\*(.*?)\*/gim, '<em>$1</em>')
			// Convert links (e.g., [text](url))
			.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2">$1</a>')
			// Convert line breaks
			.replace(/\n/gim, '<br>')
	);
};

export const convertHttpToHtmlLink = (text: string): string => {
	return text.replace(
		/(https?:\/\/[^\s]+)/g,
		'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
	);
};

export const makeAuthorBold = (text: string): string => {
	return makeStringsBold(text, ['Vojtechovska, M.', 'Vojtěchovská, M.']);
};

export const makeStringsBold = (text: string, strings: string[]): string => {
	return strings.reduce((acc, string) => {
		return acc.replace(
			string,
			`<strong class="font-semibold underline underline-offset-2">${string}</strong>`
		);
	}, text);
};
