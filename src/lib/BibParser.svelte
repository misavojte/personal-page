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
	let authorsInput = item.authors.join(', ');

	$: {
		authorsInput = item.authors.join(', ');
	}

	// Update reactive item whenever BibTeX input changes
	$: bibtexInput && updateFromBibTeX(bibtexInput.trim());

	// ────────────────────────────────────────────────────────────────────────────────

	const updateFromBibTeX = (input: string): void => {
		const parsed = parseBibTeX(input);
		if (!parsed) return;
		// Preserve manual edits by merging only empty fields
		item = {
			...item,
			...parsed,
			title: {
				en: parsed.title?.en ?? item.title.en,
				cs: item.title.cs // leave CZ blank; user fills manually
			},
			abstract: {
				en: parsed.abstract?.en ?? item.abstract.en,
				cs: item.abstract.cs
			},
			citation: {
				bibtex: input,
				apacite: parsed.citation?.apacite ?? item.citation.apacite
			}
		};
	};

	// Very lightweight BibTeX → BibliographyItem parser (handles flat, one-line fields)
	const parseBibTeX = (input: string): Partial<BibliographyItem> | null => {
		const field = (key: string) => {
			const r = new RegExp(`${key}\s*=\s*[{"']([^"'}]+)["'}]`, 'i').exec(input);
			return r?.[1]?.replace(/\s+/g, ' ').trim() ?? '';
		};

		const authorRaw = field('author');
		const authors = authorRaw
			? authorRaw.split(/\s+and\s+/i).map((a) => a.replace(/\s+/g, ' ').trim())
			: [];

		const year = Number(field('year')) || undefined;
		const title = field('title');
		const journal = field('journal') || field('booktitle');
		const doi = field('doi');
		const pages = field('pages');

		if (!title && !authors.length) return null; // basic sanity check

		return {
			authors,
			year,
			title: { en: title, cs: '' },
			abstract: { en: field('abstract'), cs: '' },
			journal,
			doi,
			citation: {
				apacite: buildAPA(authors, year, title, journal, pages, doi),
				bibtex: input
			}
		};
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
			const [first, ...rest] = name.split(' ');
			return `${rest.join(' ')} ${first?.charAt(0).toUpperCase()}.`;
		};
		const authorStr = authors.length
			? authors
					.map(formatAuthor)
					.join(', ')
					.replace(/, ([^,]*)$/, ' & $1')
			: 'Unknown';
		const yearStr = year ? `(${year}).` : '(n.d.).';
		const pageStr = pages ? ` (pp. ${pages}).` : '';
		const doiStr = doi ? ` https://doi.org/${doi}` : '';
		return `${authorStr} ${yearStr} ${title}. ${journal}${pageStr}${doiStr}`;
	};

	// Copy output JSON to clipboard
	const copyJson = () => {
		navigator.clipboard.writeText(JSON.stringify(item, null, 2));
	};

	function handleAuthorsInput(e: Event) {
		const input = e.target as HTMLInputElement;
		item.authors = input.value.split(',').map((s) => s.trim());
	}

	// Reactive statement for formatted JSON
	$: formattedJson = JSON.stringify(item, null, 2);
</script>

<Container>
	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>1. Paste BibTeX</TitleSectionSub>
			<textarea
				class="w-full h-56 p-3 border border-primary-dark/20 rounded-md font-mono text-sm text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none mt-4"
				placeholder="@inproceedings..."
				bind:value={bibtexInput}
			/>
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

	<Section borderBottom={false}>
		<UnderlyingCard variant="light">
			<TitleSectionSub>3. Generated JSON</TitleSectionSub>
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
