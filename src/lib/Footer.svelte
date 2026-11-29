<script lang="ts">
	import { locale, LL } from '../i18n/i18n-svelte';
	import { personal } from './data/personal';
	import {
		email,
		orcid,
		googleScholar,
		researchGate,
		github,
		linkedin,
		wikidata,
		scopusAuthorId,
		wosResearcherId,
		socials
	} from './data/socials';
	import PenRule from './book/PenRule.svelte';

	$: l = $locale as 'en' | 'cs';
	$: cs = l === 'cs';
	$: name = personal.name[l] || personal.name.en;

	// The build date (dd.mm.yyyy) written out in the reader's language
	const [day, month, year] = __BUILD_DATE__.split('.').map(Number);
	$: revised = new Date(year, month - 1, day).toLocaleDateString(cs ? 'cs-CZ' : 'en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});

	const orcidId = orcid.replace(/^https?:\/\/orcid\.org\//, '');
	const { address } = personal;
	$: postal = `${address.street[l]}, ${address.zip} ${address.city[l]}, ${address.country[l]}`;
	// shown with non-breaking spaces so the street number and the postcode stay whole; copied with plain ones
	$: postalShown = postal
		.replace(/(\d+\.)[ \u00a0](\p{L}+) (\d+)/u, '$1\u00a0$2\u00a0$3')
		.replace(/(\d{3}) (\d{2}) /, '$1\u00a0$2\u00a0');

	const bluesky = socials.find((item) => item.label === 'Bluesky');
	const profiles = [
		{ label: 'Google Scholar', href: googleScholar },
		{ label: 'ResearchGate', href: researchGate },
		{
			label: 'Scopus',
			href: `https://www.scopus.com/authid/detail.uri?authorId=${scopusAuthorId}`
		},
		{
			label: 'Web of Science',
			href: `https://www.webofscience.com/wos/author/record/${wosResearcherId}`
		},
		{ label: 'GitHub', href: github },
		{ label: 'LinkedIn', href: linkedin },
		...(bluesky ? [{ label: 'Bluesky', href: bluesky.href }] : []),
		{ label: 'Wikidata', href: wikidata }
	];

	// Copying: the two sheets turn into a tick for a moment; screen readers hear it said
	let copied = '';
	let timer: ReturnType<typeof setTimeout>;
	async function copy(key: string, text: string, event: MouseEvent) {
		try {
			await navigator.clipboard.writeText(text);
			copied = key;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = ''), 1600);
		} catch {
			// no clipboard access: select the text so it can be copied by hand
			const target = (event.currentTarget as HTMLElement).parentElement?.querySelector('.value');
			if (!target) return;
			const range = document.createRange();
			range.selectNodeContents(target);
			const selection = window.getSelection();
			selection?.removeAllRanges();
			selection?.addRange(range);
		}
	}
	$: copyLabel = (what: string) => (cs ? `Zkopírovat ${what}` : `Copy ${what}`);
</script>

<!--
	The footer stands in for a contact page and is the same on every page: what people come to
	copy (e-mail, ORCID, postal address), where else to find me, and the header's own line to close.
-->
<footer class="book-page last" id="contact">
	<PenRule short seed={31} />

	<p class="mail">
		<a class="value" href="mailto:{email}">{email}</a><button
			type="button"
			class="copy"
			class:done={copied === 'mail'}
			aria-label={copyLabel(cs ? 'e-mail' : 'e-mail address')}
			on:click={(e) => copy('mail', email, e)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path class="sheets" d="M6.5 6.5 H15.5 V17.5 H6.5 Z M9 6.5 V2.5 H18 V13.5 H15.5" />
				<path class="tick" d="M4 11 L8.5 15.5 L16.5 4.5" />
			</svg>
		</button>
	</p>

	<p class="line">
		<span class="value"
			>ORCID <a href={orcid} target="_blank" rel="noopener noreferrer">{orcidId}</a></span
		><button
			type="button"
			class="copy"
			class:done={copied === 'orcid'}
			aria-label={copyLabel('ORCID')}
			on:click={(e) => copy('orcid', orcidId, e)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path class="sheets" d="M6.5 6.5 H15.5 V17.5 H6.5 Z M9 6.5 V2.5 H18 V13.5 H15.5" />
				<path class="tick" d="M4 11 L8.5 15.5 L16.5 4.5" />
			</svg>
		</button>
	</p>

	<address class="line">
		<span class="value">{postalShown}</span><button
			type="button"
			class="copy"
			class:done={copied === 'post'}
			aria-label={copyLabel(cs ? 'poštovní adresu' : 'postal address')}
			on:click={(e) => copy('post', `${name}, ${postal}`, e)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path class="sheets" d="M6.5 6.5 H15.5 V17.5 H6.5 Z M9 6.5 V2.5 H18 V13.5 H15.5" />
				<path class="tick" d="M4 11 L8.5 15.5 L16.5 4.5" />
			</svg>
		</button>
	</address>

	<ul class="profiles" aria-label={$LL.footer.profiles()}>
		{#each profiles as profile}
			<li>
				<a href={profile.href} target="_blank" rel="noopener noreferrer">{profile.label}</a>
			</li>
		{/each}
	</ul>

	<div class="sign">
		<a class="who" href={$LL.LINK('/')}>{name}</a>
		<svg class="bar" viewBox="0 0 8 24" aria-hidden="true">
			<path d="M4.3 1.5 L3.7 9 L4.2 16 L3.8 22.5" />
		</svg>
		<span class="meta"
			><span class="nowrap">{$LL.footer.lastRevised(revised)}</span><span class="sep">·</span><span
				class="nowrap">CC BY 4.0</span
			></span
		>
	</div>

	<p class="status" role="status" aria-live="polite">
		{copied ? (cs ? 'Zkopírováno' : 'Copied') : ''}
	</p>
</footer>

<style>
	.last {
		margin-top: 128px;
		padding-bottom: 56px;
		text-align: center;
	}
	.last :global(.rule.short) {
		margin-bottom: 56px;
	}
	.mail {
		font-size: 34px;
		line-height: 1.2;
		/* the copy button hangs to the right of the text; the same space on the left keeps the words centred */
		padding-left: 38px;
		overflow-wrap: anywhere;
	}
	.mail a {
		color: var(--ink);
		text-decoration: none;
	}
	.mail a:hover {
		color: var(--red);
	}
	.line {
		margin: 8px auto 0;
		max-width: 520px;
		padding-left: 35px;
		font-style: normal;
		font-size: 18px;
		line-height: 1.6;
		color: var(--ink-soft);
		text-wrap: balance;
	}
	.mail + .line {
		margin-top: 30px;
	}
	.line a {
		color: var(--ink-soft);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.line a:hover {
		text-decoration-color: var(--red);
	}

	.copy {
		display: inline-flex;
		vertical-align: middle;
		margin: -4px 0 0 10px;
		padding: 4px;
		background: none;
		border: 0;
		cursor: pointer;
		color: var(--ink-soft);
	}
	.copy svg {
		display: block;
		width: 20px;
		height: 20px;
		overflow: visible;
	}
	.line .copy svg {
		width: 17px;
		height: 17px;
	}
	.copy path {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.copy .tick {
		display: none;
	}
	.copy.done .sheets {
		display: none;
	}
	.copy.done .tick {
		display: inline;
	}
	.copy:hover,
	.copy.done {
		color: var(--red);
	}
	.copy:focus-visible {
		outline: 2px solid var(--red);
		outline-offset: 2px;
	}

	.profiles {
		margin: 44px auto 0;
		padding: 0;
		max-width: 470px;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 4px 26px;
		list-style: none;
		font-size: 18px;
		line-height: 1.6;
	}
	.profiles a {
		color: var(--ink-soft);
		text-decoration: none;
	}
	.profiles a:hover {
		text-decoration: underline;
		text-decoration-color: var(--red);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}

	/* the same line as the header, with the date where the header has its links */
	.sign {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 6px 22px;
		padding-top: 64px;
		font-size: 18px;
		line-height: 1.3;
	}
	.who {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-size: 19px;
		color: var(--ink);
		text-decoration: none;
	}
	.who::before {
		content: '';
		width: 9px;
		height: 9px;
		border-radius: 50%;
		border: 1.5px solid var(--red);
		flex: none;
	}
	.who:hover {
		color: var(--red);
	}
	.bar {
		width: 8px;
		height: 24px;
		flex: none;
	}
	.bar path {
		fill: none;
		stroke: var(--ink);
		stroke-width: 1;
		stroke-linecap: round;
		opacity: 0.45;
	}
	.meta {
		color: var(--ink-soft);
	}
	/* the date and the licence each stay on one line */
	.nowrap {
		white-space: nowrap;
	}
	/* the dot between them keeps the same air on both sides */
	.sep {
		margin-inline: 0.4em;
	}
	.status {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (max-width: 900px) {
		.last {
			margin-top: 88px;
		}
		.last :global(.rule.short) {
			margin-bottom: 44px;
		}
		.mail {
			font-size: 26px;
		}
		.profiles {
			margin-top: 36px;
			gap: 2px 20px;
		}
		.sign {
			padding-top: 48px;
		}
	}
	/* narrow screens: the name, then the date and the licence, each on its own line without the dot */
	@media (max-width: 640px) {
		.sign {
			flex-direction: column;
			gap: 6px;
		}
		.meta {
			font-size: 17px;
		}
		.meta .nowrap {
			display: block;
		}
		.meta .sep {
			display: none;
		}
		.bar {
			display: none;
		}
	}

	@media print {
		.last {
			display: none;
		}
	}
</style>
