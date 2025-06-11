<script lang="ts">
	import Container from '$lib/Layout/Container.svelte';
	import Section from '$lib/Layout/Section.svelte';
	import TitleSectionSub from '$lib/Layout/TitleSectionSub.svelte';
	import UnderlyingCard from '$lib/Layout/UnderlyingCard.svelte';
	import { bibliography } from '$lib/data/bibliography';
	import { getLatestPublications } from '$lib/service/bibliographyService';

	type LangEntry = {
		en: string;
		cs: string;
	};

	type EventDetails = {
		title: LangEntry;
		shortTitle: LangEntry;
		description: LangEntry;
		dateFrom: string;
		dateTo: string;
		location: LangEntry;
		organizer?: LangEntry;
		lang: 'en' | 'cs';
		type: 'conference';
	};

	type ContributionDetails = {
		title: LangEntry;
		authors: string[];
		contributionType: 'presentation' | 'poster' | 'workshop';
		role: 'presenter' | 'coauthor' | 'copresenter';
		date: string;
		linkToPublication?: string;
		issn?: string;
		doi?: string;
	};

	type EventContributionData = EventDetails & {
		contributions: ContributionDetails[];
	};

	type ParsedContribution = {
		id: string;
		title: string;
		titleCs: string;
		authors: string[];
		year: number;
		journal: string;
		doi: string;
		abstract: string;
		contributionType: 'presentation' | 'poster' | 'workshop';
		role: 'presenter' | 'coauthor' | 'copresenter';
		date: string;
		linkToPublication?: string;
	};

	type BibliographyItem = {
		id: number;
		authors: string[];
		lang: 'en' | 'cs';
		title: { en: string; cs: string };
		abstract: { en: string; cs: string };
		description: { en: string; cs: string };
		year: number;
		journal: string;
		doi: string;
		citation: {
			bibtex: string;
			apacite: string;
		};
		researchGate: string;
	};

	// ────────────────────────────────────────────────────────────────────────────────

	let parsedContributions: ParsedContribution[] = [];
	let currentEvent: EventContributionData = createEmptyEvent();
	let selectedContributions = new Set<string>();
	let selectedBibliographyItems: Set<number> = new Set();
	let updateCounter = 0; // Force reactivity updates

	// ChatGPT Helper variables
	let gptResponse = '';
	let gptParseError = '';
	let gptParseSuccess = false;
	let gptPrompt = '';

	// ChatGPT Description Generator variables
	let gptDescriptionResponse = '';
	let gptDescriptionParseError = '';
	let gptDescriptionParseSuccess = false;
	let gptDescriptionPrompt = '';

	function createEmptyEvent(): EventContributionData {
		return {
			title: { en: '', cs: '' },
			shortTitle: { en: '', cs: '' },
			description: { en: '', cs: '' },
			dateFrom: '',
			dateTo: '',
			location: { en: '', cs: '' },
			organizer: { en: '', cs: '' },
			lang: 'en',
			type: 'conference',
			contributions: []
		};
	}

	function createEmptyContribution(): ParsedContribution {
		return {
			id: Math.random().toString(36).substr(2, 9),
			title: '',
			titleCs: '',
			authors: [],
			year: new Date().getFullYear(),
			journal: '',
			doi: '',
			abstract: '',
			contributionType: 'presentation',
			role: 'presenter',
			date: '',
			linkToPublication: ''
		};
	}

	// ────────────────────────────────────────────────────────────────────────────────

	// Toggle contribution selection
	const toggleContribution = (id: string) => {
		if (selectedContributions.has(id)) {
			selectedContributions.delete(id);
		} else {
			selectedContributions.add(id);
		}
		selectedContributions = selectedContributions;
	};

	// Build final event output
	const buildEventOutput = (): EventContributionData => {
		const selectedContribs = parsedContributions.filter((c) => selectedContributions.has(c.id));

		return {
			...currentEvent,
			contributions: selectedContribs.map((c) => ({
				title: { en: c.title, cs: c.titleCs },
				authors: c.authors,
				contributionType: c.contributionType,
				role: c.role,
				date: c.date,
				linkToPublication: c.linkToPublication,
				issn: undefined,
				doi: c.doi
			}))
		};
	};

	// Copy JSON output
	const copyJson = () => {
		const output = buildEventOutput();
		navigator.clipboard.writeText(JSON.stringify(output, null, 2));
	};

	// ChatGPT Helper functions - now includes organizer and bidirectional translation
	const generateGptPrompt = (): string => {
		const isEnglishPrimary = currentEvent.lang === 'en';
		const fromLang = isEnglishPrimary ? 'English' : 'Czech';
		const toLang = isEnglishPrimary ? 'Czech' : 'English';
		const fromSuffix = isEnglishPrimary ? 'en' : 'cs';
		const toSuffix = isEnglishPrimary ? 'cs' : 'en';

		const eventTitle = currentEvent.title[fromSuffix] || '[No event title provided]';
		const eventShortTitle = currentEvent.shortTitle[fromSuffix] || '[No short title provided]';
		const eventDescription = currentEvent.description[fromSuffix] || '[No description provided]';
		const eventLocation = currentEvent.location[fromSuffix] || '[No location provided]';
		const eventOrganizer = currentEvent.organizer?.[fromSuffix] || '[No organizer provided]';

		return `Please help me translate this event information from ${fromLang} to ${toLang}:

**Event Title (${fromSuffix.toUpperCase()}):** ${eventTitle}
**Short Title (${fromSuffix.toUpperCase()}):** ${eventShortTitle}
**Description (${fromSuffix.toUpperCase()}):** ${eventDescription}
**Location (${fromSuffix.toUpperCase()}):** ${eventLocation}
**Organizer (${fromSuffix.toUpperCase()}):** ${eventOrganizer}

Please respond in this exact JSON format:
{
  "title_${toSuffix}": "${isEnglishPrimary ? 'český překlad názvu události' : 'English translation of event title'}",
  "shortTitle_${toSuffix}": "${isEnglishPrimary ? 'český překlad zkráceného názvu' : 'English translation of short title'}",
  "description_${toSuffix}": "${isEnglishPrimary ? 'český překlad popisu' : 'English translation of description'}",
  "location_${toSuffix}": "${isEnglishPrimary ? 'český překlad lokace' : 'English translation of location'}",
  "organizer_${toSuffix}": "${isEnglishPrimary ? 'český překlad organizátora' : 'English translation of organizer'}"
}`;
	};

	// Copy ChatGPT prompt
	const copyGptPrompt = () => {
		const prompt = generateGptPrompt();
		navigator.clipboard.writeText(prompt);
	};

	// Generate GPT description prompt
	const generateGptDescriptionPrompt = (): string => {
		const eventTitle =
			currentEvent.title.en || currentEvent.title.cs || '[Event title not provided]';
		const eventLocation =
			currentEvent.location.en || currentEvent.location.cs || '[Location not provided]';
		const dateFrom = currentEvent.dateFrom || '[Start date not provided]';
		const dateTo = currentEvent.dateTo || '[End date not provided]';

		// Calculate duration in days
		let durationText = '[Duration not calculated]';
		if (currentEvent.dateFrom && currentEvent.dateTo) {
			const startDate = new Date(currentEvent.dateFrom);
			const endDate = new Date(currentEvent.dateTo);
			const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
			const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
			durationText = `${diffDays} days`;
		}

		return `Write a narrative description (max. 500 characters) of a scientific conference. 

RESEARCH FIRST: Please search for the current website of this event and ideally previous years' websites to get accurate information about the conference's focus, significance, and context.

Create a flowing narrative that includes:
– full event name: "${eventTitle}"
– location: ${eventLocation}
– exact dates: ${dateFrom} to ${dateTo}
– duration: ${durationText}
– core scientific focus (research the actual conference topics/themes)
– why it is significant in its field (based on conference history, reputation, attendees)

Style: Write as a cohesive narrative paragraph, not bullet points. Tone: formal, informative, academic.

Please respond in this exact JSON format:
{
  "description_en": "English narrative description (max 500 characters)",
  "description_cs": "Czech narrative description (max 500 characters)"
}`;
	};

	// Copy ChatGPT description prompt
	const copyGptDescriptionPrompt = () => {
		const prompt = generateGptDescriptionPrompt();
		navigator.clipboard.writeText(prompt);
	};

	// Parse and apply ChatGPT description response
	const applyGptDescriptionResponse = () => {
		if (!gptDescriptionResponse.trim()) {
			gptDescriptionParseError = 'Please paste the ChatGPT response';
			gptDescriptionParseSuccess = false;
			return;
		}

		try {
			const parsed = JSON.parse(gptDescriptionResponse.trim());

			// Validate required fields
			const requiredFields = ['description_en', 'description_cs'];
			const missingFields = requiredFields.filter((field) => !parsed[field]);

			if (missingFields.length > 0) {
				gptDescriptionParseError = `Missing required fields: ${missingFields.join(', ')}`;
				gptDescriptionParseSuccess = false;
				return;
			}

			// Validate character limits
			if (parsed.description_en.length > 500) {
				gptDescriptionParseError = 'English description exceeds 500 characters';
				gptDescriptionParseSuccess = false;
				return;
			}

			if (parsed.description_cs.length > 500) {
				gptDescriptionParseError = 'Czech description exceeds 500 characters';
				gptDescriptionParseSuccess = false;
				return;
			}

			// Apply the descriptions
			currentEvent = {
				...currentEvent,
				description: {
					en: parsed.description_en,
					cs: parsed.description_cs
				}
			};

			gptDescriptionParseError = '';
			gptDescriptionParseSuccess = true;
		} catch (error) {
			gptDescriptionParseError = 'Invalid JSON format';
			gptDescriptionParseSuccess = false;
		}
	};

	// Parse and apply ChatGPT response - now includes organizer and bidirectional support
	const applyGptResponse = () => {
		if (!gptResponse.trim()) {
			gptParseError = 'Please paste the ChatGPT response';
			gptParseSuccess = false;
			return;
		}

		try {
			const parsed = JSON.parse(gptResponse.trim());
			const isEnglishPrimary = currentEvent.lang === 'en';
			const toSuffix = isEnglishPrimary ? 'cs' : 'en';

			// Validate required fields
			const requiredFields = [
				`title_${toSuffix}`,
				`shortTitle_${toSuffix}`,
				`description_${toSuffix}`,
				`location_${toSuffix}`,
				`organizer_${toSuffix}`
			];

			const missingFields = requiredFields.filter((field) => !parsed[field]);
			if (missingFields.length > 0) {
				gptParseError = `Missing required fields: ${missingFields.join(', ')}`;
				gptParseSuccess = false;
				return;
			}

			// Apply the values with safe organizer access
			currentEvent = {
				...currentEvent,
				title: {
					...currentEvent.title,
					[toSuffix]: parsed[`title_${toSuffix}`]
				},
				shortTitle: {
					...currentEvent.shortTitle,
					[toSuffix]: parsed[`shortTitle_${toSuffix}`]
				},
				description: {
					...currentEvent.description,
					[toSuffix]: parsed[`description_${toSuffix}`]
				},
				location: {
					...currentEvent.location,
					[toSuffix]: parsed[`location_${toSuffix}`]
				},
				organizer: {
					en:
						toSuffix === 'en' ? parsed[`organizer_${toSuffix}`] : currentEvent.organizer?.en || '',
					cs: toSuffix === 'cs' ? parsed[`organizer_${toSuffix}`] : currentEvent.organizer?.cs || ''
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

	// Watch for changes in GPT description response and auto-apply if valid
	$: if (gptDescriptionResponse.trim()) {
		applyGptDescriptionResponse();
	} else {
		gptDescriptionParseError = '';
		gptDescriptionParseSuccess = false;
	}

	// Add manual contribution
	const addManualContribution = () => {
		const newContrib: ParsedContribution = {
			id: `manual_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
			title: '',
			titleCs: '',
			authors: [],
			year: new Date().getFullYear(),
			journal: '',
			doi: '',
			abstract: '',
			contributionType: 'presentation',
			role: 'presenter',
			date: new Date().toISOString().split('T')[0],
			linkToPublication: ''
		};

		parsedContributions = [...parsedContributions, newContrib];
		selectedContributions.add(newContrib.id);
		selectedContributions = selectedContributions;
		// Auto-match after adding manual contribution
		autoMatchWithBibliography();
	};

	// Remove contribution
	const removeContribution = (id: string) => {
		parsedContributions = parsedContributions.filter((c) => c.id !== id);
		selectedContributions.delete(id);
		selectedContributions = selectedContributions;
	};

	// Update contribution field with proper TypeScript casting
	const updateContribution = (id: string, field: string, value: any) => {
		parsedContributions = parsedContributions.map((c) =>
			c.id === id ? { ...c, [field]: value } : c
		);
		updateCounter++; // Force reactivity

		// Auto-match if title or year was updated
		if (field === 'title' || field === 'year') {
			autoMatchWithBibliography();
		}
	};

	// Add author to contribution
	const addAuthor = (contribId: string) => {
		parsedContributions = parsedContributions.map((c) =>
			c.id === contribId ? { ...c, authors: [...c.authors, ''] } : c
		);
		updateCounter++; // Force reactivity
	};

	// Remove author from contribution
	const removeAuthor = (contribId: string, authorIndex: number) => {
		parsedContributions = parsedContributions.map((c) =>
			c.id === contribId
				? {
						...c,
						authors: c.authors.filter((_, i) => i !== authorIndex)
					}
				: c
		);
		updateCounter++; // Force reactivity
	};

	// Update author with proper TypeScript casting
	const updateAuthor = (contribId: string, authorIndex: number, value: string) => {
		parsedContributions = parsedContributions.map((c) =>
			c.id === contribId
				? {
						...c,
						authors: c.authors.map((author, i) => (i === authorIndex ? value : author))
					}
				: c
		);
		updateCounter++; // Force reactivity
	};

	// Helper function to safely get input value
	const getInputValue = (event: Event): string => {
		const target = event.target as HTMLInputElement | HTMLSelectElement;
		return target?.value || '';
	};

	// Helper function to safely get number input value
	const getNumberValue = (event: Event): number => {
		const target = event.target as HTMLInputElement;
		return parseInt(target?.value || '0') || new Date().getFullYear();
	};

	// Convert bibliography item to parsed contribution
	const convertBibliographyToContribution = (bibItem: BibliographyItem): ParsedContribution => {
		return {
			id: `bib_${bibItem.id}_${Math.random().toString(36).substr(2, 6)}`,
			title: bibItem.title.en,
			titleCs: bibItem.title.cs,
			authors: bibItem.authors,
			year: bibItem.year,
			journal: bibItem.journal,
			doi: bibItem.doi,
			abstract: bibItem.abstract.en,
			contributionType: 'presentation',
			role: 'presenter',
			date: `${bibItem.year}-01-01`,
			linkToPublication: '' // Leave empty - user should fill with internal page URL
		};
	};

	// Add selected bibliography items to contributions
	const addSelectedBibliographyItems = () => {
		const selectedBibItems = bibliography.filter((item) => selectedBibliographyItems.has(item.id));
		const newContributions = selectedBibItems.map(convertBibliographyToContribution);

		parsedContributions = [...parsedContributions, ...newContributions];

		// Auto-select the newly added contributions
		newContributions.forEach((contrib) => {
			selectedContributions.add(contrib.id);
		});
		selectedContributions = selectedContributions;

		// Clear bibliography selection
		selectedBibliographyItems.clear();
		selectedBibliographyItems = selectedBibliographyItems;

		// Auto-match after adding bibliography items
		autoMatchWithBibliography();
	};

	// Toggle bibliography item selection
	const toggleBibliographyItem = (id: number) => {
		if (selectedBibliographyItems.has(id)) {
			selectedBibliographyItems.delete(id);
		} else {
			selectedBibliographyItems.add(id);
		}
		selectedBibliographyItems = selectedBibliographyItems;
	};

	// Reactive formatted JSON - explicitly track all dependencies
	$: formattedJson = JSON.stringify(buildEventOutput(), null, 2);
	$: {
		// Force reactivity by explicitly referencing all dependencies
		currentEvent;
		parsedContributions;
		selectedContributions;
		updateCounter; // Include update counter
		// Rebuild the JSON whenever any of these change
		formattedJson = JSON.stringify(buildEventOutput(), null, 2);
	}

	// Reactive ChatGPT prompt that updates when event details change
	$: {
		// Explicitly reference currentEvent to trigger reactivity
		currentEvent;
		gptPrompt = generateGptPrompt();
	}

	// Reactive ChatGPT description prompt that updates when event details change
	$: {
		// Explicitly reference currentEvent to trigger reactivity
		currentEvent;
		gptDescriptionPrompt = generateGptDescriptionPrompt();
	}

	// Ensure organizer is always initialized
	$: {
		if (!currentEvent.organizer) {
			currentEvent.organizer = { en: '', cs: '' };
		}
	}

	// Helper functions for language-aware field ordering
	const getPrimaryLang = () => currentEvent.lang;
	const getSecondaryLang = () => (currentEvent.lang === 'en' ? 'cs' : 'en');
	const getPrimaryLangLabel = () => (currentEvent.lang === 'en' ? 'English' : 'Czech');
	const getSecondaryLangLabel = () => (currentEvent.lang === 'en' ? 'Czech' : 'English');
	const getPrimaryLangCode = () => (currentEvent.lang === 'en' ? 'EN' : 'CS');
	const getSecondaryLangCode = () => (currentEvent.lang === 'en' ? 'CS' : 'EN');

	// Auto-match contributions with bibliography entries
	const autoMatchWithBibliography = () => {
		const bibliographyWithSlugs = getLatestPublications();

		// Helper function to normalize titles for comparison
		const normalizeTitle = (title: string): string => {
			return title
				.toLowerCase()
				.trim()
				.replace(/[^\w\s]/g, '') // Remove punctuation
				.replace(/\s+/g, ' '); // Normalize whitespace
		};

		parsedContributions = parsedContributions.map((contrib) => {
			// Skip if already has a linkToPublication
			if (contrib.linkToPublication) return contrib;

			// Find matching bibliography entry by title (EN) and year
			const match = bibliographyWithSlugs.find((bibItem) => {
				const titleMatch = normalizeTitle(bibItem.title.en) === normalizeTitle(contrib.title);
				const yearMatch = bibItem.year === contrib.year;
				return titleMatch && yearMatch;
			});

			if (match) {
				return {
					...contrib,
					linkToPublication: match.slug
				};
			}

			return contrib;
		});
		updateCounter++; // Force reactivity
	};
</script>

<Container>
	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>1. Add from Bibliography</TitleSectionSub>
			<p class="text-sm text-neutral-400 mt-4 mb-4">
				Select publications from your existing bibliography to add as contributions:
			</p>

			{#if bibliography.length > 0}
				<div class="space-y-3 max-h-64 overflow-y-auto">
					{#each bibliography as bibItem}
						<div class="border border-primary-dark/20 rounded-md p-3">
							<label class="flex items-start gap-3 cursor-pointer">
								<input
									type="checkbox"
									class="mt-1 rounded border-primary-dark/20 bg-transparent text-primary-dark focus:ring-primary-dark"
									checked={selectedBibliographyItems.has(bibItem.id)}
									on:change={() => toggleBibliographyItem(bibItem.id)}
								/>
								<div class="flex-1 min-w-0">
									<h4 class="text-sm font-medium text-neutral-100 mb-1">
										{bibItem.title.en}
									</h4>
									<p class="text-xs text-neutral-400 mb-1">
										{bibItem.authors.join(', ')} ({bibItem.year})
									</p>
									{#if bibItem.journal}
										<p class="text-xs text-neutral-500">
											{bibItem.journal}
										</p>
									{/if}
								</div>
							</label>
						</div>
					{/each}
				</div>

				{#if selectedBibliographyItems.size > 0}
					<div class="mt-4 flex items-center justify-between">
						<span class="text-sm text-neutral-400">
							{selectedBibliographyItems.size} selected
						</span>
						<button
							class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-600/80 transition-all duration-200 text-sm font-medium"
							on:click={addSelectedBibliographyItems}
						>
							Add Selected ({selectedBibliographyItems.size})
						</button>
					</div>
				{/if}
			{:else}
				<div class="text-center py-8">
					<p class="text-neutral-400 text-sm">
						No bibliography entries found. Add some publications to your bibliography first.
					</p>
				</div>
			{/if}
		</UnderlyingCard>
	</Section>

	<Section>
		<div class="grid md:grid-cols-2 gap-6">
			<UnderlyingCard variant="light">
				<TitleSectionSub>2. Event Details</TitleSectionSub>

				<div class="space-y-4 mt-4">
					<!-- Language Selector -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Primary Language</label>
						<select
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.lang}
						>
							<option value="en">English (International Event)</option>
							<option value="cs">Czech (Event in Czechia)</option>
						</select>
						<p class="text-xs text-neutral-500 mt-1">
							Choose the primary language based on where the event takes place. This affects the
							ChatGPT translation direction.
						</p>
					</div>

					<!-- Event Title - Always EN first, CS second -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Event Title (EN)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.title.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Event Title (CS)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.title.cs}
						/>
					</div>

					<!-- Short Title - Always EN first, CS second -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Short Title (EN)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.shortTitle.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Short Title (CS)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.shortTitle.cs}
						/>
					</div>

					<div class="grid grid-cols-2 gap-4">
						<div>
							<label class="block text-sm font-medium text-neutral-400 mb-2">Date From</label>
							<input
								type="date"
								class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
								bind:value={currentEvent.dateFrom}
							/>
						</div>
						<div>
							<label class="block text-sm font-medium text-neutral-400 mb-2">Date To</label>
							<input
								type="date"
								class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
								bind:value={currentEvent.dateTo}
							/>
						</div>
					</div>

					<!-- Location - Always EN first, CS second -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Location (EN)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.location.en}
							placeholder="City, Country"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Location (CS)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							bind:value={currentEvent.location.cs}
							placeholder="Město, Země"
						/>
					</div>

					<!-- Description - Always EN first, CS second -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Description (EN)</label>
						<textarea
							class="w-full h-24 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={currentEvent.description.en}
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Description (CS)</label>
						<textarea
							class="w-full h-24 p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
							bind:value={currentEvent.description.cs}
						/>
					</div>

					<!-- Organizer - Always EN first, CS second -->
					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Organizer (EN)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							value={currentEvent.organizer?.en || ''}
							on:input={(e) => {
								if (!currentEvent.organizer) currentEvent.organizer = { en: '', cs: '' };
								currentEvent.organizer.en = getInputValue(e);
								currentEvent = currentEvent; // Force reactivity
							}}
							placeholder="Organization Name"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-neutral-400 mb-2">Organizer (CS)</label>
						<input
							class="w-full p-3 border border-primary-dark/20 rounded-md text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none"
							value={currentEvent.organizer?.cs || ''}
							on:input={(e) => {
								if (!currentEvent.organizer) currentEvent.organizer = { en: '', cs: '' };
								currentEvent.organizer.cs = getInputValue(e);
								currentEvent = currentEvent; // Force reactivity
							}}
							placeholder="Název organizace"
						/>
					</div>
				</div>
			</UnderlyingCard>

			<UnderlyingCard variant="light">
				<TitleSectionSub>3. Select Contributions</TitleSectionSub>

				<div class="mt-4 flex justify-between items-center">
					<p class="text-neutral-400 text-sm">
						{parsedContributions.length > 0
							? `${parsedContributions.length} contributions`
							: 'No contributions yet'}
					</p>
					<button
						class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-600/80 transition-all duration-200 text-sm font-medium"
						on:click={addManualContribution}
					>
						+ Add Contribution
					</button>
				</div>

				{#if parsedContributions.length > 0}
					<div class="space-y-4 mt-4 max-h-96 overflow-y-auto">
						{#each parsedContributions as contrib (contrib.id)}
							<div class="border border-primary-dark/20 rounded-md p-4">
								<div class="flex items-start justify-between mb-3">
									<label class="flex items-center gap-2 cursor-pointer">
										<input
											type="checkbox"
											class="rounded border-primary-dark/20 bg-transparent text-primary-dark focus:ring-primary-dark"
											checked={selectedContributions.has(contrib.id)}
											on:change={() => toggleContribution(contrib.id)}
										/>
										<span class="text-sm font-medium text-neutral-100">Include in event</span>
									</label>
									<button
										class="text-red-400 hover:text-red-300 text-sm"
										on:click={() => removeContribution(contrib.id)}
									>
										Remove
									</button>
								</div>

								<div class="space-y-3">
									<!-- Title -->
									<div>
										<label class="block text-xs font-medium text-neutral-400 mb-1">Title</label>
										<input
											class="w-full p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
											bind:value={contrib.title}
											on:input={(e) => updateContribution(contrib.id, 'title', getInputValue(e))}
											placeholder="Contribution title"
										/>
									</div>

									<!-- Authors -->
									<div>
										<label class="block text-xs font-medium text-neutral-400 mb-1">Authors</label>
										<div class="space-y-2">
											{#each contrib.authors as author, index}
												<div class="flex gap-2">
													<input
														class="flex-1 p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
														bind:value={author}
														on:input={(e) => updateAuthor(contrib.id, index, getInputValue(e))}
														placeholder="Author name"
													/>
													<button
														class="text-red-400 hover:text-red-300 text-sm px-2"
														on:click={() => removeAuthor(contrib.id, index)}
													>
														×
													</button>
												</div>
											{/each}
											<button
												class="text-blue-400 hover:text-blue-300 text-sm"
												on:click={() => addAuthor(contrib.id)}
											>
												+ Add Author
											</button>
										</div>
									</div>

									<!-- Year and Journal -->
									<div class="grid grid-cols-2 gap-3">
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1">Year</label>
											<input
												type="number"
												class="w-full p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
												bind:value={contrib.year}
												on:input={(e) => updateContribution(contrib.id, 'year', getNumberValue(e))}
											/>
										</div>
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1"
												>Journal/Conference</label
											>
											<input
												class="w-full p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
												bind:value={contrib.journal}
												on:input={(e) =>
													updateContribution(contrib.id, 'journal', getInputValue(e))}
												placeholder="Publication venue"
											/>
										</div>
									</div>

									<!-- Type, Role, and Date -->
									<div class="grid grid-cols-3 gap-3">
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1">Type</label>
											<select
												class="w-full p-2 border border-primary-dark/20 rounded bg-transparent text-neutral-100 text-sm"
												bind:value={contrib.contributionType}
												on:change={(e) =>
													updateContribution(contrib.id, 'contributionType', getInputValue(e))}
											>
												<option value="presentation">Presentation</option>
												<option value="poster">Poster</option>
												<option value="workshop">Workshop</option>
											</select>
										</div>
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1">Role</label>
											<select
												class="w-full p-2 border border-primary-dark/20 rounded bg-transparent text-neutral-100 text-sm"
												bind:value={contrib.role}
												on:change={(e) => updateContribution(contrib.id, 'role', getInputValue(e))}
											>
												<option value="presenter">Presenter</option>
												<option value="coauthor">Co-author</option>
												<option value="copresenter">Co-presenter</option>
											</select>
										</div>
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1">Date</label>
											<input
												type="date"
												class="w-full p-2 border border-primary-dark/20 rounded bg-transparent text-neutral-100 text-sm"
												bind:value={contrib.date}
												on:input={(e) => updateContribution(contrib.id, 'date', getInputValue(e))}
											/>
										</div>
									</div>

									<!-- DOI and Internal Publication Link -->
									<div class="grid grid-cols-2 gap-3">
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1">DOI</label>
											<input
												class="w-full p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
												bind:value={contrib.doi}
												on:input={(e) => updateContribution(contrib.id, 'doi', getInputValue(e))}
												placeholder="10.1000/123456"
											/>
										</div>
										<div>
											<label class="block text-xs font-medium text-neutral-400 mb-1"
												>Internal Publication Page</label
											>
											<div class="relative">
												<input
													class="w-full p-2 border border-primary-dark/20 rounded text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none text-sm"
													bind:value={contrib.linkToPublication}
													on:input={(e) =>
														updateContribution(contrib.id, 'linkToPublication', getInputValue(e))}
													placeholder="my-paper-title-2024/"
												/>
												{#if contrib.linkToPublication}
													<div
														class="absolute right-2 top-2 text-green-400"
														title="Auto-matched with bibliography"
													>
														<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
															<path
																fill-rule="evenodd"
																d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
																clip-rule="evenodd"
															/>
														</svg>
													</div>
												{/if}
											</div>
										</div>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<div class="text-center py-8">
						<p class="text-neutral-400 text-sm mb-4">
							No contributions yet. You can either paste BibTeX entries above or add contributions
							manually.
						</p>
					</div>
				{/if}
			</UnderlyingCard>
		</div>
	</Section>

	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>4. ChatGPT Description Generator</TitleSectionSub>
			<p class="text-sm text-neutral-400 mt-4 mb-4">
				Use ChatGPT to generate concise, professional descriptions for your event in both English
				and Czech:
			</p>
			<pre
				class="p-4 rounded-md overflow-x-auto text-xs text-neutral-100 border border-primary-dark/20 bg-black/20 font-mono whitespace-pre-wrap">{gptDescriptionPrompt}</pre>
			<button
				class="mt-4 px-6 py-3 bg-primary-dark text-white rounded-md hover:bg-primary-dark/80 transition-all duration-200 hover:scale-105 inline-flex items-center justify-center text-sm font-semibold"
				on:click={copyGptDescriptionPrompt}
			>
				Copy Description Generation Prompt
			</button>

			<div class="mt-6 pt-6 border-t border-primary-dark/20">
				<label
					class="block text-sm font-medium text-neutral-400 mb-2"
					for="gpt-description-response"
				>
					Paste ChatGPT Response (JSON):
				</label>
				<textarea
					id="gpt-description-response"
					class="w-full h-32 p-3 border border-primary-dark/20 rounded-md font-mono text-sm text-neutral-100 bg-transparent placeholder-neutral-400 focus:border-primary-dark/40 focus:outline-none resize-none"
					placeholder={`{
  "description_en": "International conference on... (max 500 chars)",
  "description_cs": "Mezinárodní konference o... (max 500 znaků)"
}`}
					bind:value={gptDescriptionResponse}
				/>

				<!-- GPT Description Response status indicator -->
				{#if gptDescriptionResponse.trim()}
					{#if gptDescriptionParseError}
						<div class="mt-2 text-sm text-red-400 flex items-center gap-2">
							<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
									clip-rule="evenodd"
								/>
							</svg>
							{gptDescriptionParseError}
						</div>
					{:else if gptDescriptionParseSuccess}
						<div class="mt-2 text-sm text-green-400 flex items-center gap-2">
							<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
									clip-rule="evenodd"
								/>
							</svg>
							Descriptions applied successfully! ({currentEvent.description.en.length}/500 EN, {currentEvent
								.description.cs.length}/500 CS chars)
						</div>
					{/if}
				{/if}
			</div>
		</UnderlyingCard>
	</Section>

	<Section>
		<UnderlyingCard variant="light">
			<TitleSectionSub>5. ChatGPT Translation Helper</TitleSectionSub>
			<p class="text-sm text-neutral-400 mt-4 mb-4">
				Copy this prompt to ChatGPT to automatically generate {getSecondaryLangLabel()} translations
				for your event details:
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
					placeholder={currentEvent.lang === 'en'
						? `{
  "title_cs": "český název události",
  "shortTitle_cs": "zkrácený název",
  "description_cs": "český popis",
  "location_cs": "česká lokace",
  "organizer_cs": "český překlad organizátora"
}`
						: `{
  "title_en": "English event title",
  "shortTitle_en": "Short title",
  "description_en": "English description",
  "location_en": "English location",
  "organizer_en": "English organizer name"
}`}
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
							Translations applied successfully!
						</div>
					{/if}
				{/if}
			</div>
		</UnderlyingCard>
	</Section>

	<Section borderBottom={false}>
		<UnderlyingCard variant="light">
			<TitleSectionSub>6. Generated Event JSON</TitleSectionSub>
			<pre
				class="p-4 rounded-md overflow-x-auto text-xs text-neutral-100 border border-primary-dark/20 bg-black/20 mt-4 font-mono">{formattedJson}</pre>

			<div class="mt-4 flex gap-4">
				<button
					class="px-6 py-3 bg-primary-dark text-white rounded-md hover:bg-primary-dark/80 transition-all duration-200 hover:scale-105 inline-flex items-center justify-center text-sm font-semibold"
					on:click={copyJson}
				>
					Copy to Clipboard
				</button>
			</div>
		</UnderlyingCard>
	</Section>
</Container>

<style>
	/* Tailwind is assumed to be globally available */
</style>
