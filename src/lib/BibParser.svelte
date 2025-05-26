<script lang="ts">
	import { bibliography } from '$lib/data/bibliography';
	import Container from '$lib/Layout/Container.svelte';
	import Section from '$lib/Layout/Section.svelte';
	import TitleSectionSub from '$lib/Layout/TitleSectionSub.svelte';
	import UnderlyingCard from '$lib/Layout/UnderlyingCard.svelte';

	type LangEntry = {
		en: string;
		cs: string;
	};

	type BibliographyItemFirst = {
		authors: string[];
		lang: 'en' | 'cs';
		title: LangEntry;
		abstract: LangEntry;
		description: LangEntry;
		year: number;
		journal: string;
		doi: string;
		citation: {
			bibtex: string;
			apacite: string;
		};
	};

	type BibliographyItem = BibliographyItemFirst & {
		id: number;
		researchGate: string;
	};

	// ────────────────────────────────────────────────────────────────────────────────

	const emptyItem = (): BibliographyItem => {
		const nextId = Math.max(0, ...bibliography.map((b) => b.id)) + 1;
		return {
			id: nextId,
			authors: [],
			lang: 'en',
			title: { en: '', cs: '' },
			abstract: { en: '', cs: '' },
			description: { en: '', cs: '' },
			year: new Date().getFullYear(),
			journal: '',
			doi: '',
			citation: { bibtex: '', apacite: '' },
			researchGate: ''
		};
	};

	let bibtexInput = '';
	let item: BibliographyItem = emptyItem();
	let authorsInput = '';
	let parseError = '';
	let parseSuccess = false;
	let gptResponse = '';
	let gptParseError = '';
	let gptParseSuccess = false;

	// Update reactive item whenever BibTeX input changes
	$: if (bibtexInput.trim()) {
		updateFromBibTeX(bibtexInput.trim());
	} else {
		parseError = '';
		parseSuccess = false;
	}

	// Keep authorsInput in sync with item.authors
	$: authorsInput = item.authors.join(', ');

	// ────────────────────────────────────────────────────────────────────────────────

	const updateFromBibTeX = (input: string): void => {
		const parsed = parseBibTeX(input);
		if (!parsed.success) {
			parseError = parsed.error || 'Invalid BibTeX format';
			parseSuccess = false;
			return;
		}

		parseError = '';
		parseSuccess = true;

		const data = parsed.data!;
		// Update item with parsed data, keeping existing values for fields not in BibTeX
		item = {
			...item,
			authors: data.authors || item.authors,
			year: data.year || item.year,
			title: {
				en: data.title?.en || item.title.en,
				cs: item.title.cs // preserve manual CS input
			},
			abstract: {
				en: data.abstract?.en || item.abstract.en,
				cs: item.abstract.cs // preserve manual CS input
			},
			description: {
				en: data.description?.en || item.description.en,
				cs: item.description.cs // preserve manual CS input
			},
			journal: data.journal || item.journal,
			doi: data.doi || item.doi,
			citation: {
				bibtex: input,
				apacite: data.citation?.apacite || item.citation.apacite
			}
		};
	};

	// Improved BibTeX parser with better error handling
	const parseBibTeX = (
		input: string
	): { success: boolean; data?: Partial<BibliographyItem>; error?: string } => {
		try {
			// Check if input looks like BibTeX (starts with @)
			if (!input.trim().startsWith('@')) {
				return { success: false, error: 'BibTeX should start with @' };
			}

			// Convert BibTeX escape sequences to Unicode
			const convertBibTeXChars = (text: string): string => {
				const replacements: Record<string, string> = {
					// Acute accents
					"\\'{a}": 'á',
					"\\'{A}": 'Á',
					"\\'{e}": 'é',
					"\\'{E}": 'É',
					"\\'{i}": 'í',
					"\\'{I}": 'Í',
					"\\'{o}": 'ó',
					"\\'{O}": 'Ó',
					"\\'{u}": 'ú',
					"\\'{U}": 'Ú',
					"\\'{y}": 'ý',
					"\\'{Y}": 'Ý',
					"\\'{c}": 'ć',
					"\\'{C}": 'Ć',
					"\\'{n}": 'ń',
					"\\'{N}": 'Ń',
					"\\'{s}": 'ś',
					"\\'{S}": 'Ś',
					"\\'{z}": 'ź',
					"\\'{Z}": 'Ź',
					"\\'{l}": 'ĺ',
					"\\'{L}": 'Ĺ',
					"\\'{r}": 'ŕ',
					"\\'{R}": 'Ŕ',

					// Grave accents
					'\\`{a}': 'à',
					'\\`{A}': 'À',
					'\\`{e}': 'è',
					'\\`{E}': 'È',
					'\\`{i}': 'ì',
					'\\`{I}': 'Ì',
					'\\`{o}': 'ò',
					'\\`{O}': 'Ò',
					'\\`{u}': 'ù',
					'\\`{U}': 'Ù',

					// Circumflex
					'\\^{a}': 'â',
					'\\^{A}': 'Â',
					'\\^{e}': 'ê',
					'\\^{E}': 'Ê',
					'\\^{i}': 'î',
					'\\^{I}': 'Î',
					'\\^{o}': 'ô',
					'\\^{O}': 'Ô',
					'\\^{u}': 'û',
					'\\^{U}': 'Û',

					// Diaeresis/Umlaut
					'\\"\\{a\\}': 'ä',
					'\\"\\{A\\}': 'Ä',
					'\\"\\{e\\}': 'ë',
					'\\"\\{E\\}': 'Ë',
					'\\"\\{i\\}': 'ï',
					'\\"\\{I\\}': 'Ï',
					'\\"\\{o\\}': 'ö',
					'\\"\\{O\\}': 'Ö',
					'\\"\\{u\\}': 'ü',
					'\\"\\{U\\}': 'Ü',

					// Tilde
					'\\~{a}': 'ã',
					'\\~{A}': 'Ã',
					'\\~{n}': 'ñ',
					'\\~{N}': 'Ñ',
					'\\~{o}': 'õ',
					'\\~{O}': 'Õ',

					// Caron (Czech/Slovak)
					'\\v{c}': 'č',
					'\\v{C}': 'Č',
					'\\v{d}': 'ď',
					'\\v{D}': 'Ď',
					'\\v{e}': 'ě',
					'\\v{E}': 'Ě',
					'\\v{n}': 'ň',
					'\\v{N}': 'Ň',
					'\\v{r}': 'ř',
					'\\v{R}': 'Ř',
					'\\v{s}': 'š',
					'\\v{S}': 'Š',
					'\\v{t}': 'ť',
					'\\v{T}': 'Ť',
					'\\v{z}': 'ž',
					'\\v{Z}': 'Ž',

					// Ring
					'\\r{a}': 'å',
					'\\r{A}': 'Å',
					'\\r{u}': 'ů',
					'\\r{U}': 'Ů',

					// Cedilla
					'\\c{c}': 'ç',
					'\\c{C}': 'Ç',
					'\\c{s}': 'ş',
					'\\c{S}': 'Ş',
					'\\c{t}': 'ţ',
					'\\c{T}': 'Ţ',

					// Dot above
					'\\.{z}': 'ż',
					'\\.{Z}': 'Ż',

					// Double acute (Hungarian)
					'\\H{o}': 'ő',
					'\\H{O}': 'Ő',
					'\\H{u}': 'ű',
					'\\H{U}': 'Ű',

					// Macron
					'\\={a}': 'ā',
					'\\={A}': 'Ā',
					'\\={e}': 'ē',
					'\\={E}': 'Ē',
					'\\={i}': 'ī',
					'\\={I}': 'Ī',
					'\\={o}': 'ō',
					'\\={O}': 'Ō',
					'\\={u}': 'ū',
					'\\={U}': 'Ū',

					// Special characters
					'\\ae': 'æ',
					'\\AE': 'Æ',
					'\\oe': 'œ',
					'\\OE': 'Œ',
					'\\ss': 'ß',
					'\\o': 'ø',
					'\\O': 'Ø',
					'\\l': 'ł',
					'\\L': 'Ł'
				};

				let result = text;
				for (const [bibtex, unicode] of Object.entries(replacements)) {
					result = result.replace(
						new RegExp(bibtex.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
						unicode
					);
				}
				return result;
			};

			// Improved field extraction that handles braces and quotes better
			const field = (key: string): string => {
				// Try braces first: key = {content}
				let regex = new RegExp(`${key}\\s*=\\s*\\{([^{}]*(?:\\{[^{}]*\\}[^{}]*)*)\\}`, 'i');
				let match = regex.exec(input);
				if (match) {
					return convertBibTeXChars(match[1].replace(/\s+/g, ' ').trim());
				}

				// Try quotes: key = "content"
				regex = new RegExp(`${key}\\s*=\\s*"([^"]*)"`, 'i');
				match = regex.exec(input);
				if (match) {
					return convertBibTeXChars(match[1].replace(/\s+/g, ' ').trim());
				}

				// Try without quotes/braces for simple values: key = value,
				regex = new RegExp(`${key}\\s*=\\s*([^,}\\n]+)`, 'i');
				match = regex.exec(input);
				if (match) {
					return convertBibTeXChars(match[1].replace(/\s+/g, ' ').trim());
				}

				return '';
			};

			const authorRaw = field('author');
			const authors = authorRaw
				? authorRaw
						.split(/\s+and\s+/i)
						.map((author) => {
							const trimmed = author.replace(/\s+/g, ' ').trim();
							// Convert "Last, First" to "First Last"
							if (trimmed.includes(',')) {
								const parts = trimmed.split(',').map((p) => p.trim());
								if (parts.length >= 2) {
									const last = parts[0];
									const first = parts[1];
									return `${first} ${last}`;
								}
							}
							// Return as-is if no comma (already in "First Last" format)
							return trimmed;
						})
						.filter((a) => a)
				: [];

			const yearStr = field('year');
			const year = yearStr ? Number(yearStr) : undefined;
			const title = field('title');
			const journal = field('journal') || field('booktitle');
			const doi = field('doi');
			const pages = field('pages');
			const abstractText = field('abstract');

			// Basic validation - need at least title or author
			if (!title && !authors.length) {
				return { success: false, error: 'BibTeX must contain at least a title or author' };
			}

			const result: Partial<BibliographyItem> = {
				authors,
				title: { en: title, cs: '' },
				abstract: { en: abstractText, cs: '' },
				description: { en: '', cs: '' },
				journal,
				doi,
				citation: {
					apacite: buildAPA(authors, year, title, journal, pages, doi),
					bibtex: input
				}
			};

			if (year && !isNaN(year)) {
				result.year = year;
			}

			return { success: true, data: result };
		} catch (error) {
			return { success: false, error: 'Failed to parse BibTeX' };
		}
	};

	// Minimal APA builder – NOT 100% compliant
	const buildAPA = (
		authors: string[],
		year: number | undefined,
		title: string,
		journal: string,
		pages: string,
		doi: string
	): string => {
		const formatAuthor = (name: string) => {
			const trimmedName = name.trim();

			// If name already contains a comma, it's likely in "Last, First" format
			if (trimmedName.includes(',')) {
				const parts = trimmedName.split(',').map((p) => p.trim());
				if (parts.length >= 2) {
					const last = parts[0];
					const first = parts[1].split(' ')[0]; // Take first word after comma
					return `${last}, ${first.charAt(0).toUpperCase()}.`;
				}
				return trimmedName; // Return as-is if comma format is unexpected
			}

			// Otherwise, assume "First Last" format
			const parts = trimmedName.split(' ').filter((p) => p);
			if (parts.length < 2) return trimmedName;
			const last = parts[parts.length - 1];
			const first = parts[0];
			return `${last}, ${first.charAt(0).toUpperCase()}.`;
		};

		const formattedAuthors = authors.map(formatAuthor);

		let authorStr = 'Unknown';
		if (formattedAuthors.length === 1) {
			authorStr = formattedAuthors[0];
		} else if (formattedAuthors.length === 2) {
			authorStr = `${formattedAuthors[0]}, & ${formattedAuthors[1]}`;
		} else if (formattedAuthors.length > 2) {
			const allButLast = formattedAuthors.slice(0, -1).join(', ');
			const last = formattedAuthors[formattedAuthors.length - 1];
			authorStr = `${allButLast}, & ${last}`;
		}

		const yearStr = year ? ` (${year}).` : ' (n.d.).';
		const journalStr = journal ? ` ${journal}` : '';
		const pageStr = pages ? `, ${pages}` : '';
		const doiStr = doi ? `. https://doi.org/${doi}` : '';

		return `${authorStr}${yearStr} ${title}.${journalStr}${pageStr}${doiStr}`;
	};

	// Copy output JSON to clipboard
	const copyJson = () => {
		navigator.clipboard.writeText(JSON.stringify(item, null, 2));
	};

	// Generate and copy ChatGPT prompt
	const copyGptPrompt = () => {
		const prompt = generateGptPrompt(item.title.en, item.abstract.en);
		navigator.clipboard.writeText(prompt);
	};

	const generateGptPrompt = (title: string, abstract: string): string => {
		const titleText = title || '[No title provided]';
		const abstractText = abstract || '[No abstract provided]';

		return `Please help me complete this bibliography entry by providing:

1. A very short description/summary (approximately 150 characters) in English and Czech - this should capture the main focus/contribution and start with "Paper", "Study", "Research", or similar
2. Czech translation of the title  
3. Czech translation of the abstract

**English Title:** ${titleText}

**English Abstract:** ${abstractText}

Please respond in this exact JSON format:
{
  "description_en": "Paper/Study/Research... your 150-char summary here",
  "description_cs": "Článek/Studie/Výzkum... váš 150-znakový souhrn zde",
  "title_cs": "český překlad názvu",
  "abstract_cs": "český překlad abstraktu"
}`;
	};

	// Parse and apply ChatGPT response
	const applyGptResponse = () => {
		if (!gptResponse.trim()) {
			gptParseError = 'Please paste the ChatGPT response';
			gptParseSuccess = false;
			return;
		}

		try {
			const parsed = JSON.parse(gptResponse.trim());

			// Validate required fields
			if (
				!parsed.description_en ||
				!parsed.description_cs ||
				!parsed.title_cs ||
				!parsed.abstract_cs
			) {
				gptParseError =
					'Missing required fields: description_en, description_cs, title_cs, abstract_cs';
				gptParseSuccess = false;
				return;
			}

			// Apply the values
			item = {
				...item,
				description: {
					...item.description,
					en: parsed.description_en,
					cs: parsed.description_cs
				},
				title: {
					...item.title,
					cs: parsed.title_cs
				},
				abstract: {
					...item.abstract,
					cs: parsed.abstract_cs
				}
			};

			gptParseError = '';
			gptParseSuccess = true;
		} catch (error) {
			gptParseError = 'Invalid JSON format';
			gptParseSuccess = false;
		}
	};

	// Watch for changes in GPT response and auto-apply if valid
	$: if (gptResponse.trim()) {
		applyGptResponse();
	} else {
		gptParseError = '';
		gptParseSuccess = false;
	}

	function handleAuthorsInput(e: Event) {
		const input = e.target as HTMLInputElement;
		item.authors = input.value
			.split(',')
			.map((s) => s.trim())
			.filter((s) => s);
	}

	// Reactive statement for formatted JSON
	$: formattedJson = JSON.stringify(item, null, 2);
	$: gptPrompt = generateGptPrompt(item.title.en, item.abstract.en);
</script>

<Container>
	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>1. Paste BibTeX</TitleSectionSub>
			<textarea
				class="w-full h-56 p-3 border border-primary-dark/20 rounded-md font-mono text-sm text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none mt-4"
				placeholder="@inproceedings&#123;key,
  title=&#123;Your Paper Title&#125;,
  author=&#123;Author One and Author Two&#125;,
  year=&#123;2024&#125;,
  journal=&#123;Journal Name&#125;,
  doi=&#123;10.1000/123456&#125;
&#125;"
				bind:value={bibtexInput}
			/>

			<!-- Parse status indicator -->
			{#if bibtexInput.trim()}
				{#if parseError}
					<div class="mt-2 text-sm text-red-400 flex items-center gap-2">
						<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
								clip-rule="evenodd"
							/>
						</svg>
						{parseError}
					</div>
				{:else if parseSuccess}
					<div class="mt-2 text-sm text-green-400 flex items-center gap-2">
						<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						BibTeX parsed successfully
					</div>
				{/if}
			{/if}
		</UnderlyingCard>
	</Section>

	<Section>
		<div class="grid md:grid-cols-2 gap-6">
			<UnderlyingCard variant="light">
				<TitleSectionSub>2. Check & Edit Fields</TitleSectionSub>

				<div class="space-y-4 mt-4">
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="authors">
							Authors (comma-separated)
						</label>
						<input
							id="authors"
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={authorsInput}
							on:input={handleAuthorsInput}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="title-en">
							Title (EN)
						</label>
						<input
							id="title-en"
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={item.title.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="title-cs">
							Title (CS)
						</label>
						<input
							id="title-cs"
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={item.title.cs}
						/>
					</div>

					<div class="grid grid-cols-2 gap-4">
						<div>
							<label class="block text-sm font-medium text-neutral-400 mb-2" for="year">
								Year
							</label>
							<input
								id="year"
								type="number"
								class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
								bind:value={item.year}
							/>
						</div>
						<div>
							<label class="block text-sm font-medium text-neutral-400 mb-2" for="doi"> DOI </label>
							<input
								id="doi"
								class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
								bind:value={item.doi}
							/>
						</div>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="journal">
							Journal / Booktitle
						</label>
						<input
							id="journal"
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={item.journal}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="researchgate">
							ResearchGate URL
						</label>
						<input
							id="researchgate"
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={item.researchGate}
						/>
					</div>
				</div>
			</UnderlyingCard>

			<UnderlyingCard variant="light">
				<TitleSectionSub>Abstracts & Descriptions</TitleSectionSub>

				<div class="space-y-4 mt-4">
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="abstract-en">
							Abstract (EN)
						</label>
						<textarea
							id="abstract-en"
							class="w-full h-32 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={item.abstract.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="abstract-cs">
							Abstract (CS)
						</label>
						<textarea
							id="abstract-cs"
							class="w-full h-32 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={item.abstract.cs}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="description-en">
							Description (EN)
						</label>
						<textarea
							id="description-en"
							class="w-full h-24 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={item.description.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2" for="description-cs">
							Description (CS)
						</label>
						<textarea
							id="description-cs"
							class="w-full h-24 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={item.description.cs}
						/>
					</div>
				</div>
			</UnderlyingCard>
		</div>
	</Section>

	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>3. ChatGPT Helper</TitleSectionSub>
			<p class="text-sm text-neutral-400 mt-4 mb-4">
				Copy this prompt to ChatGPT to automatically generate Czech translations and a short
				description:
			</p>
			<pre
				class="p-4 rounded-md overflow-x-auto text-xs text-neutral-100 border border-primary-dark/20 bg-black/20 font-mono whitespace-pre-wrap">{gptPrompt}</pre>
			<button
				class="mt-4 px-6 py-3 bg-primary-dark text-white rounded-md hover:bg-primary-dark/80 transition-all duration-200 hover:scale-105 inline-flex items-center justify-center text-sm font-semibold"
				on:click={copyGptPrompt}
			>
				Copy ChatGPT Prompt
			</button>

			<div class="mt-6 pt-6 border-t border-primary-dark/20">
				<label class="block text-sm font-medium text-neutral-400 mb-2" for="gpt-response">
					Paste ChatGPT Response (JSON):
				</label>
				<textarea
					id="gpt-response"
					class="w-full h-32 p-3 border border-primary-dark/20 rounded-md font-mono text-sm text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
					placeholder="&#123;
  &quot;description_en&quot;: &quot;your summary here&quot;,
  &quot;description_cs&quot;: &quot;váš 50-znakový souhrn zde&quot;,
  &quot;title_cs&quot;: &quot;český název&quot;,
  &quot;abstract_cs&quot;: &quot;český abstrakt&quot;
&#125;"
					bind:value={gptResponse}
				/>

				<!-- GPT Response status indicator -->
				{#if gptResponse.trim()}
					{#if gptParseError}
						<div class="mt-2 text-sm text-red-400 flex items-center gap-2">
							<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
									clip-rule="evenodd"
								/>
							</svg>
							{gptParseError}
						</div>
					{:else if gptParseSuccess}
						<div class="mt-2 text-sm text-green-400 flex items-center gap-2">
							<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
									clip-rule="evenodd"
								/>
							</svg>
							Fields updated successfully!
						</div>
					{/if}
				{/if}
			</div>
		</UnderlyingCard>
	</Section>

	<Section borderBottom={false}>
		<UnderlyingCard variant="light">
			<TitleSectionSub>4. Generated JSON</TitleSectionSub>
			<pre
				class="p-4 rounded-md overflow-x-auto text-xs text-neutral-100 border border-primary-dark/20 bg-black/20 mt-4 font-mono">{formattedJson}</pre>
			<button
				class="mt-4 px-6 py-3 bg-primary-dark text-white rounded-md hover:bg-primary-dark/80 transition-all duration-200 hover:scale-105 inline-flex items-center justify-center text-sm font-semibold"
				on:click={copyJson}
			>
				Copy to Clipboard
			</button>
		</UnderlyingCard>
	</Section>
</Container>

<style>
	/* Tailwind is assumed to be globally available */
</style>
