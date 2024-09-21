<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import ButtonGitHub from './ButtonGitHub.svelte';
	import ButtonLinkedIn from './ButtonLinkedIn.svelte';
	import ButtonResearchGate from './ButtonResearchGate.svelte';
	import HeroImage from './HeroImage.svelte';
	import { Heading, P } from 'flowbite-svelte';
</script>

<div class="flex flex-col items-center gap-12 my-16 mb-32">
	<div
		class="flex gap-x-32 gap-y-6 flex-col-reverse md:flex-row md:items-center w-full md:justify-between"
	>
		<div
			class="flex mt-4 flex-col gap-2 text-neutral-700 dark:text-neutral-300 text-center md:text-left items-center md:items-start max-w-xl md:justify-between max-md:mx-auto"
		>
			<Heading
				tag="h1"
				customSize="text-4xl font-bold  md:text-5xl lg:text-6xl"
				color="text-gray-700 dark:text-gray-200">{$LL.hero.title()}</Heading
			>
			<P
				class="my-4 md:text-xl text-center md:text-left"
				weight="normal"
				size="xl"
				color="text-gray-500 dark:text-gray-400">{$LL.hero.subtitle()}</P
			>
			<div class="flex gap-2">
				<ButtonResearchGate />
				<ButtonLinkedIn />
				<ButtonGitHub />
			</div>
		</div>
		<div class="shrink-0 mx-auto md:mx-0">
			<HeroImage />
		</div>
	</div>
</div>
