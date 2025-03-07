<script lang="ts">
	import Container from '../Layout/Container.svelte';
	import TitleSectionFact from '../Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from '../Layout/TitleSectionCatchphrase.svelte';
	import Icon from '../Layout/Icon.svelte';
</script>

<Container>
	<section class="mt-12 mb-24">
		<div class="flex items-center mb-8">
			<Icon size="lg">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5zm-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5z"
					/>
				</svg>
			</Icon>
			<div>
				<TitleSectionFact margin={false}>Typography & Colors</TitleSectionFact>
				<TitleSectionCatchphrase>Design System Guide</TitleSectionCatchphrase>
			</div>
		</div>

		<!-- Typography Section -->
		<div class="mb-12">
			<h3 class="text-2xl font-bold text-neutral-800 dark:text-neutral-100 mb-4">Typography</h3>

			<div class="space-y-6">
				<!-- Headings -->
				<div
					class="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
				>
					<h4 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-4">
						Headings
					</h4>

					<div class="space-y-4">
						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Title (H1)</p>
							<h1 class="text-5xl font-bold text-neutral-800 dark:text-neutral-100">Heading One</h1>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Subtitle (H2)</p>
							<h2 class="text-4xl font-bold text-neutral-800 dark:text-neutral-100">Heading Two</h2>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Section Title (H3)</p>
							<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100">
								Section Heading
							</h3>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
								Section Fact (H3 variant)
							</p>
							<h3 class="text-md font-semibold text-primary sm:text-lg">Section Fact</h3>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
								Section Catchphrase (H4)
							</p>
							<h4
								class="text-2xl font-bold dark:text-neutral-100 text-neutral-800 sm:text-3xl uppercase"
							>
								Catchphrase
							</h4>
						</div>
					</div>
				</div>

				<!-- Body Text -->
				<div
					class="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
				>
					<h4 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-4">
						Body Text
					</h4>

					<div class="space-y-4">
						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Body - Large</p>
							<p class="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
								This is large body text, typically used for important paragraphs or introductions to
								sections.
							</p>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Body - Regular</p>
							<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
								This is regular body text, used for most content throughout the site.
							</p>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Body - Small</p>
							<p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
								This is smaller body text, used for secondary information, captions, or metadata.
							</p>
						</div>
					</div>
				</div>

				<!-- UI Elements -->
				<div
					class="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
				>
					<h4 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-4">
						UI Elements
					</h4>

					<div class="space-y-4">
						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Buttons - Large</p>
							<button
								class="h-10 w-fit py-1 text-base shrink-0 leading-none bg-primary-dark px-4 inline-flex items-center justify-center text-white font-semibold transition-all duration-200 ease-in-out"
							>
								Button Large
							</button>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Buttons - Small</p>
							<button
								class="h-8 w-fit select-none text-sm py-1 shrink-0 leading-none bg-primary-dark px-4 inline-flex items-center justify-center text-white font-semibold transition-all duration-200 ease-in-out"
							>
								Button Small
							</button>
						</div>

						<div>
							<p class="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Badge</p>
							<span
								class="px-3 py-1 text-xs font-medium text-primary-dark bg-primary-dark/10 dark:bg-primary-dark/20 rounded-lg"
							>
								Badge
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Colors Section -->
		<div>
			<h3 class="text-2xl font-bold text-neutral-800 dark:text-neutral-100 mb-4">Colors</h3>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<!-- Primary Colors -->
				<div
					class="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
				>
					<h4 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-4">
						Primary Colors
					</h4>

					<div class="space-y-4">
						<div class="flex items-center">
							<div class="w-12 h-12 rounded-md bg-primary mr-4"></div>
							<div>
								<p class="font-medium text-neutral-800 dark:text-neutral-100">Primary</p>
								<p class="text-sm text-neutral-500 dark:text-neutral-400">bg-primary</p>
							</div>
						</div>

						<div class="flex items-center">
							<div class="w-12 h-12 rounded-md bg-primary-dark mr-4"></div>
							<div>
								<p class="font-medium text-neutral-800 dark:text-neutral-100">Primary Dark</p>
								<p class="text-sm text-neutral-500 dark:text-neutral-400">bg-primary-dark</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Neutral Colors -->
				<div
					class="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
				>
					<h4 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-4">
						Neutral Colors
					</h4>

					<div class="space-y-4">
						<div class="flex items-center">
							<div class="w-12 h-12 rounded-md bg-neutral-800 dark:bg-neutral-100 mr-4"></div>
							<div>
								<p class="font-medium text-neutral-800 dark:text-neutral-100">Neutral Heading</p>
								<p class="text-sm text-neutral-500 dark:text-neutral-400">
									text-neutral-800 / dark:text-neutral-100
								</p>
							</div>
						</div>

						<div class="flex items-center">
							<div class="w-12 h-12 rounded-md bg-neutral-600 dark:bg-neutral-300 mr-4"></div>
							<div>
								<p class="font-medium text-neutral-800 dark:text-neutral-100">Neutral Body</p>
								<p class="text-sm text-neutral-500 dark:text-neutral-400">
									text-neutral-600 / dark:text-neutral-300
								</p>
							</div>
						</div>

						<div class="flex items-center">
							<div class="w-12 h-12 rounded-md bg-neutral-400 dark:bg-neutral-600 mr-4"></div>
							<div>
								<p class="font-medium text-neutral-800 dark:text-neutral-100">Neutral Secondary</p>
								<p class="text-sm text-neutral-500 dark:text-neutral-400">
									text-neutral-400 / dark:text-neutral-600
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</Container>
