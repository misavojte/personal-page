<script lang="ts">
	import Container from './Layout/Container.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Container>
	<!-- About Me Section with enhanced decoration -->
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
					<path
						fill-rule="evenodd"
						d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"
					/>
				</svg>
			</div>
			<div>
				<TitleSectionFact margin={false}>{$LL.landing.aboutme.title()}</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.landing.aboutme.subtitle()}</TitleSectionCatchphrase>
			</div>
		</div>
		<p
			class="text-md dark:text-neutral-300 text-neutral-600 lg:columns-2 gap-8 mt-4 leading-relaxed"
		>
			{$LL.landing.aboutme.content()}
		</p>
	</section>

	<!-- Affiliation Section with visual enhancements -->
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm.5-5v1h1a.5.5 0 0 1 0 1h-1v1a.5.5 0 0 1-1 0v-1h-1a.5.5 0 0 1 0-1h1v-1a.5.5 0 0 1 1 0Zm-2-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
					/>
					<path
						d="M2 13c0 1 1 1 1 1h5.256A4.493 4.493 0 0 1 8 12.5a4.49 4.49 0 0 1 1.544-3.393C9.077 9.038 8.564 9 8 9c-5 0-6 3-6 4Z"
					/>
				</svg>
			</div>
			<div>
				<TitleSectionFact margin={false}>{$LL.landing.aboutme.affiliation.title()}</TitleSectionFact
				>
				<p class="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
					Current academic and professional relationships
				</p>
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
			<div
				class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-5 rounded-lg border border-primary-dark/10 shadow-sm"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.affiliation[1].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-3 leading-relaxed">
					{$LL.landing.aboutme.affiliation[1].content()}
				</p>
			</div>

			<div
				class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-5 rounded-lg border border-primary-dark/10 shadow-sm"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.affiliation[2].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-3 leading-relaxed">
					{$LL.landing.aboutme.affiliation[2].content()}
				</p>
			</div>
		</div>
	</section>

	<!-- Research Focus Section with elegant cards -->
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a1.964 1.964 0 0 0-.453-.618A5.984 5.984 0 0 1 2 6zm3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5z"
					/>
					<path
						d="M5 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"
					/>
				</svg>
			</div>
			<div>
				<TitleSectionFact margin={false}>{$LL.landing.aboutme.focus.title()}</TitleSectionFact>
				<p class="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
					Areas of expertise and scholarly investigation
				</p>
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-5 rounded-lg shadow-sm backdrop-blur-sm border border-primary-dark/5"
			>
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path
							d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"
						/>
						<path
							d="M6.854 4.646a.5.5 0 0 1 0 .708L4.207 8l2.647 2.646a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 0 1 .708 0zm2.292 0a.5.5 0 0 0 0 .708L11.793 8l-2.647 2.646a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708 0z"
						/>
					</svg>
				</div>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[1].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2 leading-relaxed">
					{$LL.landing.aboutme.focus[1].content()}
				</p>
			</div>

			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-5 rounded-lg shadow-sm backdrop-blur-sm border border-primary-dark/5"
			>
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
						<path
							d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"
						/>
					</svg>
				</div>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[2].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2 leading-relaxed">
					{$LL.landing.aboutme.focus[2].content()}
				</p>
			</div>

			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-5 rounded-lg shadow-sm backdrop-blur-sm border border-primary-dark/5"
			>
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path
							d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"
						/>
					</svg>
				</div>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[3].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2 leading-relaxed">
					{$LL.landing.aboutme.focus[3].content()}
				</p>
			</div>
		</div>
	</section>
</Container>
