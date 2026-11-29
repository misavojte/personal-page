<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import { page } from '$app/stores';
	import { extractPathWithoutLocale } from '$lib/utils/layoutUtils';

	export let navItems: { name: string; href: string }[] = [];

	// The name already links home, so the menu skips the Home item.
	// Contact (#contact) leads to the footer of the current page, which carries the contact details.
	$: menuItems = navItems.filter((item) => item.href !== $LL.LINK('/'));

	// A section stays active on its sub-pages (e.g. /research/publications/…)
	$: currentPath = $page.url.pathname.endsWith('/') ? $page.url.pathname : $page.url.pathname + '/';
	$: isActive = (href: string) => currentPath.startsWith(href.endsWith('/') ? href : href + '/');

	// The same page in the other language
	$: bare = extractPathWithoutLocale($page.url.pathname) || '/';
	$: other = $locale === 'cs' ? 'en' : 'cs';
	$: otherHref = other === 'en' ? bare : `/cs${bare}`;
</script>

<!-- One quiet, centred line: the name with its ring, a pen stroke, the links.
     On phones the name does not fit beside the links, so the ring alone leads home. -->
<header class="book-page top">
	<a class="who" href={$LL.LINK('/')}><span class="name">{$LL.hero.title()}</span></a>
	<svg class="bar" viewBox="0 0 8 24" aria-hidden="true">
		<path d="M4.3 1.5 L3.7 9 L4.2 16 L3.8 22.5" />
	</svg>
	<nav aria-label={$LL.header.mainNavigation()}>
		{#each menuItems as { name, href }}
			<a {href} class:active={isActive(href)} aria-current={isActive(href) ? 'page' : undefined}>
				{name}
			</a>
		{/each}
		<a
			href={otherHref}
			hreflang={other}
			lang={other}
			class="lang"
			data-sveltekit-preload-data="false"
		>
			{other === 'cs' ? 'Česky' : 'English'}
		</a>
	</nav>
</header>

<style>
	.top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 6px 22px;
		padding-top: 24px;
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
	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 4px 26px;
	}
	nav a {
		color: var(--ink-soft);
		text-decoration: none;
	}
	nav a.active {
		color: var(--ink);
	}
	nav a:hover,
	.who:hover {
		color: var(--red);
	}

	/* phones: still one line; the ring stands for the name (it is also the favicon) */
	@media (max-width: 560px) {
		.top {
			flex-wrap: nowrap;
			gap: 16px;
			padding-top: 20px;
			font-size: 17px;
		}
		.who {
			padding: 8px 2px;
		}
		.who::before {
			width: 11px;
			height: 11px;
		}
		.who .name {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
		nav {
			flex-wrap: nowrap;
			gap: 18px;
		}
	}
	@media (max-width: 350px) {
		.top,
		nav {
			gap: 12px;
		}
	}

	@media print {
		.top {
			display: none;
		}
	}
</style>
