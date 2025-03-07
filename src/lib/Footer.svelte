<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import Container from './Layout/Container.svelte';
	import { page } from '$app/stores';

	const currentYear = new Date().getFullYear();

	// Import navigation items from layout
	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/contact'), name: $LL.contact.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() },
		{ href: $LL.LINK('/research-grants'), name: $LL.researchProjects.title() },
		{ href: $LL.LINK('/conferences'), name: $LL.events.title() }
	];
</script>

<footer class="mt-20 border-t border-primary/30 text-neutral-400">
	<Container>
		<div class="relative py-12">
			<!-- Main content grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
				<!-- Vertical Divider (only visible on md and up) -->
				<div
					class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 transform -translate-x-1/2"
				/>

				<!-- Navigation Section -->
				<div class="space-y-6 md:pr-12 text-center md:text-left">
					<h3
						class="text-sm font-semibold text-neutral-600 dark:text-neutral-300 tracking-wide uppercase"
					>
						{$LL.footer.navigation()}
					</h3>
					<nav>
						<ul class="space-y-3">
							{#each navItems as item}
								<li class="-translate-x-[12px] sm:-translate-x-[24px]">
									<a
										href={item.href}
										class="text-sm hover:text-primary transition-colors duration-200 flex items-center group justify-center md:justify-start"
										aria-current={$page.url.pathname === item.href ? 'page' : undefined}
									>
										<span
											class="w-4 invisible md:visible opacity-0 group-hover:opacity-100 transition-opacity mr-2"
											>→</span
										>
										{item.name}
									</a>
								</li>
							{/each}
						</ul>
					</nav>
				</div>

				<!-- Colleague Section -->
				<div
					class="space-y-6 md:pl-12 max-sm:border-t max-sm:border-primary-dark/30 max-sm:pt-6 max-sm:-mt-6"
				>
					<h3
						class="text-sm font-semibold text-neutral-600 dark:text-neutral-300 tracking-wide uppercase text-center md:text-left"
					>
						{$LL.footer.colleagues()}
					</h3>

					<!-- Single layout with responsive adjustments -->
					<a
						class="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-4 group"
						href="https://www.muczkova.com"
						target="_blank"
						rel="noopener noreferrer"
					>
						<div class="flex-shrink-0 relative group md:mt-3">
							<img
								src="/Marketa_Muczkova.png"
								alt="Markéta Muczková"
								class="w-20 h-20 md:w-14 md:h-14 rounded-full object-cover border-2 border-primary/20 transition-transform duration-300 group-hover:scale-105"
							/>
							<div
								class="absolute inset-0 rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-background group-hover:ring-primary transition-all duration-300"
							/>
						</div>
						<div class="flex-grow flex flex-col items-center md:items-start md:pt-1">
							<p
								class="text-sm text-neutral-600 dark:text-neutral-300 mb-3 leading-relaxed text-center md:text-left max-w-xs md:max-w-none"
							>
								{$LL.footer.colleagueEEG()}
							</p>
							<span
								class="inline-flex items-center text-sm text-primary-dark group-hover:text-primary transition-all duration-200 group"
							>
								{$LL.footer.visitSite()}
								<svg
									class="w-4 h-4 ml-1 transform transition-transform duration-200 group-hover:translate-x-1"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M14 5l7 7m0 0l-7 7m7-7H3"
									/>
								</svg>
							</span>
						</div>
					</a>
				</div>
			</div>

			<!-- Copyright -->
			<div class="pt-8 mt-8 border-t border-primary/10 text-center">
				<p class="text-sm">
					{$LL.footer.text(currentYear)}
				</p>
			</div>
		</div>
	</Container>
</footer>
